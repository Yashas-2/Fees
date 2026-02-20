from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    FeeTemplate, FeeCollection, InstallmentSchedule, LateFeeRule, 
    Batch, Student, Parent, FeeLedger, FeeInstallment, FeeAdjustment, AuditLog, NotificationLog, FeeAssignment
)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']

class FeeTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeeTemplate
        fields = '__all__'

class InstallmentScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = InstallmentSchedule
        fields = '__all__'

class LateFeeRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = LateFeeRule
        fields = '__all__'

class BatchSerializer(serializers.ModelSerializer):
    student_count = serializers.IntegerField(source='students.count', read_only=True)
    class Meta:
        model = Batch
        fields = '__all__'

class ParentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Parent
        fields = '__all__'

class StudentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    batch_name = serializers.CharField(source='batch.name', read_only=True)
    parent_name = serializers.CharField(source='parent.user.get_full_name', read_only=True)
    pending_balance = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    total_assigned_fee = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    
    class Meta:
        model = Student
        fields = '__all__'

class FeeLedgerSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(source='created_by.get_full_name', read_only=True)
    fee_heads = serializers.JSONField(source='template.fee_heads', read_only=True)
    class Meta:
        model = FeeLedger
        fields = '__all__'

class FeeInstallmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeeInstallment
        fields = '__all__'

class FeeCollectionSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.user.get_full_name', read_only=True)
    collected_by_name = serializers.CharField(source='collected_by.get_full_name', read_only=True)
    
    class Meta:
        model = FeeCollection
        fields = '__all__'

class FeeAdjustmentSerializer(serializers.ModelSerializer):
    requested_by_name = serializers.CharField(source='requested_by.get_full_name', read_only=True)
    approved_by_name = serializers.CharField(source='approved_by.get_full_name', read_only=True)
    
    class Meta:
        model = FeeAdjustment
        fields = '__all__'

class FeeAssignmentSerializer(serializers.ModelSerializer):
    template_name = serializers.CharField(source='template.name', read_only=True)
    batch_name = serializers.CharField(source='batch.name', read_only=True)
    student_name = serializers.CharField(source='student.user.get_full_name', read_only=True)
    assigned_by_name = serializers.CharField(source='assigned_by.get_full_name', read_only=True)

    class Meta:
        model = FeeAssignment
        fields = '__all__'

class AuditLogSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)
    class Meta:
        model = AuditLog
        fields = '__all__'

class NotificationLogSerializer(serializers.ModelSerializer):
    parent_name = serializers.CharField(source='recipient_parent.user.get_full_name', read_only=True)
    student_name = serializers.CharField(source='student.user.get_full_name', read_only=True)
    
    class Meta:
        model = NotificationLog
        fields = '__all__'
