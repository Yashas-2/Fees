import os
import django
import json

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from fees.models import Batch, Student, FeeAssignment
from fees.integration import EduExpertAIIntegration

def test_data_retrieval():
    print("--- Starting Data Retrieval Test ---\n")
    
    # 1. Test Batch Retrieval
    try:
        batches = EduExpertAIIntegration.get_batches()
        print(f"Batches Found: {len(batches)}")
        for batch in batches:
            print(f"- Batch: {batch.name} (ID: {batch.id}, Year: {batch.academic_year})")
            
            # 2. Test Student Retrieval per Batch
            students = EduExpertAIIntegration.get_students(batch_id=batch.id)
            print(f"  Students in Batch '{batch.name}': {len(students)}")
            for student in students:
                # Handle potential null user/parent values gracefully
                full_name = student.user.get_full_name() if student.user else "Unknown User"
                print(f"    * Student: {full_name} (ID: {student.student_id}, Blocked: {student.is_blocked})")
                
    except Exception as e:
        print(f"Error during retrieval: {str(e)}")

    # 3. Test Fee Assignment Retrieval
    print("\n--- Recent Fee Assignments ---")
    assignments = FeeAssignment.objects.all().order_by('-created_at')[:5]
    if not assignments:
        print("No assignments found.")
    for assignment in assignments:
        recipient = assignment.batch.name if assignment.recipient_type == 'Batch' else assignment.student.student_id
        print(f"- Template: {assignment.template.name} assigned to {assignment.recipient_type}: {recipient} by {assignment.assigned_by.username}")

if __name__ == "__main__":
    test_data_retrieval()
