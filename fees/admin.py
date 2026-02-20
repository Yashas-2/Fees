from django.contrib import admin
from .models import (
    FeeTemplate, FeeCollection, InstallmentSchedule, LateFeeRule, 
    Batch, Student, Parent, FeeLedger, FeeInstallment, 
    FeeAdjustment, AuditLog, FeeAssignment
)

@admin.register(FeeTemplate)
class FeeTemplateAdmin(admin.ModelAdmin):
    list_display = ('name', 'amount', 'academic_year', 'is_active')
    search_fields = ('name',)

@admin.register(Batch)
class BatchAdmin(admin.ModelAdmin):
    list_display = ('name', 'academic_year')

@admin.register(Parent)
class ParentAdmin(admin.ModelAdmin):
    list_display = ('user', 'phone_number')

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('student_id', 'user', 'batch', 'is_blocked')
    list_filter = ('batch', 'is_blocked')
    search_fields = ('student_id', 'user__username', 'user__first_name', 'user__last_name')

@admin.register(FeeLedger)
class FeeLedgerAdmin(admin.ModelAdmin):
    list_display = ('student', 'entry_type', 'amount', 'balance_after', 'created_at')
    list_filter = ('entry_type', 'created_at')
    readonly_fields = ('created_at',)

@admin.register(FeeInstallment)
class FeeInstallmentAdmin(admin.ModelAdmin):
    list_display = ('student', 'name', 'total_amount', 'due_date', 'status')
    list_filter = ('status', 'due_date')

@admin.register(FeeCollection)
class FeeCollectionAdmin(admin.ModelAdmin):
    list_display = ('transaction_id', 'student', 'amount', 'payment_method', 'date_paid')
    list_filter = ('payment_method', 'date_paid')
    readonly_fields = ('date_paid',)

@admin.register(FeeAdjustment)
class FeeAdjustmentAdmin(admin.ModelAdmin):
    list_display = ('student', 'adjustment_type', 'amount', 'status', 'created_at')
    list_filter = ('adjustment_type', 'status')

@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ('user', 'action', 'model_name', 'timestamp')
    readonly_fields = ('timestamp',)

@admin.register(FeeAssignment)
class FeeAssignmentAdmin(admin.ModelAdmin):
    list_display = ('template', 'recipient_type', 'batch', 'student', 'created_at')

admin.site.register(InstallmentSchedule)
admin.site.register(LateFeeRule)
