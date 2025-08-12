import "./index.css";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { useEffect, useState } from "react";
import { v4 } from "uuid";
import Title from "./components/Title";

function App() {
	const [tasks, setTasks] = useState(
		JSON.parse(localStorage.getItem("tasks")) || [
			{
				id: v4(),
				title: "Study Programming",
				description: "Studying programming to make me a better developer.",
				isCompleted: false,
			},
			{
				id: v4(),
				title: "Study React",
				description: "Studying React to build modern web applications.",
				isCompleted: false,
			},
			{
				id: v4(),
				title: "Study JavaScript",
				description: "Studying JavaScript to become a proficient developer.",
				isCompleted: false,
			},
		]
	);

	useEffect(() => {
		localStorage.setItem("tasks", JSON.stringify(tasks));
		console.log("Tasks state updated:".toUpperCase());
	}, [tasks]);

	// useEffect(() => {
		// const fetchTasks = async () => {
		// 	const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10", {
		// 		method: "GET",
		// 	});
		// 	const data = await response.json();
		// 	setTasks(data);
		// };
		// fetchTasks();
	// }, []);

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
			id: v4(),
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
					<Title>Tasks Manager</Title>
					<AddTask onTaskAdd={onTaskAdd} />
					<Tasks tasks={tasks} onTaskClick={onTaskClick} onTaskDelete={onTaskDelete} />
				</div>
			</div>
		</>
	);
}

export default App;
