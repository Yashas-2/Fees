import os
import django
from decimal import Decimal
from datetime import date, timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth.models import User
from fees.models import Batch, FeeTemplate, Student, Parent, FeeInstallment, FeeLedger

def seed_data():
    # 1. Create Superuser
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
        print("Superuser 'admin' created.")

    # 2. Create Batch
    batch, _ = Batch.objects.get_or_create(name='B.Tech 2025', academic_year='2025-26')
    print(f"Batch '{batch.name}' created.")

    # 3. Create Parent & Student
    parent_user, _ = User.objects.get_or_create(username='parent1', first_name='John', last_name='Doe')
    parent_user.set_password('parent123')
    parent_user.save()
    parent, _ = Parent.objects.get_or_create(user=parent_user, phone_number='1234567890')
    
    student_user, _ = User.objects.get_or_create(username='student1', first_name='Jane', last_name='Doe')
    student_user.set_password('student123')
    student_user.save()
    student, _ = Student.objects.get_or_create(
        user=student_user, 
        student_id='STU001', 
        batch=batch,
        parent=parent
    )
    print(f"Student '{student.student_id}' created.")

    # 4. Create Fee Template
    template, _ = FeeTemplate.objects.get_or_create(
        name='Annual Tuition Fee',
        amount=Decimal('50000.00'),
        fee_heads=[
            {'name': 'Tuition', 'amount': 40000},
            {'name': 'Lab Fee', 'amount': 10000}
        ],
        applicable_to=['B.Tech']
    )
    print(f"Template '{template.name}' created.")

    # 5. Assign Fee to Student (Manually for now)
    admin_user = User.objects.get(username='admin')
    
    # Create Ledger Entry (Debit)
    FeeLedger.objects.create(
        student=student,
        template=template,
        entry_type='DEBIT',
        amount=template.amount,
        balance_after=template.amount,
        description=f"Annual Fee Assigned: {template.name}",
        created_by=admin_user
    )

    # Create Installments
    due_date = date.today() + timedelta(days=30)
    FeeInstallment.objects.create(
        student=student,
        template=template,
        name='Installment 1',
        total_amount=Decimal('25000.00'),
        due_date=due_date,
        status='PENDING'
    )
    FeeInstallment.objects.create(
        student=student,
        template=template,
        name='Installment 2',
        total_amount=Decimal('25000.00'),
        due_date=due_date + timedelta(days=90),
        status='PENDING'
    )
    print("Fees assigned and installments created.")

if __name__ == '__main__':
    seed_data()
