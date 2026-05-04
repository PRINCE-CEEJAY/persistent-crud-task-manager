export const TaskItem = ({ task, onDelete, onUpdate, onToggle }) => {
  return (
    <tr>
      <td> {task.task} </td>
      <td> {task.date} </td>
      <td> {task.time} </td>
      <td> {task.completed ? 'Completed' : 'Pending'} </td>
      <td>
        <button onClick={() => onDelete(task.id)}>Delete</button>
        <button onClick={() => onUpdate(task)}>Update</button>
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? 'Undo' : 'Done'}
        </button>
      </td>
    </tr>
  );
};
