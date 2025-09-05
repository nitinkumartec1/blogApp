import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post?.userId === userData?.$id;

  useEffect(() => {
    if (!slug) {
      navigate("/");
      return;
    }

    const fetchPost = async () => {
      try {
        const fetchedPost = await appwriteService.getPost(slug);
        if (fetchedPost) {
          setPost(fetchedPost);
        } else {
          navigate("/"); // not found
        }
      } catch (error) {
        console.error("Failed to fetch post:", error);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug, navigate]);

  const deletePost = async () => {
    if (!post) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );
    if (!confirmDelete) return;

    try {
      const status = await appwriteService.deletePost(post.$id);
      if (status) {
        await appwriteService.deleteFile(post.featuredImage);
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  if (loading) {
    return (
      <div className="py-8 text-center">
        <p className="text-gray-500">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">Post not found.</p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl overflow-hidden">
            <img
                src={appwriteService.getFileView(post.featuredImage)}
                alt={post.title}
                className="rounded-xl w-full max-h-[500px] object-cover"
            />

            {isAuthor && (
                <div className="absolute top-4 right-4 flex gap-3 z-10">
                <Link to={`/edit-post/${post.$id}`}>
                    <Button bgColor="bg-green-500">Edit</Button>
                </Link>
                <Button bgColor="bg-red-500" onClick={deletePost}>
                    Delete
                </Button>
                </div>
            )}
        </div>


        <div className="w-full mb-6">
          <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
          
        </div>

        <div className="browser-css prose max-w-none">
          {parse(post.content)}
        </div>
      </Container>
    </div>
  );
}
