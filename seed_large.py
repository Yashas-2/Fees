import os
import django
import random
from decimal import Decimal
from datetime import date, timedelta

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth.models import User
from fees.models import Batch, Student, Parent, FeeTemplate, FeeInstallment, FeeLedger

def seed_large_dataset():
    print("--- Starting Large Scale Seeding ---")
    
    # 1. Ensure Admin exists
    admin_user, _ = User.objects.get_or_create(username='admin')
    if _:
        admin_user.set_password('admin123')
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.save()

    # 2. Create 5 Batches
    batch_names = ['CS 2024', 'ME 2024', 'EC 2025', 'BT 2025', 'AI 2026']
    batches = []
    for name in batch_names:
        year = "2024-25" if "2024" in name else "2025-26" if "2025" in name else "2026-27"
        batch, created = Batch.objects.get_or_create(name=name, academic_year=year)
        batches.append(batch)
        print(f"Batch: {name} ({'Created' if created else 'Exists'})")

    # 3. Create a Fee Template for auto-assignment test
    template, _ = FeeTemplate.objects.get_or_create(
        name='General Tuition Fee',
        defaults={
            'amount': Decimal('60000.00'),
            'fee_heads': [{'name': 'Tuition', 'amount': 50000}, {'name': 'Development', 'amount': 10000}],
            'academic_year': '2025-26'
        }
    )

    # 4. Create 40 Students (8 per batch)
    first_names = ['Aarav', 'Vihaan', 'Aditya', 'Arjun', 'Sai', 'Ishaan', 'Ayaan', 'Krishna', 'Ananya', 'Diya', 'Pari', 'Saanvi', 'Myra', 'Aavya', 'Anika', 'Riya']
    last_names = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Singh', 'Patel', 'Reddy', 'Nair']

    total_students = 0
    for i, batch in enumerate(batches):
        print(f"Seeding students for {batch.name}...")
        for j in range(8): # 8 students per batch * 5 batches = 40 students
            idx = i * 8 + j + 1
            username = f'student_test_{idx}'
            
            # Create User
            user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'first_name': random.choice(first_names),
                    'last_name': random.choice(last_names),
                    'email': f'{username}@example.com'
                }
            )
            if created:
                user.set_password('pass123')
                user.save()

            # Create Parent (reuse some parents for siblings occasionally)
            parent_username = f'parent_test_{idx // 2}'
            p_user, _ = User.objects.get_or_create(username=parent_username, defaults={'first_name': 'Parent', 'last_name': user.last_name})
            parent, _ = Parent.objects.get_or_create(user=p_user, defaults={'phone_number': f'98765432{idx:02d}'})

            # Create Student
            student, s_created = Student.objects.get_or_create(
                student_id=f'STU{idx:03d}',
                defaults={
                    'user': user,
                    'batch': batch,
                    'parent': parent
                }
            )
            
            if s_created:
                total_students += 1
                # Add some initial ledger entries to make it look real
                FeeLedger.objects.create(
                    student=student,
                    template=template,
                    entry_type='DEBIT',
                    amount=template.amount,
                    balance_after=template.amount,
                    description=f"Initial assignment: {template.name}",
                    created_by=admin_user
                )
                
                # Add installments
                due = date.today() + timedelta(days=30)
                FeeInstallment.objects.create(
                    student=student,
                    template=template,
                    name='Term 1',
                    total_amount=template.amount / 2,
                    due_date=due,
                    status='PENDING'
                )
                FeeInstallment.objects.create(
                    student=student,
                    template=template,
                    name='Term 2',
                    total_amount=template.amount / 2,
                    due_date=due + timedelta(days=90),
                    status='PENDING'
                )

    print(f"\nSuccessfully seeded {len(batches)} batches and {total_students} students.")

if __name__ == '__main__':
    seed_large_dataset()
