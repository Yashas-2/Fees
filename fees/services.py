from django.db import models, transaction
from django.core.exceptions import ValidationError
from django.utils import timezone
from .models import (
    Student, FeeTemplate, FeeLedger, FeeInstallment, 
    AuditLog, FeeAssignment, Batch, NotificationLog, Parent
)

class FeeAccountingService:
    """
    Service layer for fee-related accounting operations.
    Ensures ledger consistency and audit trails.
    """

    @staticmethod
    def send_parent_notification(student, notification_type, message, reference_id=""):
        """
        Mock implementation of sending a notification to a parent.
        Logs the notification in the database.
        """
        if not student.parent:
            return None
        
        notification = NotificationLog.objects.create(
            recipient_parent=student.parent,
            student=student,
            type=notification_type,
            message=message,
            reference_id=reference_id,
            status='SENT' # Assume success for mock
        )
        return notification

    @staticmethod
    @transaction.atomic
    def assign_fee_to_student(student, template, assigned_by):
        """
        Assigns a fee template to a student, creates ledger entries, 
        and generates installments.
        """
        # 1. Prevent duplicate assignment
        if FeeAssignment.objects.filter(student=student, template=template).exists():
            raise ValidationError(f"Fee template '{template.name}' is already assigned to student {student.student_id}")

        # 2. Create Assignment record
        assignment = FeeAssignment.objects.create(
            template=template,
            recipient_type='Student',
            student=student,
            assigned_by=assigned_by
        )

        # 3. Create Ledger Entry (DEBIT)
        # Calculate current balance
        last_entry = FeeLedger.objects.filter(student=student).order_by('-created_at').first()
        current_balance = last_entry.balance_after if last_entry else 0
        new_balance = current_balance + template.amount

        ledger_entry = FeeLedger.objects.create(
            student=student,
            template=template,
            entry_type='DEBIT',
            amount=template.amount,
            balance_after=new_balance,
            description=f"Fee Assigned: {template.name}",
            reference_id=f"ASGN-{assignment.id}",
            created_by=assigned_by
        )

        # 4. Generate Installments
        # For now, if no schedule is provided, create a single full installment
        # In a real scenario, we would use the template's installment schedule
        FeeInstallment.objects.create(
            student=student,
            template=template,
            name="Full Payment",
            total_amount=template.amount,
            due_date=timezone.now().date() + timezone.timedelta(days=30),
            status='PENDING'
        )

        # 5. Log Audit
        AuditLog.objects.create(
            user=assigned_by,
            action="ASSIGN_FEE",
            model_name="Student",
            object_id=str(student.id),
            new_value={
                "template": template.name,
                "amount": str(template.amount),
                "ledger_id": ledger_entry.id
            }
        )

        # 6. Notify Parent
        FeeAccountingService.send_parent_notification(
            student=student,
            notification_type='FEE_ASSIGNED',
            message=f"A new fee '{template.name}' of ₹{template.amount} has been assigned to {student.user.get_full_name()}.",
            reference_id=f"ASGN-{assignment.id}"
        )

        return assignment

    @staticmethod
    @transaction.atomic
    def assign_fee_to_batch(batch, template, assigned_by):
        """
        Assigns a fee template to all students in a batch.
        """
        students = Student.objects.filter(batch=batch)
        results = []
        for student in students:
            try:
                assignment = FeeAccountingService.assign_fee_to_student(student, template, assigned_by)
                results.append(assignment)
            except ValidationError:
                continue # Skip already assigned students
        
        # Create batch assignment record if needed or log it
        AuditLog.objects.create(
            user=assigned_by,
            action="BATCH_ASSIGN_FEE",
            model_name="Batch",
            object_id=str(batch.id),
            new_value={
                "template": template.name,
                "student_count": len(results)
            }
        )
        return results

    @staticmethod
    @transaction.atomic
    def record_payment(student, installment, amount, payment_method, transaction_id, collected_by):
        """
        Records a payment, updates installment status, and creates credit ledger entry.
        """
        from .models import FeeCollection
        
        # 1. Create Collection record
        collection = FeeCollection.objects.create(
            student=student,
            installment=installment,
            amount=amount,
            payment_method=payment_method,
            transaction_id=transaction_id,
            collected_by=collected_by
        )

        # 2. Update Installment
        if installment:
            installment.paid_amount += amount
            if installment.paid_amount >= installment.total_amount:
                installment.status = 'PAID'
            else:
                installment.status = 'PARTIALLY_PAID'
            installment.save()

        # 3. Create Ledger Entry (CREDIT)
        last_entry = FeeLedger.objects.filter(student=student).order_by('-created_at').first()
        current_balance = last_entry.balance_after if last_entry else 0
        new_balance = current_balance - amount

        ledger_entry = FeeLedger.objects.create(
            student=student,
            entry_type='CREDIT',
            amount=amount,
            balance_after=new_balance,
            description=f"Payment Received: {transaction_id}",
            reference_id=f"PAY-{collection.id}",
            created_by=collected_by
        )

        # 4. Log Audit
        AuditLog.objects.create(
            user=collected_by,
            action="RECORD_PAYMENT",
            model_name="FeeCollection",
            object_id=str(collection.id),
            new_value={
                "amount": str(amount),
                "method": payment_method,
                "transaction_id": transaction_id
            }
        )

        # 5. Notify Parent
        FeeAccountingService.send_parent_notification(
            student=student,
            notification_type='PAYMENT_RECEIVED',
            message=f"Payment of ₹{amount} received for {student.user.get_full_name()}. Transaction ID: {transaction_id}.",
            reference_id=f"PAY-{collection.id}"
        )

        # 6. Update Blocking Status (maybe unblock if dues are cleared)
        FeeAccountingService.update_student_blocking_status(student)

        return collection

    @staticmethod
    @transaction.atomic
    def request_adjustment(student, adjustment_type, amount, reason, requested_by):
        """
        Creates a pending fee adjustment request.
        """
        from .models import FeeAdjustment
        
        adjustment = FeeAdjustment.objects.create(
            student=student,
            adjustment_type=adjustment_type,
            amount=amount,
            reason=reason,
            requested_by=requested_by,
            status='PENDING'
        )

        AuditLog.objects.create(
            user=requested_by,
            action="REQUEST_ADJUSTMENT",
            model_name="FeeAdjustment",
            object_id=str(adjustment.id),
            new_value={
                "type": adjustment_type,
                "amount": str(amount),
                "reason": reason
            }
        )
        return adjustment

    @staticmethod
    @transaction.atomic
    def approve_adjustment(adjustment, approved_by):
        """
        Approves a fee adjustment and creates the corresponding ledger entry.
        """
        if adjustment.status != 'PENDING':
            raise ValidationError("Only pending adjustments can be approved.")

        adjustment.status = 'APPROVED'
        adjustment.approved_by = approved_by
        adjustment.updated_at = timezone.now()
        adjustment.save()

        # Create Ledger Entry
        # Adjustments like Scholarship, Concession, Waiver are CREDIT (reduce balance)
        # Adjustments like Correction might be DEBIT or CREDIT depending on amount
        # For simplicity, we'll treat positive adjustments as CREDIT and negative as DEBIT
        
        entry_type = 'ADJUSTMENT'
        amount = adjustment.amount
        
        last_entry = FeeLedger.objects.filter(student=adjustment.student).order_by('-created_at').first()
        current_balance = last_entry.balance_after if last_entry else 0
        
        # In most ERPs, Scholarship/Waiver reduces the student's dues (Credit to ledger)
        # If amount is positive, it reduces balance.
        new_balance = current_balance - amount

        ledger_entry = FeeLedger.objects.create(
            student=adjustment.student,
            entry_type='ADJUSTMENT',
            amount=amount,
            balance_after=new_balance,
            description=f"Adjustment Approved: {adjustment.adjustment_type} - {adjustment.reason}",
            reference_id=f"ADJ-{adjustment.id}",
            created_by=approved_by
        )

        AuditLog.objects.create(
            user=approved_by,
            action="APPROVE_ADJUSTMENT",
            model_name="FeeAdjustment",
            object_id=str(adjustment.id),
            new_value={
                "status": "APPROVED",
                "ledger_id": ledger_entry.id
            }
        )

        # After approval, check if student can be unblocked
        FeeAccountingService.update_student_blocking_status(adjustment.student)

        return adjustment

    @staticmethod
    def update_student_blocking_status(student):
        """
        Checks if the student has any overdue installments and updates is_blocked status.
        Policy: If any installment is OVERDUE, the student is blocked.
        """
        overdue_exists = FeeInstallment.objects.filter(
            student=student,
            status__in=['PENDING', 'PARTIALLY_PAID'],
            due_date__lt=timezone.now().date()
        ).exists()

        if student.is_blocked != overdue_exists:
            old_status = student.is_blocked
            student.is_blocked = overdue_exists
            student.save()
            
            # Log this change
            AuditLog.objects.create(
                user=User.objects.filter(is_staff=True).first(), # System action
                action="UPDATE_BLOCKING_STATUS",
                model_name="Student",
                object_id=str(student.id),
                old_value={"is_blocked": old_status},
                new_value={"is_blocked": overdue_exists}
            )
            
            if overdue_exists:
                # Notify parent about blocking
                FeeAccountingService.send_parent_notification(
                    student=student,
                    notification_type='OVERDUE',
                    message=f"Access to exams/hall tickets for {student.user.get_full_name()} has been BLOCKED due to pending fee dues."
                )
        
        return overdue_exists

    @staticmethod
    @transaction.atomic
    def process_daily_fee_updates():
        """
        Daily task to:
        1. Notify parents of approaching due dates (e.g., in 3 days).
        2. Mark installments as OVERDUE.
        3. Apply late fees based on rules.
        4. Update student blocking status.
        """
        from .models import LateFeeRule
        today = timezone.now().date()
        three_days_later = today + timezone.timedelta(days=3)
        
        # 1. Approaching Due Dates
        approaching = FeeInstallment.objects.filter(
            status__in=['PENDING', 'PARTIALLY_PAID'],
            due_date=three_days_later
        )
        for inst in approaching:
            FeeAccountingService.send_parent_notification(
                student=inst.student,
                notification_type='DUE_APPROACHING',
                message=f"Reminder: Fee installment '{inst.name}' for {inst.student.user.get_full_name()} is due on {inst.due_date}."
            )

        # 2. Mark OVERDUE and apply Late Fees
        overdue_insts = FeeInstallment.objects.filter(
            status__in=['PENDING', 'PARTIALLY_PAID'],
            due_date__lt=today
        )
        
        late_fee_rule = LateFeeRule.objects.first()
        
        for inst in overdue_insts:
            # Change status to OVERDUE if not already
            if inst.status != 'OVERDUE':
                inst.status = 'OVERDUE'
                inst.save()
            
            # Apply Late Fee if rule is enabled
            if late_fee_rule and late_fee_rule.is_enabled:
                days_overdue = (today - inst.due_date).days
                if days_overdue > late_fee_rule.grace_period:
                    # Calculate late fee
                    late_fee_amount = 0
                    if late_fee_rule.type == 'Fixed':
                        late_fee_amount = late_fee_rule.amount
                    else:
                        late_fee_amount = (inst.total_amount - inst.paid_amount) * (late_fee_rule.amount / 100)
                    
                    if late_fee_amount > 0:
                        # Create Penalty entry in ledger
                        last_entry = FeeLedger.objects.filter(student=inst.student).order_by('-created_at').first()
                        current_balance = last_entry.balance_after if last_entry else 0
                        new_balance = current_balance + late_fee_amount
                        
                        FeeLedger.objects.create(
                            student=inst.student,
                            entry_type='PENALTY',
                            amount=late_fee_amount,
                            balance_after=new_balance,
                            description=f"Late Fee Applied: {inst.name} ({days_overdue} days overdue)",
                            reference_id=f"LATE-{inst.id}",
                            created_by=User.objects.filter(is_staff=True).first()
                        )
                        
                        inst.late_fee_applied += late_fee_amount
                        inst.save()
                        
                        FeeAccountingService.send_parent_notification(
                            student=inst.student,
                            notification_type='LATE_FEE',
                            message=f"Late fee of ₹{late_fee_amount} applied to {inst.student.user.get_full_name()}'s overdue installment '{inst.name}'."
                        )

            # Update blocking status
            FeeAccountingService.update_student_blocking_status(inst.student)
