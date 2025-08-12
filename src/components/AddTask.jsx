import { useState } from "react";
import { BrushCleaning } from "lucide-react";
import Input from "./Input";

function AddTask({ onTaskAdd }) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	function cleanFields() {
		setTitle("");
		setDescription("");
	}

	function handleTaskAdd() {
		if (!title.trim() || !description.trim()) return alert("Please fill in both fields.");
		onTaskAdd(title, description);
		cleanFields();
	}

	return (
		<div className="p-6 bg-slate-200 rounded-md shadow flex flex-col space-y-4">
			<Input
				name="title"
				value={title}
				type="text"
				placeholder="Task title"
				onChange={(e) => setTitle(e.target.value)}
			/>
			<Input
				name="description"
				placeholder="Task description"
				value={description}
				onChange={(e) => setDescription(e.target.value)}
			/>
			<div className="flex justify-center gap-2">
				<button
					type="button"
					onClick={cleanFields}
					className="bg-slate-400 text-white p-2 rounded-md hover:bg-slate-500 active:bg-slate-600"
				>
					<BrushCleaning />
				</button>
				<button
					type="button"
					onClick={handleTaskAdd}
					className="bg-slate-400 text-white p-2 rounded-md w-[50%] hover:bg-slate-500 active:bg-slate-600"
				>
					Add Task
				</button>
			</div>
		</div>
	);
}

export default AddTask;
