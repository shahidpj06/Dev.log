import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import PostCard from "../components/posts/PostCard";
import type { Post } from "../types/post";
import { getPublishedPosts } from "../services/postService";

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getPublishedPosts();
        setPosts(response.results);
        setTotalCount(response.count);
      } catch (error) {
        console.error("Failed to fetch posts: ", error);
        setError("Unable to load articles. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    void fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Developer community
          </p>

          <h1 className="mb-4 text-4xl font-bold text-slate-900">
            Explore developer stories.
          </h1>

          <p className="max-w-2xl text-lg leading-7 text-slate-600">
            Discover tutorials, engineering experiences and ideas shared by
            developers.
          </p>
        </section>

        <section id="posts">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Latest articles
            </h2>

            <span className="text-sm text-slate-500">
              {totalCount} articles
            </span>
          </div>

          {isLoading && (
            <p className="text-slate-500">Loading articles...</p>
          )}

          {error && (
            <p className="text-red-600">{error}</p>
          )}

          {!isLoading && !error && posts.length === 0 && (
            <p className="text-slate-500">
              No published articles yet.
            </p>
          )}

          {!isLoading && !error && posts.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default HomePage;
