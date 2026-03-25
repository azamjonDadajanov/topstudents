from django.contrib import admin
from .models import Ball, Student


admin.site.register(Ball)


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    pass