import { Link } from "react-router-dom";
import Button from "../components/Button";

export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Welcome to <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">BlogApp</span>
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Share your thoughts, read stories, and connect with the community.
      </p>
      <Link to="/all-posts">
        <Button>Explore Posts</Button>
      </Link>
    </div>
  );
}
