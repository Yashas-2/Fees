from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from django.utils import timezone

class FeeTemplate(models.Model):
    name = models.CharField(max_length=100)
    academic_year = models.CharField(max_length=20, default="2025-26")
    is_active = models.BooleanField(default=True)
    description = models.TextField(blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    fee_heads = models.JSONField(default=list)  # List of {name: string, amount: number}
    applicable_to = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class InstallmentSchedule(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    installments = models.JSONField(default=list)  # List of {name: string, percentage: number, due_date: string}
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class LateFeeRule(models.Model):
    LATE_FEE_TYPES = (
        ('Percentage', 'Percentage'),
        ('Fixed', 'Fixed Amount'),
    )
    type = models.CharField(max_length=20, choices=LATE_FEE_TYPES, default='Percentage')
    is_enabled = models.BooleanField(default=False)
    grace_period = models.IntegerField(default=7)
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    is_recurring = models.BooleanField(default=False)
    recurring_frequency = models.CharField(max_length=20, default='Daily', choices=[
        ('Daily', 'Daily'),
        ('Weekly', 'Weekly'),
        ('Monthly', 'Monthly')
    ])
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Late Fee Rule ({self.type})"

class Batch(models.Model):
    name = models.CharField(max_length=100)
    academic_year = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Batches"

    def __str__(self):
        return self.name

class Parent(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='parent_profile')
    phone_number = models.CharField(max_length=15, unique=True)
    address = models.TextField(blank=True)

    def __str__(self):
        return f"Parent: {self.user.get_full_name()} ({self.phone_number})"

class Student(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    student_id = models.CharField(max_length=20, unique=True)
    batch = models.ForeignKey(Batch, on_delete=models.PROTECT, related_name='students')
    parent = models.ForeignKey(Parent, on_delete=models.PROTECT, related_name='children', null=True)
    is_blocked = models.BooleanField(default=False, help_text="Block access to exams/hall tickets if dues exist")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.get_full_name()} ({self.student_id})"

    @property
    def pending_balance(self):
        latest_entry = self.ledger_entries.order_by('-created_at', '-id').first()
        return latest_entry.balance_after if latest_entry else 0

    @property
    def total_assigned_fee(self):
        from django.db.models import Sum
        return self.ledger_entries.filter(entry_type='DEBIT').aggregate(total=Sum('amount'))['total'] or 0

class FeeLedger(models.Model):
    ENTRY_TYPES = (
        ('DEBIT', 'Debit (Fee Assigned)'),
        ('CREDIT', 'Credit (Payment/Refund)'),
        ('ADJUSTMENT', 'Adjustment (Scholarship/Correction)'),
        ('PENALTY', 'Penalty (Late Fee)'),
    )
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='ledger_entries')
    template = models.ForeignKey(FeeTemplate, on_delete=models.SET_NULL, null=True, blank=True)
    entry_type = models.CharField(max_length=20, choices=ENTRY_TYPES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    balance_after = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    reference_id = models.CharField(max_length=100, blank=True, help_text="Transaction ID or Assignment ID")
    created_by = models.ForeignKey(User, on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.student.student_id} - {self.entry_type} - {self.amount}"

class FeeInstallment(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('PARTIALLY_PAID', 'Partially Paid'),
        ('PAID', 'Paid'),
        ('OVERDUE', 'Overdue'),
    )
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='installments')
    template = models.ForeignKey(FeeTemplate, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    paid_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    due_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    late_fee_applied = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    def __str__(self):
        return f"{self.student.student_id} - {self.name} - {self.status}"

class FeeCollection(models.Model):
    PAYMENT_METHODS = (
        ('CASH', 'Cash'),
        ('UPI', 'UPI'),
        ('CARD', 'Debit/Credit Card'),
        ('NET_BANKING', 'Net Banking'),
        ('BANK_TRANSFER', 'Bank Transfer'),
    )
    student = models.ForeignKey(Student, on_delete=models.PROTECT, related_name='collections')
    installment = models.ForeignKey(FeeInstallment, on_delete=models.SET_NULL, null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHODS)
    transaction_id = models.CharField(max_length=100, unique=True)
    collected_by = models.ForeignKey(User, on_delete=models.PROTECT, related_name='collected_payments')
    date_paid = models.DateTimeField(auto_now_add=True)
    remarks = models.TextField(blank=True)

    def __str__(self):
        return f"Payment: {self.transaction_id} - {self.amount}"

class FeeAdjustment(models.Model):
    ADJUSTMENT_TYPES = (
        ('SCHOLARSHIP', 'Scholarship'),
        ('CONCESSION', 'Concession'),
        ('CORRECTION', 'Data Correction'),
        ('REFUND', 'Refund'),
        ('WAIVER', 'Penalty Waiver'),
    )
    STATUS_CHOICES = (
        ('PENDING', 'Pending Approval'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
    )
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='adjustments')
    adjustment_type = models.CharField(max_length=20, choices=ADJUSTMENT_TYPES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    reason = models.TextField()
    requested_by = models.ForeignKey(User, on_delete=models.PROTECT, related_name='requested_adjustments')
    approved_by = models.ForeignKey(User, on_delete=models.PROTECT, null=True, blank=True, related_name='approved_adjustments')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class FeeAssignment(models.Model):
    RECIPIENT_TYPES = (
        ('Batch', 'Batch'),
        ('Student', 'Student'),
    )
    template = models.ForeignKey(FeeTemplate, on_delete=models.CASCADE)
    recipient_type = models.CharField(max_length=20, choices=RECIPIENT_TYPES)
    batch = models.ForeignKey(Batch, on_delete=models.SET_NULL, null=True, blank=True)
    student = models.ForeignKey(Student, on_delete=models.SET_NULL, null=True, blank=True)
    assigned_by = models.ForeignKey(User, on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('template', 'student', 'batch')

    def __str__(self):
        recipient = self.batch.name if self.recipient_type == 'Batch' else self.student.user.get_full_name()
        return f"{self.template.name} assigned to {recipient}"

class AuditLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.PROTECT)
    action = models.CharField(max_length=255)
    model_name = models.CharField(max_length=100)
    object_id = models.CharField(max_length=100)
    old_value = models.JSONField(null=True, blank=True)
    new_value = models.JSONField(null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)

    def __str__(self):
        return f"{self.user} - {self.action} - {self.timestamp}"

class NotificationLog(models.Model):
    NOTIFICATION_TYPES = (
        ('FEE_ASSIGNED', 'Fee Assigned'),
        ('DUE_APPROACHING', 'Due Date Approaching'),
        ('OVERDUE', 'Overdue'),
        ('LATE_FEE', 'Late Fee Applied'),
        ('PAYMENT_RECEIVED', 'Payment Completed'),
    )
    recipient_parent = models.ForeignKey(Parent, on_delete=models.CASCADE, related_name='notifications')
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES)
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='SENT', choices=[
        ('SENT', 'Sent'),
        ('DELIVERED', 'Delivered'),
        ('FAILED', 'Failed'),
    ])
    reference_id = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f"Notification to {self.recipient_parent.phone_number} - {self.type}"
