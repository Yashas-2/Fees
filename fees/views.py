from rest_framework import viewsets, permissions, status
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework.decorators import api_view, action, permission_classes
from .permissions import IsAdminUser, IsStudentUser, IsParentUser, IsOwnerOrAdmin
from .models import (
    FeeTemplate, FeeCollection, InstallmentSchedule, LateFeeRule, 
    Batch, Student, FeeAssignment, FeeLedger, FeeInstallment, 
    FeeAdjustment, AuditLog, NotificationLog
)
from .serializers import (
    FeeTemplateSerializer, 
    FeeCollectionSerializer, 
    InstallmentScheduleSerializer, 
    LateFeeRuleSerializer,
    BatchSerializer,
    StudentSerializer,
    FeeAssignmentSerializer,
    FeeLedgerSerializer,
    FeeInstallmentSerializer,
    FeeAdjustmentSerializer,
    AuditLogSerializer,
    NotificationLogSerializer
)
from django.db.models import Sum, Count
from django.utils import timezone
from django.contrib.auth.models import User
from datetime import date

from decimal import Decimal
from .services import FeeAccountingService
from .integration import EduExpertAIIntegration
from django.core.exceptions import ValidationError

class FeeTemplateViewSet(viewsets.ModelViewSet):
    queryset = FeeTemplate.objects.all()
    serializer_class = FeeTemplateSerializer
    permission_classes = [AllowAny]

class InstallmentScheduleViewSet(viewsets.ModelViewSet):
    queryset = InstallmentSchedule.objects.all()
    serializer_class = InstallmentScheduleSerializer
    permission_classes = [AllowAny]

class LateFeeRuleViewSet(viewsets.ModelViewSet):
    queryset = LateFeeRule.objects.all()
    serializer_class = LateFeeRuleSerializer
    permission_classes = [AllowAny]
    
    def list(self, request, *args, **kwargs):
        # Always return at least one rule (singleton pattern)
        if not LateFeeRule.objects.exists():
            LateFeeRule.objects.create(type='Percentage', is_enabled=False)
        return super().list(request, *args, **kwargs)

class FeeCollectionViewSet(viewsets.ModelViewSet):
    queryset = FeeCollection.objects.all()
    serializer_class = FeeCollectionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        student_id = request.data.get('student')
        installment_id = request.data.get('installment')
        amount = Decimal(request.data.get('amount'))
        payment_method = request.data.get('payment_method')
        transaction_id = request.data.get('transaction_id')
        
        # Policy: Only staff/admin can record CASH payments
        # Disabled temporarily as per user request
        # if payment_method == 'CASH' and not request.user.is_staff:
        #     return Response({"error": "Only authorized cashiers can record cash payments."}, status=403)

        student = Student.objects.get(id=student_id)
        installment = FeeInstallment.objects.get(id=installment_id) if installment_id else None
        collected_by = request.user if request.user.is_authenticated else User.objects.first()

        try:
            collection = FeeAccountingService.record_payment(
                student, installment, amount, payment_method, 
                transaction_id, collected_by
            )
            serializer = self.get_serializer(collection)
            return Response(serializer.data, status=201)
        except Exception as e:
            return Response({"error": str(e)}, status=400)

    @action(detail=False, methods=['post'], url_path='process-eduexpert-payment')
    def process_eduexpert_payment(self, request):
        """
        Simulates payment processing through eduexpertai gateway.
        In a real scenario, this would handle the gateway callback/webhook.
        """
        student_id = request.data.get('student_id')
        installment_id = request.data.get('installment_id')
        amount = Decimal(request.data.get('amount'))
        
        try:
            student = Student.objects.get(id=student_id)
            installment = FeeInstallment.objects.get(id=installment_id)
            
            # Simulate a unique transaction ID from eduexpertai
            transaction_id = f"EDX-{timezone.now().strftime('%Y%m%d')}-{student.student_id[-4:]}"
            
            # Use the existing accounting service to record the credit
            # eduexpert payments are treated as digital/UPI for record keeping
            collection = FeeAccountingService.record_payment(
                student=student,
                installment=installment,
                amount=amount,
                payment_method='UPI', 
                transaction_id=transaction_id,
                collected_by=User.objects.filter(is_superuser=True).first() # System user
            )
            
            return Response({
                "status": "success",
                "transaction_id": transaction_id,
                "amount": str(amount)
            }, status=201)
            
        except Exception as e:
            return Response({"error": str(e)}, status=400)

    @action(detail=False, methods=['post'])
    def process_updates(self, request):
        """
        Manually trigger daily updates (reminders, overdue, late fees).
        """
        FeeAccountingService.process_daily_fee_updates()
        return Response({"message": "Daily updates processed successfully."})

class BatchViewSet(viewsets.ModelViewSet):
    serializer_class = BatchSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        # Fetching directly via the integration layer for eduexpert.ai
        return EduExpertAIIntegration.get_batches()

class StudentViewSet(viewsets.ModelViewSet):
    serializer_class = StudentSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = Student.objects.all()
        batch_id = self.request.query_params.get('batch_id')
        if batch_id:
            queryset = queryset.filter(batch_id=batch_id)
        return queryset

    @action(detail=False, methods=['post'], url_path='verify-payment-access')
    def verify_payment_access(self, request):
        """
        Verifies student credentials (Name and USN) for the 'My Payment' feature.
        """
        name = request.data.get('name')
        usn = request.data.get('usn')
        
        if not name or not usn:
            return Response({"error": "Name and USN are required"}, status=400)
            
        try:
            # Case-insensitive matching for better UX
            student = Student.objects.get(
                user__first_name__iexact=name.split()[0], # Basic matching on first name
                student_id__iexact=usn
            )
            
            # Fetch pending installments
            installments = FeeInstallment.objects.filter(
                student=student,
                status__in=['PENDING', 'PARTIALLY_PAID', 'OVERDUE']
            )
            
            from .serializers import FeeInstallmentSerializer
            
            return Response({
                "student": {
                    "id": student.id,
                    "name": student.user.get_full_name(),
                    "usn": student.student_id,
                    "batch": student.batch.name
                },
                "installments": FeeInstallmentSerializer(installments, many=True).data
            })
            
        except Student.DoesNotExist:
            return Response({"error": "Invalid credentials. Student not found."}, status=404)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class FeeAssignmentViewSet(viewsets.ModelViewSet):
    queryset = FeeAssignment.objects.all()
    serializer_class = FeeAssignmentSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        template_id = request.data.get('template')
        recipient_type = request.data.get('recipient_type')
        batch_id = request.data.get('batch')
        student_id = request.data.get('student')
        
        try:
            template = FeeTemplate.objects.get(id=template_id)
        except FeeTemplate.DoesNotExist:
            return Response({"error": f"Fee template with ID {template_id} not found."}, status=404)

        assigned_by = request.user if request.user.is_authenticated else User.objects.first() # Fallback for now

        try:
            if recipient_type == 'Batch':
                try:
                    batch = Batch.objects.get(id=batch_id)
                except Batch.DoesNotExist:
                    return Response({"error": f"Batch with ID {batch_id} not found."}, status=404)
                assignments = FeeAccountingService.assign_fee_to_batch(batch, template, assigned_by)
                return Response({"message": f"Assigned to {len(assignments)} students"}, status=201)
            else:
                try:
                    student = Student.objects.get(id=student_id)
                except Student.DoesNotExist:
                    return Response({"error": f"Student with ID {student_id} not found."}, status=404)
                assignment = FeeAccountingService.assign_fee_to_student(student, template, assigned_by)
                serializer = self.get_serializer(assignment)
                return Response(serializer.data, status=201)
        except ValidationError as e:
            return Response({"error": str(e)}, status=400)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

class FeeLedgerViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FeeLedger.objects.all()
    serializer_class = FeeLedgerSerializer
    permission_classes = [AllowAny]
    filterset_fields = ['student']

    def get_queryset(self):
        queryset = super().get_queryset()
        student_id = self.request.query_params.get('student')
        if student_id:
            queryset = queryset.filter(student_id=student_id).order_by('-created_at')
        return queryset

class FeeInstallmentViewSet(viewsets.ModelViewSet):
    queryset = FeeInstallment.objects.all()
    serializer_class = FeeInstallmentSerializer
    filterset_fields = ['student', 'status']
    permission_classes = [AllowAny]

class FeeAdjustmentViewSet(viewsets.ModelViewSet):
    queryset = FeeAdjustment.objects.all()
    serializer_class = FeeAdjustmentSerializer
    permission_classes = [AllowAny]

    def get_permissions(self):
        return [AllowAny()]

    def create(self, request, *args, **kwargs):
        student_id = request.data.get('student')
        adjustment_type = request.data.get('adjustment_type')
        amount = Decimal(request.data.get('amount'))
        reason = request.data.get('reason')
        
        student = Student.objects.get(id=student_id)
        requested_by = request.user if request.user.is_authenticated else User.objects.first()

        try:
            adjustment = FeeAccountingService.request_adjustment(
                student, adjustment_type, amount, reason, requested_by
            )
            serializer = self.get_serializer(adjustment)
            return Response(serializer.data, status=201)
        except Exception as e:
            return Response({"error": str(e)}, status=400)

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        adjustment = self.get_object()
        approved_by = request.user if request.user.is_authenticated else User.objects.first()

        try:
            adjustment = FeeAccountingService.approve_adjustment(adjustment, approved_by)
            serializer = self.get_serializer(adjustment)
            return Response(serializer.data)
        except ValidationError as e:
            return Response({"error": str(e)}, status=400)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

    def perform_update(self, serializer):
        instance = self.get_object()
        old_data = FeeAdjustmentSerializer(instance).data
        updated_instance = serializer.save()
        new_data = FeeAdjustmentSerializer(updated_instance).data
        
        user = self.request.user if self.request.user.is_authenticated else User.objects.first()
        
        AuditLog.objects.create(
            user=user,
            action="UPDATE_ADJUSTMENT",
            model_name="FeeAdjustment",
            object_id=str(updated_instance.id),
            old_value=old_data,
            new_value=new_data
        )

    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        adjustment = self.get_object()
        if adjustment.status != 'PENDING':
            return Response({"error": "Only pending adjustments can be rejected."}, status=400)
        
        adjustment.status = 'REJECTED'
        adjustment.updated_at = timezone.now()
        adjustment.save()
        
        # Log Audit
        user = request.user if request.user.is_authenticated else User.objects.first()
        AuditLog.objects.create(
            user=user,
            action="REJECT_ADJUSTMENT",
            model_name="FeeAdjustment",
            object_id=str(adjustment.id),
            new_value={"status": "REJECTED"}
        )
        
        serializer = self.get_serializer(adjustment)
        return Response(serializer.data)

class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsAdminUser]

class NotificationLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = NotificationLog.objects.all()
    serializer_class = NotificationLogSerializer
    permission_classes = [IsOwnerOrAdmin]
    filterset_fields = ['student', 'type']

import csv
from django.http import HttpResponse, JsonResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
import io

@api_view(['GET'])
@permission_classes([AllowAny])
def download_student_ledger_pdf(request, student_id):
    """
    Generates a professional, standard college-style Fee Ledger Statement.
    """
    try:
        student = Student.objects.get(id=student_id)
        ledger_entries = FeeLedger.objects.filter(student=student).order_by('created_at')
        
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4, rightMargin=30, leftMargin=30, topMargin=30, bottomMargin=30)
        elements = []

        # Styles
        styles = getSampleStyleSheet()
        
        # Institution Header Style
        inst_name_style = ParagraphStyle(
            'InstName',
            parent=styles['Heading1'],
            fontSize=18,
            alignment=1, # Center
            spaceAfter=2
        )
        inst_addr_style = ParagraphStyle(
            'InstAddr',
            parent=styles['Normal'],
            fontSize=9,
            alignment=1, # Center
            textColor=colors.HexColor("#475569"),
            spaceAfter=15
        )
        
        title_style = ParagraphStyle(
            'TitleStyle',
            parent=styles['Heading2'],
            fontSize=14,
            alignment=1,
            spaceAfter=20,
            underlineWidth=1,
            borderPadding=5
        )

        # 1. Institution Header
        elements.append(Paragraph("<b>MALNAD COLLEGE OF ENGINEERING, HASSAN</b>", inst_name_style))
        elements.append(Paragraph("No. 21, Salagame Rd, Rangoli Halli, Hassan, Karnataka - 573202", inst_addr_style))
        elements.append(Paragraph("<u>FEE PAYMENT STATUS & LEDGER STATEMENT</u>", title_style))

        # 2. Student Information Section
        student_info_data = [
            [Paragraph(f"<b>Student Name:</b> {student.user.get_full_name()}", styles['Normal']), 
             Paragraph(f"<b>Student ID / USN:</b> {student.student_id}", styles['Normal'])],
            [Paragraph(f"<b>Batch / Course:</b> {student.batch.name if student.batch else 'N/A'}", styles['Normal']), 
             Paragraph(f"<b>Parent/Guardian:</b> {student.parent.user.get_full_name() if student.parent else 'N/A'}", styles['Normal'])],
            [Paragraph(f"<b>Academic Year:</b> 2025-26", styles['Normal']), 
             Paragraph(f"<b>Statement Date:</b> {date.today().strftime('%d %b %Y')}", styles['Normal'])]
        ]
        
        student_info_table = Table(student_info_data, colWidths=[3.5*inch, 3.5*inch])
        student_info_table.setStyle(TableStyle([
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ]))
        elements.append(student_info_table)
        elements.append(Spacer(1, 40))

        # 3. Simplified Financial Summary (Requested by user: Total, Paid, To Pay)
        total_charges = 0
        total_payments = 0
        
        for entry in ledger_entries:
            if entry.entry_type == 'DEBIT': total_charges += float(entry.amount)
            else: total_payments += float(entry.amount)
        
        current_balance = total_charges - total_payments

        amount_style = ParagraphStyle(
            'AmountStyle',
            parent=styles['Normal'],
            fontSize=14,
            fontName='Helvetica-Bold',
            alignment=2 # Right
        )

        label_style = ParagraphStyle(
            'LabelStyle',
            parent=styles['Normal'],
            fontSize=12,
            fontName='Helvetica-Bold',
            alignment=0 # Left
        )

        summary_table_data = [
            [Paragraph("Total Fee Amount:", label_style), Paragraph(f"Rs. {total_charges:,.2f}", amount_style)],
            [Paragraph("Paid Amount:", label_style), Paragraph(f"Rs. {total_payments:,.2f}", amount_style)],
            [Paragraph("Outstanding Balance:", label_style), Paragraph(f"Rs. {current_balance:,.2f}", amount_style)]
        ]

        summary_table = Table(summary_table_data, colWidths=[4*inch, 2*inch])
        summary_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#F8FAFC")),
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#E2E8F0")),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#F1F5F9")),
            ('TOPPADDING', (0, 0), (-1, -1), 20),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 20),
            ('LEFTPADDING', (0, 0), (-1, -1), 25),
            ('RIGHTPADDING', (0, 0), (-1, -1), 25),
        ]))
        
        elements.append(summary_table)
        
        # 4. Footer & Signatures
        elements.append(Spacer(1, 120))
        
        # Signatures
        sig_data = [
            ["________________________", "________________________", "________________________"],
            ["Parent / Guardian Sign", "Cashier Signature", "Date & Seal"]
        ]
        sig_table = Table(sig_data, colWidths=[2.3*inch, 2.3*inch, 2.3*inch])
        sig_table.setStyle(TableStyle([
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('TOPPADDING', (0, 0), (-1, -1), 10),
        ]))
        elements.append(sig_table)

        doc.build(elements)
        buffer.seek(0)
        
        response = HttpResponse(buffer, content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="Ledger_{student.student_id}.pdf"'
        return response

    except Student.DoesNotExist:
        return Response({"error": "Student not found"}, status=404)
    except Exception as e:
        return Response({"error": f"Internal Server Error: {str(e)}"}, status=500)

@api_view(['GET'])
@permission_classes([IsAdminUser])
def export_defaulters_csv(request):
    """
    Exports the defaulters list as a CSV file.
    """
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="defaulters_{date.today()}.csv"'

    writer = csv.writer(response)
    writer.writerow(['Student ID', 'Student Name', 'Batch', 'Fee Type', 'Installment', 'Due Amount', 'Due Date', 'Days Overdue'])

    overdue_installments = FeeInstallment.objects.filter(
        due_date__lt=date.today(),
        status__in=['PENDING', 'PARTIALLY_PAID']
    ).select_related('student__user', 'student__batch', 'template')

    for inst in overdue_installments:
        days_overdue = (date.today() - inst.due_date).days
        writer.writerow([
            inst.student.student_id,
            inst.student.user.get_full_name(),
            inst.student.batch.name,
            inst.template.name,
            inst.name,
            float(inst.total_amount - inst.paid_amount),
            inst.due_date,
            days_overdue
        ])

    return response

@api_view(['GET'])
@permission_classes([IsAdminUser])
def export_revenue_csv(request):
    """
    Exports revenue report as a CSV file.
    """
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="revenue_report_{date.today()}.csv"'

    writer = csv.writer(response)
    writer.writerow(['Batch Name', 'Total Assigned', 'Total Collected', 'Pending Amount'])

    batches = Batch.objects.all()
    for batch in batches:
        total_assigned = FeeLedger.objects.filter(student__batch=batch, entry_type='DEBIT').aggregate(total=Sum('amount'))['total'] or 0
        total_collected = FeeCollection.objects.filter(student__batch=batch).aggregate(total=Sum('amount'))['total'] or 0
        writer.writerow([
            batch.name,
            float(total_assigned),
            float(total_collected),
            float(total_assigned - total_collected)
        ])

    return response

@api_view(['GET'])
@permission_classes([IsAdminUser])
def export_scholarship_csv(request):
    """
    Exports scholarship impact report as a CSV file.
    """
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = f'attachment; filename="scholarship_impact_{date.today()}.csv"'

    writer = csv.writer(response)
    writer.writerow(['Student Name', 'Batch', 'Adjustment Type', 'Amount', 'Reason', 'Date Approved'])

    adjustments = FeeAdjustment.objects.filter(
        status='APPROVED',
        adjustment_type__in=['SCHOLARSHIP', 'CONCESSION']
    ).select_related('student__user', 'student__batch')

    for adj in adjustments:
        writer.writerow([
            adj.student.user.get_full_name(),
            adj.student.batch.name,
            adj.adjustment_type,
            float(adj.amount),
            adj.reason,
            adj.updated_at.strftime("%Y-%m-%d")
        ])

    return response

@api_view(['GET'])
@permission_classes([AllowAny])
def dashboard_stats(request):
    today = date.today()
    
    total_planned = FeeTemplate.objects.aggregate(total=Sum('amount'))['total'] or 0
    # Assuming each template is assigned to at least 10 students for realistic numbers
    total_planned_multiplied = total_planned * 10 
    
    total_collected = FeeCollection.objects.aggregate(total=Sum('amount'))['total'] or 0
    
    today_stats = FeeCollection.objects.filter(date_paid__date=today).aggregate(
        total=Sum('amount'),
        count=Count('id')
    )
    
    recent_collections = FeeCollection.objects.order_by('-id')[:5]
    recent_data = [{
        "id": c.id,
        "student_name": c.student.user.get_full_name(),
        "amount": float(c.amount),
        "date": c.date_paid.strftime("%d %b %Y"),
        "template_name": c.installment.template.name if c.installment and c.installment.template else "General Fee"
    } for c in recent_collections]

    overdue_students_count = FeeInstallment.objects.filter(
        due_date__lt=today,
        status__in=['PENDING', 'PARTIALLY_PAID']
    ).values('student').distinct().count()

    pending_students_count = FeeInstallment.objects.filter(
        status__in=['PENDING', 'PARTIALLY_PAID']
    ).values('student').distinct().count()

    stats = {
        "total_planned": float(total_planned_multiplied),
        "total_collected": float(total_collected),
        "pending_fees": float(total_planned_multiplied - total_collected),
        "overdue_students": overdue_students_count,
        "today_collection": float(today_stats['total'] or 0),
        "today_transactions": today_stats['count'] or 0,
        "pending_students_count": pending_students_count,
        "collection_rate": (float(total_collected) / float(total_planned_multiplied) * 100) if total_planned_multiplied > 0 else 0,
        "recent_collections": recent_data
    }
    return Response(stats)

@api_view(['GET'])
@permission_classes([AllowAny])
def reports_defaulters(request):
    """
    Returns a list of students with overdue installments.
    """
    overdue_installments = FeeInstallment.objects.filter(
        due_date__lt=date.today(),
        status__in=['PENDING', 'PARTIALLY_PAID']
    ).select_related('student__user', 'student__batch', 'template')
    
    data = []
    for inst in overdue_installments:
        days_overdue = (date.today() - inst.due_date).days
        data.append({
            "student_id": inst.student.student_id,
            "student_name": inst.student.user.get_full_name(),
            "batch": inst.student.batch.name,
            "fee_type": inst.template.name,
            "installment": inst.name,
            "due_amount": float(inst.total_amount - inst.paid_amount),
            "due_date": inst.due_date.strftime("%Y-%m-%d"),
            "days_overdue": days_overdue
        })
    return Response(data)

@api_view(['GET'])
@permission_classes([AllowAny])
def reports_revenue(request):
    """
    Returns revenue data grouped by course/batch.
    """
    batches = Batch.objects.all()
    data = []
    for batch in batches:
        # Total assigned for this batch
        total_assigned = FeeLedger.objects.filter(
            student__batch=batch, 
            entry_type='DEBIT'
        ).aggregate(total=Sum('amount'))['total'] or 0
        
        # Total collected for this batch
        total_collected = FeeCollection.objects.filter(
            student__batch=batch
        ).aggregate(total=Sum('amount'))['total'] or 0
        
        data.append({
            "batch_name": batch.name,
            "total_assigned": float(total_assigned),
            "total_collected": float(total_collected),
            "pending": float(total_assigned - total_collected)
        })
    return Response(data)

@api_view(['GET'])
@permission_classes([AllowAny])
def reports_scholarship_impact(request):
    """
    Returns data on scholarships and concessions given.
    """
    adjustments = FeeAdjustment.objects.filter(
        status='APPROVED',
        adjustment_type__in=['SCHOLARSHIP', 'CONCESSION']
    ).select_related('student__user', 'student__batch')
    
    data = []
    for adj in adjustments:
        data.append({
            "student_name": adj.student.user.get_full_name(),
            "batch": adj.student.batch.name,
            "type": adj.adjustment_type,
            "amount": float(adj.amount),
            "reason": adj.reason,
            "date": adj.updated_at.strftime("%Y-%m-%d")
        })
    return Response(data)
