import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import TodoApp from './components/TodoApp';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <TodoApp />
      </div>
    </ThemeProvider>
  );
}

export default App;
