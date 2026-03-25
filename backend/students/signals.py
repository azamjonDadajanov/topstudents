from django.db import models
from django.db.models.signals import m2m_changed, post_save
from django.dispatch import receiver

from .models import Ball, Student



def update_student_total(student):
    total = student.balls.aggregate(total_ball_sum=models.Sum('ball'))['total_ball_sum'] or 0
    if student.all_ball != total:
        Student.objects.filter(pk=student.pk).update(all_ball=total)
        student.all_ball = total
    return student


from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from .views import get_top_students_data

def refresh_top_students():
    channel_layer = get_channel_layer()
    students = get_top_students_data()
    async_to_sync(channel_layer.group_send)(
        'top_students',
        {
            'type': 'top_students_update',
            'students': students
        }
    )


@receiver(post_save, sender=Student)
def student_saved(sender, instance, created, **kwargs):
    if created:
        refresh_top_students()


@receiver(m2m_changed, sender=Student.balls.through)
def student_balls_changed(sender, instance, action, reverse, pk_set, **kwargs):
    if action in {'post_add', 'post_remove', 'post_clear'}:
        if reverse:
            students = instance.students.all()
            if pk_set:
                students = students.filter(pk__in=pk_set)
            for student in students:
                update_student_total(student)
        else:
            update_student_total(instance)
        refresh_top_students()


@receiver(post_save, sender=Ball)
def ball_saved(sender, instance, **kwargs):
    for student in instance.students.all():
        update_student_total(student)
    refresh_top_students()
