from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FeeTemplateViewSet, 
    FeeCollectionViewSet, 
    InstallmentScheduleViewSet, 
    LateFeeRuleViewSet, 
    BatchViewSet,
    StudentViewSet,
    FeeAssignmentViewSet,
    FeeLedgerViewSet,
    FeeInstallmentViewSet,
    FeeAdjustmentViewSet,
    AuditLogViewSet,
    NotificationLogViewSet,
    dashboard_stats,
    reports_defaulters,
    reports_revenue,
    reports_scholarship_impact,
    export_defaulters_csv,
    export_revenue_csv,
    export_scholarship_csv,
    download_student_ledger_pdf
)

router = DefaultRouter()
router.register(r'templates', FeeTemplateViewSet)
router.register(r'collections', FeeCollectionViewSet)
router.register(r'installment-schedules', InstallmentScheduleViewSet)
router.register(r'late-fee', LateFeeRuleViewSet)
router.register(r'batches', BatchViewSet, basename='batch')
router.register(r'students', StudentViewSet, basename='student')
router.register(r'assignments', FeeAssignmentViewSet)
router.register(r'ledger', FeeLedgerViewSet)
router.register(r'student-installments', FeeInstallmentViewSet)
router.register(r'adjustments', FeeAdjustmentViewSet)
router.register(r'audit-logs', AuditLogViewSet)
router.register(r'notifications', NotificationLogViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('stats/', dashboard_stats, name='dashboard-stats'),
    path('reports/defaulters/', reports_defaulters, name='reports-defaulters'),
    path('reports/revenue/', reports_revenue, name='reports-revenue'),
    path('reports/scholarship-impact/', reports_scholarship_impact, name='reports-scholarship-impact'),
    path('reports/export/defaulters/', export_defaulters_csv, name='export-defaulters-csv'),
    path('reports/export/revenue/', export_revenue_csv, name='export-revenue-csv'),
    path('reports/export/scholarship/', export_scholarship_csv, name='export-scholarship-csv'),
    path('students/<int:student_id>/ledger-pdf/', download_student_ledger_pdf, name='student-ledger-pdf'),
]
