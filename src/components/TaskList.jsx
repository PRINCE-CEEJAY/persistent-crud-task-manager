import { useEffect, useState } from 'react';
import { TaskForm } from './TaskForm';
import { TaskItem } from './TaskItem';

export const TaskList = () => {
  // initialize tasks from storage
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });
  const [userInput, setUserInput] = useState('');
  const [editing, setEditing] = useState(null);

  // Saving to Local Storage
  useEffect(() => {
    function storeTasks() {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      } catch (error) {
        console.log('error occured while storing the tasks', error);
      }
    }
    storeTasks();
  }, [tasks]);

  //   CREATE & UPDATE
  function handleTaskCreation(e) {
    e.preventDefault();
    if (!userInput.trim()) return;

    if (editing != undefined) {
      // handle editing
      handleUpdate(editing.id, userInput);
      setUserInput('');
      setEditing(null);
    }
    // handle Fresh Add
    const newTask = {
      id: crypto.randomUUID(),
      task: userInput,
      completed: false,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };
    setTasks((prev) => [...prev, newTask]);
    setUserInput('');
  }

  //   DELETE
  function handleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  //   UPDATE
  function initiateUpdate(task) {
    setEditing(task);
    setUserInput(task.task);
  }

  function handleUpdate(id, text) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, task: text } : task))
    );
  }

  //   TOGGLE
  function handleToggleCompletion(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  return (
    <div className='container'>
      <TaskForm
        userInput={userInput}
        editing={editing}
        onSubmit={handleTaskCreation}
        setUserInput={setUserInput}
      />
      <table className='table-zebra table-pin-rows w-full'>
        <thead>
          <tr className='bg-primary p-2 text-center'>
            <th colSpan={2}>Task</th>
            <th>Date Created</th>
            <th>Time Created</th>
            <th>Status</th>
            <th colSpan={3}>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              setTasks={setTasks}
              onDelete={handleDelete}
              onUpdate={initiateUpdate}
              onToggle={handleToggleCompletion}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
