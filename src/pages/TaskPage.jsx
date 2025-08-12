import { ChevronLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const taskId = searchParams.get("id");
	const taskTitle = searchParams.get("title");
	const taskDescription = searchParams.get("description");
	return (
		<div className="w-screen h-screen bg-slate-500 p-6">
			<div className="space-y-4">
				<div className="flex justify-center relative mb-6">
					<button onClick={() => navigate(-1)} className="absolute left-0 top-0 text-slate-100">
						<ChevronLeft />
					</button>
					<Title>Tasks Details</Title>
				</div>
				<div className="bg-slate-200 p-4 rounded-md shadow">
					<span className="text-slate-400 text-xs">Task ID: {taskId}</span>
					<h2 className="text-slate-600 text-xl font-bold">{taskTitle}</h2>
					<h2 className="text-slate-600">{taskDescription}</h2>
				</div>
			</div>
		</div>
	);
}

export default TaskPage;
