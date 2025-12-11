import { TodoApp } from './TodoApp'

import '@motiadev/ui/globals.css'
import '@motiadev/ui/styles.css'

function App() {
  return (
    <div className="flex justify-center items-center h-screen w-screen p-4 ">
      <div className="w-full max-w-md flex flex-col gap-6">
        <TodoApp />
      </div>
    </div>
  )
}

export default App
