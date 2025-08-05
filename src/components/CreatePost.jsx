import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { testImageUrl, getImageErrorMessage } from '../utils/imageUtils';
import './CreatePost.css';

function CreatePost({ onAddPost }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageError, setImageError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Please enter a title for your post');
      return;
    }

    setIsSubmitting(true);

    // Create new post object
    const newPost = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl.trim(),
      upvotes: 0,
      createdAt: new Date().toISOString(),
    };

    // Add post to the list
    onAddPost(newPost);

    // Reset form and navigate to home
    setTitle('');
    setContent('');
    setImageUrl('');
    setImageError('');
    setIsSubmitting(false);
    
    navigate('/');
  };

  const handleImageUrlChange = async (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setImageError('');

    if (url.trim()) {
      // Test the image URL
      const isValid = await testImageUrl(url);
      if (!isValid) {
        setImageError(getImageErrorMessage(url));
      }
    }
  };

  return (
    <div className="create-post">
      <div className="create-post-container">
        <div className="create-post-header">
          <h2>Create a New Post</h2>
          <p>Share your coursework questions or insights with the community</p>
        </div>

        <form onSubmit={handleSubmit} className="create-post-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your post title..."
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Describe your question or share your thoughts..."
              rows="6"
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL (Optional)</label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={handleImageUrlChange}
              placeholder="https://picsum.photos/400/300"
              className={`form-input ${imageError ? 'error' : ''}`}
            />
            {imageError && (
              <small className="form-error">
                {imageError}
              </small>
            )}
            <small className="form-help">
              Add an external image URL to include an image with your post.
            </small>
            <div className="image-help">
              <small>Try these working image URLs:</small>
              <div className="image-examples">
                <button 
                  type="button" 
                  onClick={() => setImageUrl('https://picsum.photos/400/300')}
                  className="image-example-btn"
                >
                  Random Image
                </button>
                <button 
                  type="button" 
                  onClick={() => setImageUrl('https://via.placeholder.com/400x300/667eea/ffffff?text=Sample+Image')}
                  className="image-example-btn"
                >
                  Placeholder
                </button>
                <button 
                  type="button" 
                  onClick={() => setImageUrl('https://source.unsplash.com/400x300/?nature')}
                  className="image-example-btn"
                >
                  Nature Photo
                </button>
                <button 
                  type="button" 
                  onClick={() => setImageUrl('https://source.unsplash.com/400x300/?technology')}
                  className="image-example-btn"
                >
                  Tech Photo
                </button>
              </div>
              <small style={{ color: '#dc3545', marginTop: '0.5rem', display: 'block' }}>
                Note: Many external image URLs may not work due to CORS restrictions. 
                Use the buttons above for guaranteed working images.
              </small>
            </div>
          </div>

          {imageUrl && (
            <div className="image-preview">
              <label>Image Preview:</label>
              <img 
                src={imageUrl} 
                alt="Preview" 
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
                Unable to load image. Please check the URL or try a different image service like Picsum Photos.
              </div>
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting || !title.trim()}
            >
              {isSubmitting ? 'Creating...' : 'Create Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost; 