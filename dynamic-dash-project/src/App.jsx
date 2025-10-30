import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DynamicDashboard from './components/DynamicDashboard.jsx'
import Greeting from './components/Greeting.jsx'
import TaskList from './components/TaskList.jsx'

function App() {

  return (
    <>
      <div>
        <Greeting />
        <DynamicDashboard/>
        <TaskList/>
      </div>
    </>
  )
}

export default App
