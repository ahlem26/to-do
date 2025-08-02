import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask } from '../redux/actions';

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <li
      onClick={() => dispatch(toggleTask(task.id))}
      style={{ textDecoration: task.isDone ? 'line-through' : 'none', cursor: 'pointer' }}
    >
      {task.description}
    </li>
  );
};

export default Task;
