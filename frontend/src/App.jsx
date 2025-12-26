import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import Layout from "./components/Layout";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

axios.defaults.withCredentials = true; // para la cookie de session_id

function TodoPage() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const response = await axios.get("/api/todos");
    setTodos(response.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async (title, description) => {
    await axios.post("/api/todos", { title, description });
    fetchTodos();
  };

  const handleToggle = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    await axios.put(`/api/todos/${id}`, {
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/todos/${id}`);
    fetchTodos();
  };

  return (
    <Layout>
      <TodoInput onAdd={handleAdd} />
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<TodoPage />} />
          {/* Ruta de detalle, por ahora placeholder */}
          {/* <Route path="/todo/:id" element={<TodoDetail />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
