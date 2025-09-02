import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggleComplete, onEdit, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos yet. Add your first todo above!</p>
      </div>
    );
  }

  const sortTodosByDueDate = (todoList) => {
    return todoList.sort((a, b) => {
      // Todos without due dates go to the end
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      
      // Sort by due date (earliest first)
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  };

  const categorizeByDueDate = (todoList) => {
    const now = new Date();
    const overdue = [];
    const dueSoon = [];
    const upcoming = [];
    const noDueDate = [];

    todoList.forEach(todo => {
      if (!todo.dueDate) {
        noDueDate.push(todo);
      } else {
        const dueDate = new Date(todo.dueDate);
        const diffHours = (dueDate - now) / (1000 * 60 * 60);
        
        if (diffHours < 0) {
          overdue.push(todo);
        } else if (diffHours < 24) {
          dueSoon.push(todo);
        } else {
          upcoming.push(todo);
        }
      }
    });

    return { overdue, dueSoon, upcoming, noDueDate };
  };

  const completedTodos = sortTodosByDueDate(todos.filter(todo => todo.completed));
  const pendingTodos = todos.filter(todo => !todo.completed);
  const { overdue, dueSoon, upcoming, noDueDate } = categorizeByDueDate(pendingTodos);

  const renderTodoSection = (todos, title, titleClass = '') => {
    if (todos.length === 0) return null;
    
    return (
      <div className="todo-section">
        <h3 className={`section-title ${titleClass}`}>{title} ({todos.length})</h3>
        <div className="todo-items">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="todo-list">
      {renderTodoSection(overdue, '🚨 Overdue', 'overdue-section')}
      {renderTodoSection(dueSoon, '⏰ Due Soon (Next 24 Hours)', 'due-soon-section')}
      {renderTodoSection(upcoming, '📅 Upcoming', 'upcoming-section')}
      {renderTodoSection(noDueDate, '📝 No Due Date', 'no-date-section')}
      {renderTodoSection(completedTodos, '✅ Completed', 'completed-section')}
    </div>
  );
};

export default TodoList;
