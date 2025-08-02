import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const TaskList = () => {
  const tasks = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState('all');

  const filteredTasks =
    filter === 'done'
      ? tasks.filter((t) => t.isDone)
      : filter === 'notdone'
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div>
      <button onClick={() => setFilter('all')}>Tout</button>
      <button onClick={() => setFilter('done')}>Terminées</button>
      <button onClick={() => setFilter('notdone')}>Non terminées</button>

      <ul>
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
