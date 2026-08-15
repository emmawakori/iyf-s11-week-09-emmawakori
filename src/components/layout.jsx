import { Outlet, Link } from 'react-router-dom';

function Layout() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="bg-white shadow-sm">
                <nav className="max-w-4xl mx-auto px-4 py-4 flex gap-6">
                    <Link to="/" className="text-gray-700 hover:text-blue-500 font-medium">Home</Link>
                    <Link to="/posts" className="text-gray-700 hover:text-blue-500 font-medium">Posts</Link>
                    <Link to="/about" className="text-gray-700 hover:text-blue-500 font-medium">About</Link>
                </nav>
            </header>

            <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
                <Outlet />
            </main>

            <footer className="bg-gray-100 text-center py-4 text-gray-500 text-sm">
                <p>&copy; 2026 CommunityHub</p>
            </footer>
        </div>
    );
}

export default Layout;