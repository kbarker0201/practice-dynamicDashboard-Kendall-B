const tasks = [
    {name: "Dishes", completed: false}, 
    {name: "Laundry", completed: true},
    {name: "Sweeping", completed: true}
]

function TaskList() {

    return (
    <div>
      <h1 style={{fontSize: '20px'}}>My Tasks:</h1>
      <ul>
        {tasks.map(task => (
          <li 
            key={task.name} 
            className={task.completed ? 'completed-task' : 'pending-task'}
          >
            {task.name}
            {task.completed && <span className="status-indicator"></span>}
          </li>
        ))}
      </ul>
    </div>
    );
}

export default TaskList;