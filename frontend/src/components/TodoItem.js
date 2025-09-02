import React from 'react';

const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  const handleToggleComplete = () => {
    onToggleComplete(todo.id, !todo.completed);
  };

  const handleEdit = () => {
    onEdit(todo);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    
    const dueDate = new Date(dateString);
    const now = new Date();
    const diffMs = dueDate - now;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    const formatted = dueDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    if (diffMs < 0) {
      return { formatted, status: 'overdue', relative: `Overdue by ${Math.abs(diffDays)} day(s)` };
    } else if (diffHours < 24) {
      return { formatted, status: 'due-soon', relative: `Due in ${diffHours} hour(s)` };
    } else if (diffDays < 7) {
      return { formatted, status: 'upcoming', relative: `Due in ${diffDays} day(s)` };
    } else {
      return { formatted, status: 'future', relative: null };
    }
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  const dueDateInfo = formatDueDate(todo.dueDate);

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''} ${dueDateInfo ? `due-${dueDateInfo.status}` : ''}`}>
      <div className="todo-content">
        <div className="todo-header">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggleComplete}
              className="todo-checkbox"
            />
            <span className="checkmark"></span>
          </label>
          <div className="todo-title-section">
            <h4 className="todo-title">{todo.title}</h4>
            {dueDateInfo && (
              <div className={`due-date-badge ${dueDateInfo.status}`}>
                <span className="due-date-icon">📅</span>
                <span className="due-date-text">
                  {dueDateInfo.relative || dueDateInfo.formatted}
                </span>
              </div>
            )}
          </div>
        </div>
        
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        
        {dueDateInfo && (
          <div className="todo-due-date">
            <strong>Due:</strong> {dueDateInfo.formatted}
            {dueDateInfo.relative && (
              <span className={`due-status ${dueDateInfo.status}`}>
                ({dueDateInfo.relative})
              </span>
            )}
          </div>
        )}
        
        <div className="todo-meta">
          <span className="todo-date">
            Created: {formatDate(todo.createdAt)}
          </span>
          {todo.updatedAt !== todo.createdAt && (
            <span className="todo-date">
              Updated: {formatDate(todo.updatedAt)}
            </span>
          )}
        </div>
      </div>
      
      <div className="todo-actions">
        <button
          onClick={handleEdit}
          className="btn btn-secondary btn-sm"
          title="Edit todo"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="btn btn-danger btn-sm"
          title="Delete todo"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
