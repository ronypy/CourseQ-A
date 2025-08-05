import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PostDetail.css';

function PostDetail({ 
  posts, 
  comments, 
  onAddComment, 
  onUpvotePost, 
  onUpvoteComment, 
  onUpdatePost, 
  onDeletePost 
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');

  const post = posts.find(p => p.id === id);
  const postComments = comments[id] || [];

  if (!post) {
    return (
      <div className="post-detail">
        <div className="error-message">
          <h2>Post Not Found</h2>
          <p>The post you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now().toString(),
      content: newComment.trim(),
      upvotes: 0,
      createdAt: new Date().toISOString(),
    };

    onAddComment(id, comment);
    setNewComment('');
  };

  const handleEditPost = () => {
    setEditTitle(post.title);
    setEditContent(post.content);
    setEditImageUrl(post.imageUrl || '');
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim()) {
      alert('Please enter a title for your post');
      return;
    }

    onUpdatePost(id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      imageUrl: editImageUrl.trim(),
    });

    setIsEditing(false);
  };

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      onDeletePost(id);
      navigate('/');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  return (
    <div className="post-detail">
      <div className="post-detail-container">
        {/* Post Content */}
        <article className="post-content">
          <div className="post-header">
            <div className="post-votes">
              <button 
                onClick={() => onUpvotePost(id)}
                className="upvote-btn"
                aria-label="Upvote"
              >
                ▲
              </button>
              <span className="vote-count">{post.upvotes}</span>
            </div>
            
            <div className="post-info">
              <h1 className="post-title">{post.title}</h1>
              <div className="post-meta">
                <span className="post-time">Posted {formatDate(post.createdAt)}</span>
                <span className="comment-count">
                  {postComments.length} comment{postComments.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>

          {post.content && (
            <div className="post-text">
              <p>{post.content}</p>
            </div>
          )}

          {post.imageUrl && (
            <div className="post-image">
              <img 
                src={post.imageUrl} 
                alt="Post content" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
                onLoad={(e) => {
                  e.target.style.display = 'block';
                  e.target.nextSibling.style.display = 'none';
                }}
              />
              <div className="image-error" style={{ display: 'none' }}>
                <div className="image-error-content">
                  <p>Unable to load image</p>
                  <small>The image may be restricted due to CORS policy or the URL is invalid.</small>
                  <p>Try using one of these working image services:</p>
                  <ul>
                    <li>https://picsum.photos/400/300</li>
                    <li>https://via.placeholder.com/400x300</li>
                    <li>https://source.unsplash.com/400x300</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="post-actions">
            <button onClick={() => navigate('/')} className="btn btn-secondary">
              ← Back to Home
            </button>
            <div className="post-edit-actions">
              <button onClick={handleEditPost} className="btn btn-outline">
                Edit Post
              </button>
              <button onClick={handleDeletePost} className="btn btn-danger">
                Delete Post
              </button>
            </div>
          </div>
        </article>

        {/* Edit Form */}
        {isEditing && (
          <div className="edit-form">
            <h3>Edit Post</h3>
            <div className="form-group">
              <label htmlFor="edit-title">Title *</label>
              <input
                type="text"
                id="edit-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="edit-content">Content</label>
              <textarea
                id="edit-content"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="form-textarea"
                rows="4"
              />
            </div>
            <div className="form-group">
              <label htmlFor="edit-imageUrl">Image URL</label>
              <input
                type="url"
                id="edit-imageUrl"
                value={editImageUrl}
                onChange={(e) => setEditImageUrl(e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-actions">
              <button onClick={handleCancelEdit} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleSaveEdit} className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Comments Section */}
        <section className="comments-section">
          <h3>Comments</h3>
          
          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="comment-input"
              rows="3"
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={!newComment.trim()}
            >
              Add Comment
            </button>
          </form>

          <div className="comments-list">
            {postComments.length === 0 ? (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            ) : (
              postComments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-votes">
                    <button 
                      onClick={() => onUpvoteComment(id, comment.id)}
                      className="upvote-btn small"
                      aria-label="Upvote comment"
                    >
                      ▲
                    </button>
                    <span className="vote-count">{comment.upvotes}</span>
                  </div>
                  
                  <div className="comment-content">
                    <p>{comment.content}</p>
                    <div className="comment-meta">
                      <span className="comment-time">
                        {formatDate(comment.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default PostDetail; 