import React from 'react';

export const Todo = ({ todo, toggleComplete, deleteTodo, toggleEditing }) => {
  const handleToggleEditing = () => {
    toggleEditing();
  };

  return (
    <article
      className={`Todo ${todo.completed ? 'Todo--completed' : ''}`}
      aria-label={`Task: ${todo.task}`}
    >
      <button
        type="button"
        className="Todo__toggle"
        onClick={() => toggleComplete(todo.id)}
        aria-pressed={todo.completed}
      >
        {todo.completed ? '✓' : ''}
      </button>
      <p className="Todo__task">{todo.task}</p>
      <div className="Todo__actions">
        <button
          type="button"
          className="Todo__action"
          onClick={handleToggleEditing}
          aria-label="Edit task"
        >
          Edit
        </button>
        <button
          type="button"
          className="Todo__action Todo__action--danger"
          onClick={() => deleteTodo(todo.id)}
          aria-label="Delete task"
        >
          Delete
        </button>
      </div>
    </article>
  );
};
