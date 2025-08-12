import "./index.css";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { useState } from "react";

function App() {
	const [tasks, setTasks] = useState([
		{
			id: 1,
			title: "Study Programming",
			description: "Study to become a Full-Stack Programmer",
			isCompleted: false,
		},
		{
			id: 2,
			title: "Study React",
			description: "Study to improve React skills",
			isCompleted: false,
		},
		{
			id: 3,
			title: "Study React Native",
			description: "Study to become a React Native Developer",
			isCompleted: false,
		},
	]);

	function onTaskClick(taskId) {
		console.log("Task clicked:", taskId);
		const newTasks = tasks.map((task) => {
			if (task.id === taskId) {
				return { ...task, isCompleted: !task.isCompleted };
			}
			return task;
		});
		setTasks(newTasks);
	}

	function onTaskDelete(taskId) {
		console.log("Task deleted:", taskId);
		const newTasks = tasks.filter((task) => task.id !== taskId);
		setTasks(newTasks);
	}

  function onTaskAdd(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title,
      description,
      isCompleted: false,
    }; 
    console.log("Task added:", newTask);
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

	return (
		<>
			<div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
				<div className="w-[500px] space-y-4">
					<h1 className="text-slate-100 font-bold text-3xl text-center">Tasks Manager</h1>
					<AddTask onTaskAdd={onTaskAdd} />
					<Tasks tasks={tasks} onTaskClick={onTaskClick} onTaskDelete={onTaskDelete} />
				</div>
			</div>
		</>
	);
}

export default App;
