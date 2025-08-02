import React from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import './App.css';

const App = () => (
  <div className="container">
    <h1>📝 Ma Liste des Tâches</h1>
    <AddTask />
    <TaskList />
  </div>
);

export default App;
