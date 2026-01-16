import { useState } from 'react'
import Board from './components/Board'
import Input from './components/Input'

function App() {
  const [task, setTask] = useState([])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">
        02 Todo Application
      </h1>

      <Input task={task} setTask={setTask} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {task.map((t, index) => (
          <Board key={index} tasks={t} setTask={setTask} task={task}/>
        ))}
      </div>
    </div>
  )
}

export default App
