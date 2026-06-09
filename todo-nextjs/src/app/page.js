"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API = process.env.NEXT_PUBLIC_API_URL;

  // Fetch all todos when page loads
  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await fetch(`${API}/api/todos`);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  // Add a new todo
  async function addTodo() {
    if (!newTodo.trim()) return; // don't add empty todos

    try {
      const res = await fetch(`${API}/api/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTodo }),
      });
      const created = await res.json();
      setTodos([...todos, created]);
      setNewTodo(""); // clear the input
    } catch (err) {
      setError("Could not add todo.");
    }
  }

  // Toggle done/undone
  async function toggleTodo(todo) {
    try {
      const res = await fetch(`${API}/api/todos/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: !todo.done }),
      });
      const updated = await res.json();
      setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError("Could not update todo.");
    }
  }

  // Delete a todo
  async function deleteTodo(id) {
    try {
      await fetch(`${API}/api/todos/${id}`, { method: "DELETE" });
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError("Could not delete todo.");
    }
  }

  // Allow pressing Enter to add todo
  function handleKeyDown(e) {
    if (e.key === "Enter") addTodo();
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">

        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Todos</h1>

        {/* Error message */}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Input row */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a new todo..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Add
          </button>
        </div>

        {/* Loading state */}
        {loading && (
          <p className="text-center text-gray-400 text-sm">Loading todos...</p>
        )}

        {/* Empty state */}
        {!loading && todos.length === 0 && (
          <p className="text-center text-gray-400 text-sm">
            No todos yet. Add one above!
          </p>
        )}

        {/* Todo list */}
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3"
            >
              {/* Checkbox + title */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.done == 1}
                  onChange={() => toggleTodo(todo)}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
                <span
                  className={`text-sm ${
                    todo.done == 1
                      ? "line-through text-gray-400"
                      : "text-gray-700"
                  }`}
                >
                  {todo.title}
                </span>
              </div>

              {/* Delete button */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-400 hover:text-red-600 text-xs font-medium transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Footer count */}
        {todos.length > 0 && (
          <p className="text-xs text-gray-400 text-right mt-4">
            {todos.filter((t) => t.done == 1).length} of {todos.length} completed
          </p>
        )}

      </div>
    </main>
  );
}