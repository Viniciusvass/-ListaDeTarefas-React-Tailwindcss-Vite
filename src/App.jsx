import { useState, useEffect } from "react";
import AddTask from "./components/AddTask"
import Tasks from "./components/Tasks"
import Title from "./components/Title";

export default function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

//  useEffect(() => {
//  async function fetchTasks() {
//    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
//    const data = await response.json();
//    setTasks(data);
//  }
//  fetchTasks();
//}, [])

  function onTaskClick(taskId){
    const newTask = tasks.map(task => {
      if(task.id === taskId){
        return {...task, isCompleted: !task.isCompleted};
      }
      return task;
    });
    setTasks(newTask);
  }

  function onDeleteTaskClick(taskId){
    const newTask = tasks.filter(task => task.id !== taskId)
    setTasks(newTask);
  }

  function onAddTaskSubmit(title, description){
    const newTask = {
      id: tasks.length + 1,
      title: title,
      description: description,
      isCompleted: false
    };
    setTasks([...tasks, newTask])
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>
          Gerenciador de Tarefas
        </Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit}/>
        {tasks.length === 0? (
          <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
            <p className="text-center text-slate-500">
              Não há tarefas salvas.
            </p>
          </div>
        ) : (
          <Tasks 
            tasks={tasks} 
            onTaskClick={onTaskClick} 
            onDeleteTaskClick={onDeleteTaskClick}
          />
        )}
      </div>  
    </div>
  );
}