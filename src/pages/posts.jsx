// pages/Posts.jsx
import { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';

function LoadingSpinner({ size = 'medium', text = 'Loading...' }) {
    return (
        <div className={`loading-spinner ${size}`}>
            <div className="spinner"></div>
            <p>{text}</p>
        </div>
    );
}

function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-message">
            <span className="error-icon">⚠️</span>
            <p>{message}</p>
            {onRetry && (
                <button onClick={onRetry}>Try Again</button>
            )}
        </div>
    );
}

function Posts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    if (loading) return <LoadingSpinner text="Loading posts..." />;
    if (error) return <ErrorMessage message={error} onRetry={fetchPosts} />;
    if (posts.length === 0) return <p>No posts found.</p>;

    return (
        <div className="space-y-4">
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}

export default Posts;