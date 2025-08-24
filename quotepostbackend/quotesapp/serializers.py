from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Quote
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    class Meta:
        model = User
        fields = ['id','username','password']
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
class QuoteSerializer(serializers.ModelSerializer):
    user = serializers.ReadOnlyField(source='user.username')
    class Meta:
        model = Quote
        fields = ['id','user','text','created_at']
