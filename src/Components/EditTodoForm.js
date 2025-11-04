import React, { useState } from 'react';

export const EditTodoForm = ({ task, updateTodo, cancelEdit }) => {
  const [value, setValue] = useState(task.task);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedValue = value.trim();
    if (!trimmedValue) return;
    updateTodo(trimmedValue, task.id);
  };

  return (
    <form className="TodoForm" onSubmit={handleSubmit}>
      <label className="TodoForm__label" htmlFor={`edit-${task.id}`}>
        Update task
      </label>
      <div className="TodoForm__controls">
        <input
          id={`edit-${task.id}`}
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="TodoForm__input"
          autoComplete="off"
        />
        <div className="TodoForm__actions">
          <button type="button" className="TodoForm__cancel" onClick={cancelEdit}>
            Cancel
          </button>
          <button type="submit" className="TodoForm__submit">
            Save
          </button>
        </div>
      </div>
    </form>
  );
};
