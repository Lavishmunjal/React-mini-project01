import React from 'react'

const Board = ({ tasks, setTask, task }) => {

    const handleDelete = () => {
        // Logic to delete the task can be implemented here
        const removeTsks = task.indexOf(tasks)
        task.splice(removeTsks, 1);
        setTask(ct=>ct.filter(t=>t!==tasks));
    }
  return (
    <>
        <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 
                    w-full min-h-[80px] flex items-center justify-center
                    text-gray-800 font-medium">
      {tasks}
      <button className='p-2 bg-red-500 rounded-lg m-3 text-white ' onClick={handleDelete}>Delete</button>
    </div>
    
    </>
    
  )
}

export default Board
