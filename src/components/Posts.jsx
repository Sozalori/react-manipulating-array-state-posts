import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [posts, setPosts] = useState(postData);

  const handleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleDislike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? { ...post, likes: Math.max(0, post.likes - 1) }
          : post
      )
    );
  };

  return (
    <div className="app-wrapper min-h-screen bg-[#edf7f8] text-[#3d1c15] py-8 px-5 font-sans">
      <h1 className="app-title text-center text-3xl font-extrabold mb-6">
        Posts
      </h1>

      <div className="post-list max-w-[650px] mx-auto flex flex-col gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="post-item bg-[#faebd7] border-2 border-[#8b261d] rounded-md py-7 px-8"
          >
            <div className="post-header flex justify-between items-center mb-4">
              <h2 className="text-xl font-extrabold">{post.title}</h2>
              <div className="post-social-media-stats text-sm font-bold">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>

            <p className="post-content text-[15px] leading-relaxed text-[#4a2c24] mb-6">
              {post.content}
            </p>

            <div className="post-actions flex gap-4">
              <button
                onClick={() => handleLike(post.id)}
                className="like-button bg-[#8b261d] hover:bg-[#6e1c15] active:scale-95 text-white font-medium py-3 px-12 rounded-2xl transition cursor-pointer"
              >
                Like
              </button>
              <button
                onClick={() => handleDislike(post.id)}
                className="dislike-button bg-[#8b261d] hover:bg-[#6e1c15] active:scale-95 text-white font-medium py-3 px-12 rounded-2xl transition cursor-pointer"
              >
                Dislike
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
