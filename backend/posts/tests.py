from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Post

class PostAPITest(APITestCase):

    def setUp(self):
        User = get_user_model()

        self.author = User.objects.create_user(
            username="author",
            password="test-password-123"
        )

        self.other_user = User.objects.create_user(
            username="other",
            password="test-password-123"
        )

        self.published_post = Post.objects.create(
            title="Published Article",
            slug="published-article",
            content="This is a published article.",
            author=self.author,
            status=Post.Status.PUBLISHED,
        )

        self.draft_post = Post.objects.create(
            title="Draft Article",
            slug="draft-article",
            content="This is a draft article.",
            author=self.author,
            status=Post.Status.DRAFT,
        )

        self.list_url = reverse("published-post-list")

    def test_public_user_can_list_published_post(self):
        response = self.client.get(self.list_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["results"]), 1)

    def test_author_can_view_own_draft(self):
        self.client.force_authenticate(user=self.author)
        response = self.client.get(
            reverse("post-detail", kwargs={"pk": self.draft_post.pk})
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_other_user_cannot_view_draft(self):
        self.client.force_authenticate(user=self.other_user)

        response = self.client.get(
            reverse("post-detail", kwargs={"pk": self.draft_post.pk})
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_author_can_update_own_post(self):
        self.client.force_authenticate(user=self.author)

        response = self.client.patch(
            reverse("post-detail", kwargs={"pk": self.published_post.pk}),
            {"title": "Updated Article"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.published_post.refresh_from_db()
        self.assertEqual(self.published_post.title, "Updated Article")

    def test_other_user_cannot_update_post(self):
        self.client.force_authenticate(user=self.other_user)

        response = self.client.patch(
            reverse("post-detail", kwargs={"pk": self.published_post.pk}),
            {"title": "Unauthorized Update"},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_authenticated_user_can_create_draft(self):
        self.client.force_authenticate(user=self.other_user)

        response = self.client.post(
            reverse("post-create"),
            {
                "title": "New Article",
                "slug": "new-article",
                "content": "Created through the API.",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        new_post = Post.objects.get(slug="new-article")

        self.assertEqual(new_post.author, self.other_user)
        self.assertEqual(new_post.status, Post.Status.DRAFT)

    def test_search_returns_matching_published_posts(self):
        response = self.client.get(
            self.list_url,
            {"search": "Published"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["results"]), 1)
        self.assertEqual(
            response.data["results"][0]["id"],
            self.published_post.id,
        )

    def test_posts_can_be_ordered_by_title(self):
        Post.objects.create(
            title="Another Article",
            slug="another-article",
            content="An additional article.",
            author=self.author,
            status=Post.Status.PUBLISHED,
        )

        response = self.client.get(
            self.list_url,
            {"ordering": "title"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        titles = [
            post["title"]
            for post in response.data["results"]
        ]

        self.assertEqual(titles, sorted(titles))