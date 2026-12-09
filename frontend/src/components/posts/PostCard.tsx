import type { Post } from "../../types/post";
import { Link } from "react-router-dom";

interface PostCardProps {
  post?: Post;
}

const PostCard = (props: PostCardProps) => {
  const formattedDate = new Date(props.post?.created_at ?? '').toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  );
  return (
    <article className="rounded-xl border border-slate-200 p-6 bg-white transition-shadow hover:shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Article
        </span>

        <span className="text-sm text-slate-400">
          {formattedDate || "1-11-2015"}
        </span>
      </div>

      <h2 className="mb-3 text-xl font-bold text-slate-900">
        {props.post?.title}
      </h2>

      <p className="mb-5 text-sm leading-6 text-slate-600">
        {props.post?.content}
      </p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">
          Author #{props.post?.author}
        </span>

        <Link to={`/posts/${props.post?.id}`} className="text-sm font-semibold text-blue-600">
          Read article →
        </Link>
      </div>
    </article>
  );
};

export default PostCard;
