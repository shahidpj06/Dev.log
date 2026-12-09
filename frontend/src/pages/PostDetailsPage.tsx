import { Link, useParams } from "react-router-dom";
import type { Post } from "../types/post";
import { useEffect, useState } from "react";
import { getPostById } from "../services/postService";
import Navbar from "../components/layout/Navbar";

const PostDetailsPage = () => {
  const { id } = useParams();

  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      const postId = Number(id);

      if (!Number.isInteger(postId) || postId <= 0) {
        setError("Invalid ID");
        setIsLoading(false);
        return;
      }

      try {
        const data = await getPostById(postId);
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch data", error);
        setError("Unable to load data");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchPost();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link
          to="/"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          ← Back to articles
        </Link>

        {isLoading && <p className="mt-8 text-slate-500">Loading article...</p>}

        {!isLoading && error && <p className="mt-8 text-red-600">{error}</p>}

        {!isLoading && !error && post && (
          <article className="mt-8">
            <h1 className="text-4xl font-bold leading-tight text-slate-900">
              {post.title}
            </h1>

            <div className="mt-4 flex gap-3 text-sm text-slate-500">
              <span>Author #{post.author}</span>
              <span>·</span>
              <span>
                {new Date(post.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="mt-8 whitespace-pre-wrap leading-8 text-slate-700">
              {post.content}
            </div>
          </article>
        )}
      </main>
    </div>
  );
};

export default PostDetailsPage;
