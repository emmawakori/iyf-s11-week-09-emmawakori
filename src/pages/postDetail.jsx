import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function PostDetail() {
    const { postId } = useParams();
    const [post, setPost] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(res => {
                if (!res.ok) throw new Error('Not found');
                return res.json();
            })
            .then(data => setPost(data))
            .catch(() => setError(true));
    }, [postId]);

    if (error) return <p className="text-center py-12">Post not found.</p>;
    if (!post) return <p className="text-center py-12">Loading...</p>;

    return (
        <article className="max-w-2xl mx-auto px-4 py-12">
            <Link to="/posts" className="text-blue-500 hover:underline mb-6 inline-block">
                &larr; Back to Posts
            </Link>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
            <p className="text-gray-600 leading-relaxed">{post.body}</p>
        </article>
    );
}

export default PostDetail;