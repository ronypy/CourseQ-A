import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home({ posts, onUpvote, comments }) {
  const [sortBy, setSortBy] = useState('time'); // 'time' or 'upvotes'
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAndSortedPosts = useMemo(() => {
    let filtered = posts;
    
    // Filter by search query
    if (searchQuery.trim()) {
      filtered = posts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Sort posts
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'time') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === 'upvotes') {
        return b.upvotes - a.upvotes;
      }
      return 0;
    });
    
    return sorted;
  }, [posts, sortBy, searchQuery]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays}d ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  return (
    <div className="home">
      <div className="home-header">
        <h2>Course Questions & Discussions</h2>
        <p>Ask questions, share insights, and help your fellow students</p>
      </div>

      <div className="controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search posts by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="sort-container">
          <label>Sort by:</label>
          <div className="sort-buttons">
            <button
              onClick={() => setSortBy('time')}
              className={`sort-btn ${sortBy === 'time' ? 'active' : ''}`}
            >
              Newest First
            </button>
            <button
              onClick={() => setSortBy('upvotes')}
              className={`sort-btn ${sortBy === 'upvotes' ? 'active' : ''}`}
            >
              Most Upvoted
            </button>
          </div>
        </div>
      </div>

      <div className="posts-container">
        {filteredAndSortedPosts.length === 0 ? (
          <div className="no-posts">
            {searchQuery ? (
              <p>No posts found matching "{searchQuery}"</p>
            ) : (
              <div>
                <p>No posts yet! Be the first to ask a question.</p>
                <Link to="/create" className="create-first-post-btn">
                  Create Your First Post
                </Link>
              </div>
            )}
          </div>
        ) : (
          filteredAndSortedPosts.map(post => (
            <div key={post.id} className="post-card">
              <div className="post-votes">
                <button 
                  onClick={() => onUpvote(post.id)}
                  className="upvote-btn"
                  aria-label="Upvote"
                >
                  ▲
                </button>
                <span className="vote-count">{post.upvotes}</span>
              </div>
              
              <div className="post-content">
                <Link to={`/post/${post.id}`} className="post-title">
                  {post.title}
                </Link>
                <div className="post-meta">
                  <span className="post-time">
                    {formatDate(post.createdAt)}
                  </span>
                  {(comments[post.id]?.length || 0) > 0 && (
                    <span className="comment-count">
                      {comments[post.id]?.length || 0} comment{(comments[post.id]?.length || 0) !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home; 