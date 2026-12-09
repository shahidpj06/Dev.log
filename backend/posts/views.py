from django.db.models import Q
from rest_framework import generics, filters
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly

from .permissions import IsAuthorOrReadOnly


from .models import Post
from .serializers import PostSerializer

class PublishedPostListAPIView(generics.ListAPIView):
    serializer_class = PostSerializer

    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "content", "slug"]
    ordering = ["-created_at"]

    def get_queryset(self):
        return Post.objects.filter(
            status=Post.Status.PUBLISHED
        ).select_related("author")


class PostCreateAPIView(generics.CreateAPIView):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class PostDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = PostSerializer
    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsAuthorOrReadOnly
    ]

    def get_queryset(self):
        queryset = Post.objects.all()

        if self.request.user.is_authenticated:
            queryset = queryset.filter(
                Q(status = Post.Status.PUBLISHED) | 
                Q(author = self.request.user)
            )
        else:
            queryset = queryset.filter(
                status = Post.Status.PUBLISHED
            )

        return queryset.select_related("author")