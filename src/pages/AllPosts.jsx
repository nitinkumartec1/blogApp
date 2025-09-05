import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import PostCard from "../components/PostCard";
import { Link } from "react-router-dom";

export default function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  appwriteService
    .getPosts()
    .then((posts) => {
      setPosts(posts); // ✅ directly use the array
    })
    .catch((error) => {
      console.error("Error fetching posts:", error);
      setPosts([]);
    })
    .finally(() => setLoading(false));
}, []);


  if (loading) {
    return <p className="text-gray-600">Loading posts...</p>;
  }

  return (
    <div className="py-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">All Posts</h2>
      {posts.length === 0 ? (
        <p className="text-gray-600">No posts available. Start by creating one!</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.$id} {...post} />
          ))}
        </div>
      )}
    </div>
  );
}
