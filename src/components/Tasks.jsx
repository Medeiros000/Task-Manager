import { ChevronRight, Check, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onTaskDelete }) {
	const navigate = useNavigate();

	function onDetailsClick(task) {
		const queryParams = new URLSearchParams({
			id: task.id,
			title: task.title,
			description: task.description,
		});
		navigate(`/task?${queryParams.toString()}`);
	}

	return (
		<ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
			{tasks.map((task) => (
				<li key={task.id} className="flex gap-2">
					<Button
						onClick={() => onTaskClick(task.id)}
						class="text-left flex w-full"
					>
						{task.title}
						{task.isCompleted ? <Check /> : ""}
					</Button>
					<Button
						onClick={() => onDetailsClick(task)}
					>
						<ChevronRight />
					</Button>
					<Button
						onClick={() => onTaskDelete(task.id)}
					>
						<TrashIcon />
					</Button>
					{/* <p>{task.description}</p> */}
				</li>
			))}
		</ul>
	);
}

export default Tasks;
