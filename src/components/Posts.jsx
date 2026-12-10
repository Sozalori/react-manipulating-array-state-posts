
import { useState } from "react";

const initialPosts = [
  {
    id: 1,
    title: "Post Title #1",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel turpis vestibulum, aliquet ipsum vitae, auctor risus. Morbi tincidunt, leo non molestie consectetur, elit libero faucibus tellus, sed fringilla tortor libero sit amet odio. Maecenas sed ante condimentum mauris euismod pellentesque eu eu justo...",
    likes: 10,
  },
  {
    id: 2,
    title: "Post Title #2",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus vel turpis vestibulum, aliquet ipsum vitae, auctor risus. Morbi tincidunt, leo non molestie consectetur, elit libero faucibus tellus, sed fringilla tortor libero sit amet odio. Maecenas sed ante condimentum mauris euismod pellentesque eu eu justo...",
    likes: 30,
  },
];

function Posts() {
  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            likes: post.likes + 1,
          };
        }

        return post;
      })
    );
  };

  const handleDislike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            likes: Math.max(0, post.likes - 1),
          };
        }

        return post;
      })
    );
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>

      <div className="post-list">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <div className="post-header">
              <h2>{post.title}</h2>

              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="post-actions">
              <button
                className="like-button"
                onClick={() => handleLike(post.id)}
              >
                Like
              </button>

              <button
                className="dislike-button"
                onClick={() => handleDislike(post.id)}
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
