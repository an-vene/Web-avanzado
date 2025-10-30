import './App.css'
import ToggleExample from './components/ToggleExample'
import FormExample from './components/FormExample'
import TaskList from './components/TaskList'

function App() {
  return (
    <>
      <h1>Custom Hooks Examples</h1>
      
      <div className="card">
        <h2>1. Toggle Hook Example</h2>
        <ToggleExample />
      </div>

      <div className="card">
        <h2>2. Form Hook Example</h2>
        <FormExample />
      </div>

      <div className="card">
        <h2>3. LocalStorage Hook Example (Task List)</h2>
        <TaskList />
      </div>
    </>
  )
}

export default App
