import React, { useState, useRef } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useTodos } from '../hooks/useTodos';
import { useValidation } from '../hooks/useValidation';
import DraggableTodoItem from './DraggableTodoItem';
import ThemeToggle from './ThemeToggle';
import { TodoFormData } from '../types/Todo';

const TodoApp: React.FC = () => {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    clearCompleted,
    reorderTodos,
    activeCount,
    completedCount
  } = useTodos();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const { validateForm, getFieldError, clearError } = useValidation();
  const [formData, setFormData] = useState<TodoFormData>({ text: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm({ text: formData.text })) {
      addTodo(formData.text);
      setFormData({ text: '' });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      inputRef.current?.focus();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ text: value });
    clearError('text');
  };

  const handleFilterChange = (newFilter: 'all' | 'active' | 'completed') => {
    setFilter(newFilter);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    
    if (active.id !== over.id) {
      reorderTodos(active.id, over.id);
    }
  };

  const isFormValid = formData.text.trim().length > 0 && formData.text.length <= 100;

  return (
    <div className="todo-app">
      <header className="todo-header">
        <div className="header-content">
          <div>
            <h1>📝 Todo App</h1>
            <p className="todo-subtitle">Stay organized and productive</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="todo-main">
        <form onSubmit={handleSubmit} className="todo-form">
          <div className="input-group">
            <input
              ref={inputRef}
              type="text"
              value={formData.text}
              onChange={handleInputChange}
              placeholder="What needs to be done?"
              className={`todo-input ${getFieldError('text') ? 'error' : ''}`}
              maxLength={100}
              aria-label="Add new task"
              aria-describedby={getFieldError('text') ? 'text-error' : undefined}
            />
            <button
              type="submit"
              disabled={!isFormValid}
              className="add-btn"
              aria-label="Add task"
            >
              ➕
            </button>
          </div>
          {getFieldError('text') && (
            <div id="text-error" className="error-message" role="alert">
              {getFieldError('text')}
            </div>
          )}
          {showSuccess && (
            <div className="success-message" role="alert">
              ✅ Task added successfully!
            </div>
          )}
        </form>

        {allTodos.length > 0 && (
          <div className="todo-filters">
            <button
              onClick={() => handleFilterChange('all')}
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              aria-label="Show all tasks"
            >
              All ({allTodos.length})
            </button>
            <button
              onClick={() => handleFilterChange('active')}
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              aria-label="Show active tasks"
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => handleFilterChange('completed')}
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              aria-label="Show completed tasks"
            >
              Completed ({completedCount})
            </button>
          </div>
        )}

        <div className="todo-stats">
          <span className="stats-text">
            {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
          </span>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="clear-completed-btn"
              aria-label="Clear all completed tasks"
            >
              Clear completed ({completedCount})
            </button>
          )}
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={todos.map(todo => todo.id)} strategy={verticalListSortingStrategy}>
            <ul className="todo-list" role="list">
              {todos.length === 0 ? (
                <li className="empty-state">
                  {filter === 'all' && allTodos.length === 0 ? (
                    <div className="empty-message">
                      <p>🎯 No tasks yet!</p>
                      <p>Add your first task above to get started.</p>
                    </div>
                  ) : filter === 'active' ? (
                    <div className="empty-message">
                      <p>🎉 All tasks completed!</p>
                      <p>Great job! You're all caught up.</p>
                    </div>
                  ) : (
                    <div className="empty-message">
                      <p>📝 No completed tasks</p>
                      <p>Complete some tasks to see them here.</p>
                    </div>
                  )}
                </li>
              ) : (
                todos.map(todo => (
                  <DraggableTodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onEdit={editTodo}
                    onDelete={deleteTodo}
                  />
                ))
              )}
            </ul>
          </SortableContext>
        </DndContext>
      </main>
    </div>
  );
};

export default TodoApp;