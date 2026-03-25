from django.http import JsonResponse

from .models import Student


def serialize_student(student):
    return {
        'id': student.id,
        'name': f'{student.first_name} {student.last_name}'.strip(),
        'score': student.all_ball,
        'image': student.image.url if student.image else None,
    }


def get_top_students_data():
    students = Student.objects.all().order_by('-all_ball', 'id')[:5]
    return [serialize_student(student) for student in students]


def get_top_students_api(request):
    return JsonResponse(get_top_students_data(), safe=False)
