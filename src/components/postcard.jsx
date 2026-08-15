// components/PostCard.jsx
import { Link } from 'react-router-dom';

function PostCard({ post }) {
    return (
        <div className="post-card">
            <h2>{post.title}</h2>
            <p>{post.body?.slice(0, 100)}...</p>
            <Link to={`/posts/${post.id}`}>Read more &rarr;</Link>
        </div>
    );
}

export default PostCard;