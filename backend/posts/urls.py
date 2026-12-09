from django.urls import path

from .views import PublishedPostListAPIView, PostCreateAPIView, PostDetailAPIView

urlpatterns = [
    path("posts/", PublishedPostListAPIView.as_view(), name="published-post-list"),
    path("posts/create", PostCreateAPIView.as_view(), name="post-create"),
    path("posts/<int:pk>/", PostDetailAPIView.as_view(), name="post-detail"),
]