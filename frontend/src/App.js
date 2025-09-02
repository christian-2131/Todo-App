import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import EditTodoModal from './components/EditTodoModal';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/todos`);
      setTodos(response.data);
      setError('');
    } catch (error) {
      setError('Failed to fetch todos. Make sure the backend server is running.');
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const createTodo = async (todoData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/todos`, todoData);
      setTodos([...todos, response.data]);
      setError('');
    } catch (error) {
      setError('Failed to create todo');
      console.error('Error creating todo:', error);
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/todos/${id}`, todoData);
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ));
      setEditingTodo(null);
      setError('');
    } catch (error) {
      setError('Failed to update todo');
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/todos/${id}`);
      setTodos(todos.filter(todo => todo.id !== id));
      setError('');
    } catch (error) {
      setError('Failed to delete todo');
      console.error('Error deleting todo:', error);
    }
  };

  const toggleComplete = async (id, completed) => {
    await updateTodo(id, { completed });
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Todo Application</h1>
          <p>Manage your tasks efficiently</p>
        </header>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <main className="main-content">
          <div className="todo-form-section">
            <h2>Add New Todo</h2>
            <TodoForm onSubmit={createTodo} />
          </div>

          <div className="todo-list-section">
            <h2>Your Todos</h2>
            {loading ? (
              <div className="loading">Loading todos...</div>
            ) : (
              <TodoList
                todos={todos}
                onToggleComplete={toggleComplete}
                onEdit={setEditingTodo}
                onDelete={deleteTodo}
              />
            )}
          </div>
        </main>

        {editingTodo && (
          <EditTodoModal
            todo={editingTodo}
            onSave={updateTodo}
            onCancel={() => setEditingTodo(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
