from django.urls import path, include
from backendApp import views

urlpatterns = [
    
    # class-based views
   path('products/', views.Products.as_view()),
   path('products/<int:pk>/', views.ProductDetail.as_view())

]
