import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="text-center py-20">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
            <p className="text-gray-600 mb-6">Page not found.</p>
            <Link to="/" className="text-blue-500 hover:underline">Go home</Link>
        </div>
    );
}

export default NotFound;