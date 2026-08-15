import { createContext, useContext, useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

// ---------- Auth context ----------

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [username, setUsername] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session from localStorage on mount (simulates a persisted session)
  useEffect(() => {
    const stored = localStorage.getItem("auth_username");
    if (stored) setUsername(stored);
    setIsLoading(false);
  }, []);

  const login = (name) => {
    localStorage.setItem("auth_username", name);
    setUsername(name);
  };

  const logout = () => {
    localStorage.removeItem("auth_username");
    setUsername(null);
  };

  const value = {
    username,
    isAuthenticated: Boolean(username),
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

// ---------- Protected route ----------

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Avoid a flash-redirect while we're still checking localStorage
  if (isLoading) return null;

  if (!isAuthenticated) {
    // Remember where the user was headed so Login can send them back
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// ---------- Header ----------

function Header() {
  const { username, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
      <span className="font-semibold">My App</span>

      {isAuthenticated ? (
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">
            Signed in as <span className="font-medium">{username}</span>
          </span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition"
          >
            Log out
          </button>
        </div>
      ) : (
        <span className="text-sm text-gray-400">Not signed in</span>
      )}
    </header>
  );
}

// ---------- Login page ----------

function Login() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If redirected here from a protected route, send the user back after login
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();

    if (!trimmed) {
      setError("Enter a username first");
      return;
    }

    login(trimmed);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="max-w-sm mx-auto mt-16 p-6 border border-gray-200 rounded-lg">
      <h1 className="text-xl font-semibold mb-4">Log in</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (error) setError("");
          }}
          placeholder="Username"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Log in
        </button>
      </form>

      <p className="text-xs text-gray-400 mt-3">
        This is a fake login — any non-empty username works.
      </p>
    </div>
  );
}

// ---------- Dashboard (example protected page) ----------

function Dashboard() {
  const { username } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-2">Dashboard</h1>
      <p className="text-gray-600">
        Welcome, {username}. This page is only visible when logged in.
      </p>
    </div>
  );
}

// ---------- App ----------

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          {/* Add more protected routes by wrapping them in <ProtectedRoute> */}
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}