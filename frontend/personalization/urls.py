from django.urls import path
from .views import personalization
urlpatterns = [ path('', personalization) ]