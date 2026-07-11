import { useDispatch, useSelector } from 'react-redux';
import { selectFilter, selectVisibleTasks, setFilter } from '../features/tasks/tasksSlice';
import Task from './Task';

function ListTask() {
  const tasks = useSelector(selectVisibleTasks);
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <div className="list-task">
      <div className="filters">
        {['all', 'not-done', 'done'].map((value) => (
          <button
            key={value}
            className={filter === value ? 'filters__btn active' : 'filters__btn'}
            onClick={() => dispatch(setFilter(value))}
          >
            {value === 'all' ? 'All' : value === 'done' ? 'Done' : 'Not Done'}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks to show.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListTask;
