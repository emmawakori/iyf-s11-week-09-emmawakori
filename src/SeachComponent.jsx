import { useState, useEffect } from "react";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debounce: wait 400ms after the user stops typing before updating debouncedQuery
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // Fetch all users once on mount
  useEffect(() => {
    let cancelled = false;

    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        if (!cancelled) {
          setUsers(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchUsers();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = users.filter((user) => {
    const q = debouncedQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(q) ||
      user.username.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q)
    );
  });

  // Show a "searching" indicator while the debounce timer is pending
  const isDebouncing = query !== debouncedQuery;

  return (
    <div className="max-w-md mx-auto p-6">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, username, or email..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {loading && (
        <p className="text-sm text-gray-500">Loading users...</p>
      )}

      {error && (
        <p className="text-sm text-red-600">Error: {error}</p>
      )}

      {!loading && !error && (
        <>
          {isDebouncing && (
            <p className="text-xs text-gray-400 mb-2">Searching...</p>
          )}

          <ul className="divide-y divide-gray-200">
            {filteredUsers.map((user) => (
              <li key={user.id} className="py-3">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-500">
                  @{user.username} · {user.email}
                </p>
              </li>
            ))}
          </ul>

          {filteredUsers.length === 0 && (
            <p className="text-sm text-gray-500 mt-2">
              No users match "{debouncedQuery}".
            </p>
          )}
        </>
      )}
    </div>
  );
}