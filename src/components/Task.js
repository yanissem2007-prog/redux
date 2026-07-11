import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editTask, toggleTask, deleteTask } from '../features/tasks/tasksSlice';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.description);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      dispatch(editTask({ id: task.id, description: trimmed }));
    }
    setIsEditing(false);
  };

  return (
    <li className={`task ${task.isDone ? 'task--done' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {isEditing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
      ) : (
        <span className="task__description">{task.description}</span>
      )}

      {isEditing ? (
        <button onClick={handleSave}>Save</button>
      ) : (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      )}
      <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
    </li>
  );
}

export default Task;
