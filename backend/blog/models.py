from django.db import models

class Image(models.Model):
    image = models.ImageField(upload_to='images/')


class Blog(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    images = models.ManyToManyField(Image, related_name='blogs')
    
