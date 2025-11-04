import React, { useEffect, useMemo, useState } from 'react';
import { TodoForm } from './TodoForm';
import { Todo } from './Todo';
import { EditTodoForm } from './EditTodoForm';

const STORAGE_KEY = 'todo-list-items';

const getStoredTodos = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const item = window.localStorage.getItem(STORAGE_KEY);
    return item
      ? JSON.parse(item).map((todo) => ({
          ...todo,
          isEditing: false,
        }))
      : [];
  } catch (error) {
    console.warn('Failed to parse stored todos', error);
    return [];
  }
};

export const TodoWrapper = () => {
  const [todos, setTodos] = useState(() => getStoredTodos());

  useEffect(() => {
    const storedTodos = todos.map(({ id, task, completed }) => ({
      id,
      task,
      completed,
    }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedTodos));
  }, [todos]);

  const sortedTodos = useMemo(
    () =>
      [...todos].sort((first, second) => {
        if (first.completed === second.completed) {
          return second.id - first.id;
        }

        return first.completed ? 1 : -1;
      }),
    [todos]
  );

  const addTodo = (todo) => {
    setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: Date.now(),
        task: todo,
        completed: false,
        isEditing: false,
      },
    ]);
  };

  const toggleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const toggleEditing = (id, forceValue) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isEditing:
                typeof forceValue === 'boolean' ? forceValue : !todo.isEditing,
            }
          : todo
      )
    );
  };

  const updateTodo = (task, id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              task,
              isEditing: false,
            }
          : todo
      )
    );
  };

  return (
    <div className="TodoWrapper">
      <h1 className="TodoWrapper__title">Simple Tasks</h1>
      <TodoForm addTodo={addTodo} />
      <ul className="TodoList">
        {sortedTodos.map((todo) => (
          <li key={todo.id} className="TodoList__item">
            {todo.isEditing ? (
              <EditTodoForm
                task={todo}
                updateTodo={updateTodo}
                cancelEdit={() => toggleEditing(todo.id, false)}
              />
            ) : (
              <Todo
                todo={todo}
                toggleComplete={toggleComplete}
                deleteTodo={deleteTodo}
                toggleEditing={() => toggleEditing(todo.id)}
              />
            )}
          </li>
        ))}
        {sortedTodos.length === 0 && (
          <li className="TodoList__empty">Add a task to get started</li>
        )}
      </ul>
    </div>
  );
};
