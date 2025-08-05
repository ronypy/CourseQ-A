import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import Home from './components/Home';
import CreatePost from './components/CreatePost';
import PostDetail from './components/PostDetail';
import Header from './components/Header';

function App() {


  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('studentPosts');
    const parsedPosts = savedPosts ? JSON.parse(savedPosts) : [];
    
    // If no posts exist, add some sample posts to demonstrate the app
    if (parsedPosts.length === 0) {
      const samplePosts = [
        {
          id: '1',
          title: 'Help with React Hooks!',
          content: 'I\'m having trouble understanding useEffect and useState. Can someone explain the difference between dependency arrays and when to use each?',
          imageUrl: 'https://picsum.photos/400/300?random=1',
          upvotes: 15,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        },
        {
          id: '2',
          title: 'JavaScript Array Methods',
          content: 'What\'s the best way to filter and map arrays in JavaScript? Looking for performance tips.',
          imageUrl: 'https://picsum.photos/400/300?random=2',
          upvotes: 8,
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        },
        {
          id: '3',
          title: 'CSS Grid vs Flexbox',
          content: 'When should I use CSS Grid vs Flexbox? I\'m confused about which one to choose for different layouts.',
          imageUrl: 'https://picsum.photos/400/300?random=3',
          upvotes: 23,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        }
      ];
      return samplePosts;
    }
    
    return parsedPosts;
  });

  const [comments, setComments] = useState(() => {
    const savedComments = localStorage.getItem('studentComments');
    const parsedComments = savedComments ? JSON.parse(savedComments) : {};
    
    // If no comments exist, add some sample comments to demonstrate the app
    if (Object.keys(parsedComments).length === 0) {
      const sampleComments = {
        '1': [
          {
            id: 'c1',
            content: 'useEffect runs after every render, while useState manages component state. The dependency array controls when useEffect runs.',
            upvotes: 5,
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
          },
          {
            id: 'c2',
            content: 'Great question! I recommend checking out the React docs on hooks - they have excellent examples.',
            upvotes: 3,
            createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
          }
        ],
        '2': [
          {
            id: 'c3',
            content: 'For performance, use .filter() first, then .map(). This avoids unnecessary iterations.',
            upvotes: 7,
            createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
          }
        ]
      };
      return sampleComments;
    }
    
    return parsedComments;
  });

  // Save posts to localStorage whenever posts change
  useEffect(() => {
    localStorage.setItem('studentPosts', JSON.stringify(posts));
  }, [posts]);

  // Save comments to localStorage whenever comments change
  useEffect(() => {
    localStorage.setItem('studentComments', JSON.stringify(comments));
  }, [comments]);

  const addPost = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  const updatePost = (postId, updatedPost) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId ? { ...post, ...updatedPost } : post
      )
    );
  };

  const deletePost = (postId) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
    // Also delete associated comments
    setComments(prevComments => {
      const newComments = { ...prevComments };
      delete newComments[postId];
      return newComments;
    });
  };

  const addComment = (postId, comment) => {
    setComments(prevComments => ({
      ...prevComments,
      [postId]: [...(prevComments[postId] || []), comment]
    }));
  };

  const upvotePost = (postId) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId ? { ...post, upvotes: post.upvotes + 1 } : post
      )
    );
  };

  const upvoteComment = (postId, commentId) => {
    setComments(prevComments => ({
      ...prevComments,
      [postId]: prevComments[postId].map(comment =>
        comment.id === commentId ? { ...comment, upvotes: comment.upvotes + 1 } : comment
      )
    }));
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  posts={posts}
                  comments={comments}
                  onUpvote={upvotePost}
                />
              } 
            />
            <Route 
              path="/create" 
              element={
                <CreatePost 
                  onAddPost={addPost}
                />
              } 
            />
            <Route 
              path="/post/:id" 
              element={
                <PostDetail 
                  posts={posts}
                  comments={comments}
                  onAddComment={addComment}
                  onUpvotePost={upvotePost}
                  onUpvoteComment={upvoteComment}
                  onUpdatePost={updatePost}
                  onDeletePost={deletePost}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
