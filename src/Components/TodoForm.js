import React, { useState } from 'react';

export const TodoForm = ({ addTodo }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedValue = value.trim();
    if (!trimmedValue) return;
    addTodo(trimmedValue);
    setValue('');
  };

  return (
    <form className="TodoForm" onSubmit={handleSubmit}>
      <label className="TodoForm__label" htmlFor="todo-input">
        Add a task
      </label>
      <div className="TodoForm__controls">
        <input
          id="todo-input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Type something meaningful"
          className="TodoForm__input"
          autoComplete="off"
        />
        <button type="submit" className="TodoForm__submit">
          Add
        </button>
      </div>
    </form>
  );
};
