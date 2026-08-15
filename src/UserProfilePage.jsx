import { useState, useEffect } from "react";

// ---------- Reusable Tabs (inlined) ----------

function Tabs({ tabs, activeId, onChange }) {
  return (
    <div>
      <div role="tablist" className="flex border-b border-gray-200">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
              <span
                className={`absolute left-0 right-0 -bottom-px h-0.5 bg-blue-600 transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Sub-sections ----------

function ProfileInfo({ user }) {
  return (
    <div className="space-y-2 text-sm">
      <p>
        <span className="text-gray-500">Email:</span> {user.email}
      </p>
      <p>
        <span className="text-gray-500">Phone:</span> {user.phone}
      </p>
      <p>
        <span className="text-gray-500">Website:</span> {user.website}
      </p>
      <p>
        <span className="text-gray-500">Company:</span> {user.company?.name}
      </p>
      <p>
        <span className="text-gray-500">Address:</span> {user.address?.street},{" "}
        {user.address?.city}
      </p>
    </div>
  );
}

function PostsList({ posts, loading, error }) {
  if (loading) return <p className="text-sm text-gray-500">Loading posts...</p>;
  if (error) return <p className="text-sm text-red-600">Couldn't load posts.</p>;
  if (posts.length === 0)
    return <p className="text-sm text-gray-500">No posts found.</p>;

  return (
    <ul className="space-y-4">
      {posts.map((post) => (
        <li key={post.id} className="border-b border-gray-100 pb-3">
          <p className="font-medium text-sm">{post.title}</p>
          <p className="text-sm text-gray-500 mt-1">{post.body}</p>
        </li>
      ))}
    </ul>
  );
}

function TodosList({ todos, loading, error }) {
  if (loading) return <p className="text-sm text-gray-500">Loading todos...</p>;
  if (error) return <p className="text-sm text-red-600">Couldn't load todos.</p>;
  if (todos.length === 0)
    return <p className="text-sm text-gray-500">No todos found.</p>;

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li key={todo.id} className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={todo.completed} readOnly className="rounded" />
          <span className={todo.completed ? "line-through text-gray-400" : ""}>
            {todo.title}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ---------- Main page ----------

export default function UserProfile({ userId = 1 }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [todos, setTodos] = useState([]);

  const [userLoading, setUserLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [todosLoading, setTodosLoading] = useState(true);

  const [userError, setUserError] = useState(null);
  const [postsError, setPostsError] = useState(null);
  const [todosError, setTodosError] = useState(null);

  const [activeTab, setActiveTab] = useState("posts");

  useEffect(() => {
    let cancelled = false;
    const base = "https://jsonplaceholder.typicode.com";

    async function fetchUser() {
      try {
        setUserLoading(true);
        const res = await fetch(`${base}/users/${userId}`);
        if (!res.ok) throw new Error("Failed to load user");
        const data = await res.json();
        if (!cancelled) setUser(data);
      } catch (err) {
        if (!cancelled) setUserError(err.message);
      } finally {
        if (!cancelled) setUserLoading(false);
      }
    }

    async function fetchPosts() {
      try {
        setPostsLoading(true);
        const res = await fetch(`${base}/posts?userId=${userId}`);
        if (!res.ok) throw new Error("Failed to load posts");
        const data = await res.json();
        if (!cancelled) setPosts(data);
      } catch (err) {
        if (!cancelled) setPostsError(err.message);
      } finally {
        if (!cancelled) setPostsLoading(false);
      }
    }

    async function fetchTodos() {
      try {
        setTodosLoading(true);
        const res = await fetch(`${base}/todos?userId=${userId}`);
        if (!res.ok) throw new Error("Failed to load todos");
        const data = await res.json();
        if (!cancelled) setTodos(data);
      } catch (err) {
        if (!cancelled) setTodosError(err.message);
      } finally {
        if (!cancelled) setTodosLoading(false);
      }
    }

    // Reset state for the new userId, then fetch all three in parallel
    setUser(null);
    setPosts([]);
    setTodos([]);
    setUserError(null);
    setPostsError(null);
    setTodosError(null);

    fetchUser();
    fetchPosts();
    fetchTodos();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const tabs = [
    { id: "posts", label: `Posts (${posts.length})` },
    { id: "todos", label: `Todos (${todos.length})` },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Profile header */}
      {userLoading && (
        <p className="text-sm text-gray-500">Loading profile...</p>
      )}

      {userError && (
        <p className="text-sm text-red-600">
          Couldn't load this profile. {userError}
        </p>
      )}

      {user && (
        <div className="mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-lg">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h1 className="text-xl font-semibold">{user.name}</h1>
              <p className="text-sm text-gray-500">@{user.username}</p>
            </div>
          </div>
          <div className="mt-4">
            <ProfileInfo user={user} />
          </div>
        </div>
      )}

      {/* Tabs for posts / todos */}
      {user && (
        <>
          <Tabs tabs={tabs} activeId={activeTab} onChange={setActiveTab} />
          <div className="mt-4">
            {activeTab === "posts" && (
              <PostsList posts={posts} loading={postsLoading} error={postsError} />
            )}
            {activeTab === "todos" && (
              <TodosList todos={todos} loading={todosLoading} error={todosError} />
            )}
          </div>
        </>
      )}
    </div>
  );
}