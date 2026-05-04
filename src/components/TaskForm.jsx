export const TaskForm = ({ userInput, setUserInput, onSubmit, editing }) => {
  return (
    <form
      className='container w-full'
      onSubmit={onSubmit}
    >
      <div className='w-md flex flex-col'>
        <input
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className='h-12 focus:ring-2 p-2 font-bold m-2 border-2 rounded-lg shadow-lg'
          type='text'
          placeholder='Enter Title of the Task'
        />
        <button className='btn'>
          {editing != undefined ? 'Update' : 'Add'}
        </button>
      </div>
    </form>
  );
};
