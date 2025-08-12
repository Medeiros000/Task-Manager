import { ChevronRight, Check, TrashIcon } from "lucide-react";

function Tasks({ tasks, onTaskClick, onTaskDelete }) {
	console.log(tasks);
	return (
		<ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
			{tasks.map((task) => (
				<li key={task.id} className="flex gap-2">
					<button
						onClick={() => onTaskClick(task.id)}
						className="bg-slate-400 text-white p-2 rounded-md w-full text-left flex"
					>
						{task.title}
						{task.isCompleted ? <Check /> : ""}
					</button>
					<button className="bg-slate-400 text-white p-2 rounded-md">
						<ChevronRight />
					</button>
					<button onClick={() => onTaskDelete(task.id)} className="bg-slate-400 text-white p-2 rounded-md">
						<TrashIcon />
					</button>
					{/* <p>{task.description}</p> */}
				</li>
			))}
		</ul>
	);
}

export default Tasks;
