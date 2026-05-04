export const TaskItem = ({ task, onDelete, onUpdate, onToggle }) => {
  return (
    <tr
      className={`text-center font-bold ${
        task.completed ? 'line-through opacity-50 bg-gray-500' : ''
      }`}
    >
      <td colSpan={2}> {task.task} </td>
      <td> {task.date} </td>
      <td> {task.time} </td>
      <td> {task.completed ? 'Completed' : 'Pending'} </td>
      <td colSpan={3}>
        <button
          className='btn btn-secondary'
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
        <button
          className='btn btn-primary'
          onClick={() => onUpdate(task)}
        >
          Update
        </button>
        <button
          className='btn btn-accent'
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? 'Undo' : 'Done'}
        </button>
      </td>
    </tr>
  );
};
