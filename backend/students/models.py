from django.db import models



class Ball(models.Model):
    ball = models.FloatField()
    fan = models.CharField(max_length=100)

class Student(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    image = models.ImageField(upload_to='student_images/')
    
    balls = models.ManyToManyField(Ball, related_name='students')
    all_ball = models.FloatField(default=0)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
    
    
