import React from 'react'

const Input = ({ task, setTask }) => {
    const [inputValue, setInputValue] = React.useState("");

    const handlebutton = (e)=>{
        e.preventDefault();
        // console.log(task);
        
        setTask([...task, inputValue])
        console.log(task); 
        setInputValue("");

        
        
    }
  return (
    <div className='p-4 flex gap-2 flex-row justify-center'>
        <input type="text" placeholder="Add a new task" className="border p-2 rounded w-50" value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
        <button onClick={handlebutton} className='rounded-2xl bg-blue-500 w-30'>add</button>
    </div>

  )
}

export default Input