import { useState } from "react";
import { BrushCleaning } from "lucide-react";

function AddTask({ onTaskAdd }) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	function cleanFields() {
		setTitle("");
		setDescription("");
	}

	function handleSubmit(e) {
		e.preventDefault();
		if (!title.trim() || !description.trim()) return;
		onTaskAdd(title, description);
		cleanFields();
	}

	return (
		<div className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
			<form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
				<input
					name="title"
					value={title}
					type="text"
					placeholder="Task title"
					className="border border-slate-300 outline-slate-400 p-2 rounded-md w-full"
					onChange={(e) => setTitle(e.target.value)}
				/>
				<textarea
					name="description"
					placeholder="Task description"
					className="border border-slate-300 outline-slate-400 p-2 rounded-md w-full"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
				/>
				<div className="flex justify-center gap-2">
					<button type="button" onClick={cleanFields} className="bg-slate-400 text-white p-2 rounded-md">
						<BrushCleaning />
					</button>
					<button type="submit" className="bg-slate-400 text-white p-2 rounded-md w-[50%]">
						Add Task
					</button>
				</div>
			</form>
		</div>
	);
}

export default AddTask;
