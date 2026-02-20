import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { filterTasks } from '../redux/actions';

const ListTask = () => {
  const tasks = useSelector(state => state.tasks);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not') return !task.isDone;
    return true; // 'all' filter
  });

  return (
    <div className="list-task">
      <h2>Task List</h2>
      
      <div className="filter-buttons">
        <button 
          onClick={() => dispatch(filterTasks('all'))}
          className={filter === 'all' ? 'active' : ''}
        >
          All
        </button>
        <button 
          onClick={() => dispatch(filterTasks('done'))}
          className={filter === 'done' ? 'active' : ''}
        >
          Done
        </button>
        <button 
          onClick={() => dispatch(filterTasks('not'))}
          className={filter === 'not' ? 'active' : ''}
        >
          Not Done
        </button>
      </div>

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <p className="no-tasks">No tasks found!</p>
        ) : (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListTask;