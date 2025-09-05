import PostForm from "../components/post-form/PostForm";

export default function EditPost({ post }) {
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Post</h2>
      <PostForm post={post} />
    </div>
  );
}
