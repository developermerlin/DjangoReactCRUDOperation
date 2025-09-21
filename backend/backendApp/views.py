from django.shortcuts import render
from .models import Product
from .serializers import ProductSerializer
from rest_framework import generics

# Create your views here.

# ==============GENERICS==================

class Products(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer



class ProductDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    lookup_field = 'pk'