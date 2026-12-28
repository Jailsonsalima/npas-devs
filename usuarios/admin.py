from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Usuario


@admin.register(Usuario)
class UsuarioAdmin(UserAdmin):

    list_display = (
        'username',
        'email',
        'perfil',
        'is_active',
        'is_staff',
        'is_superuser',
    )

    list_filter = (
        'perfil',
        'is_active',
        'is_staff',
        'is_superuser',
    )

    search_fields = (
        'username',
        'email',
        'first_name',
        'last_name',
    )

    ordering = (
        'username',
    )

    fieldsets = UserAdmin.fieldsets + (
        ('Informações do Sistema', {
            'fields': (
                'perfil',
            ),
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Informações Adicionais', {
            'fields': (
                'perfil',
            ),
        }),
    )