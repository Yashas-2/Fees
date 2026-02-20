from rest_framework import permissions

class IsAdminUser(permissions.BasePermission):
    """
    Allows access only to admin users.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_staff)

class IsStudentUser(permissions.BasePermission):
    """
    Allows access only to student users.
    """
    def has_permission(self, request, view):
        return bool(request.user and hasattr(request.user, 'student_profile'))

class IsParentUser(permissions.BasePermission):
    """
    Allows access only to parent users.
    """
    def has_permission(self, request, view):
        return bool(request.user and hasattr(request.user, 'parent_profile'))

class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object or admins to access it.
    """
    def has_object_permission(self, request, view, obj):
        if request.user.is_staff:
            return True
        
        # Check if obj is a Student or has a student attribute
        student = None
        if hasattr(obj, 'student'):
            student = obj.student
        elif hasattr(obj, 'student_profile'):
            student = obj # obj is the User
        elif hasattr(obj, 'user') and hasattr(obj.user, 'student_profile'):
            student = obj # obj is the Student
            
        if student and hasattr(request.user, 'student_profile'):
            return student.user == request.user
            
        # Check for parent access
        if student and hasattr(request.user, 'parent_profile'):
            return student.parent and student.parent.user == request.user
            
        return False
