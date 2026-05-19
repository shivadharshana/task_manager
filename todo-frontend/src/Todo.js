import React, { useEffect, useState } from "react";
import TodoHeader from "./components/TodoHeader";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import TodoFilters from "./components/TodoFilters";
import { FiSearch } from "react-icons/fi";
import { useAuth } from "./context/AuthContext";

function Todo() {
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";
  const { token } = useAuth();

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/todos`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError("Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (todoData) => {
    try {
      const res = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        // Backend now uses 'description' (fixed typo)
        body: JSON.stringify(todoData),
      });

      const newTodo = await res.json();
      setTodos([...todos, newTodo]);
    } catch {
      setError("Failed to add todo");
    }
  };

  const handleUpdate = async (id, updateData) => {
    try {
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updateData),
      });

      const updated = await res.json();
      setTodos(todos.map((t) => (t._id === updated._id ? updated : t)));
    } catch {
      setError("Failed to update todo");
    }
  };

  const handleToggle = async (id, completed) => {
    handleUpdate(id, { completed });
  };

  const handleDelete = async (id) => {
    // Elegant confirmation could be added here, but keep it simple for now as requested
    try {
      await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      setTodos(todos.filter((t) => t._id !== id));
    } catch {
      setError("Failed to delete todo");
    }
  };

  // Filter and Search Logic
  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "Active") return !todo.completed;
      if (filter === "Completed") return todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      // Sort by priority or date if needed
      const priorityOrder = { High: 3, Medium: 2, Low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

  return (
    <div className="container py-8 max-w-4xl mx-auto relative z-10">
      <TodoHeader
        todosCount={todos.filter(t => !t.completed).length}
      />

      <TodoForm onAdd={handleAdd} />

      <div className="glass-panel p-6 shadow-2xl">
        <div className="flex flex-col gap-4 mb-6 border-b border-white/5 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h5 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-0">Your Tasks</h5>
            <TodoFilters filter={filter} setFilter={setFilter} />
          </div>

          <div className="relative w-full">
            <input
              type="text"
              className="input-void pl-12 py-3 text-sm focus:border-violet-500 transition-all"
              placeholder="Search Tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-secondary text-lg"
              style={{ pointerEvents: 'none' }}
            >
              <FiSearch />
            </span>
          </div>
        </div>

        {error && (
          <div className="p-4 mb-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-200 flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="spinner-border text-primary w-8 h-8" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-4 text-secondary animate-pulse">Synchronizing with the Void...</p>
          </div>
        ) : (
          <div className="todo-list space-y-4">
            {filteredTodos.length > 0 ? (
              filteredTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))
            ) : (
              <div className="text-center py-16 opacity-50">
                {/* <div className="text-6xl mb-4">🌌</div> */}
                <p className="text-xl text-secondary font-light">
                  {searchTerm ? "No signals found in this sector." : "No tasks available. Time to create some!"}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Todo;
