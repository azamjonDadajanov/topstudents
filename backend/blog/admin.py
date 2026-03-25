from django.contrib import admin
from .models import Image, Blog


class InlineImage(admin.TabularInline):
    model = Blog.images.through
    extra = 1

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    inlines = [InlineImage]