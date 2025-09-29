import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  function onBackClick() {
    navigate(-1);
  }

  return (
    <div className="w-screen h-screen bg-slate-950 flex justify-center p-24">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative mb-6">
          <button
            onClick={() => onBackClick()}
            className="text-pink-500 absolute left-0 top-0 bottom-0"
          >
            <ChevronLeftIcon />
          </button>

          <Title>Detalhes da tarefa</Title>
        </div>

        <div className="space-y-4 p-6 border-2 border-pink-600 rounded-md shadow">
          <div className="bg-pink-500 text-white p-2 rounded-md flex flex-col gap-5">
            <h2 className="text-xl text-white font-bold">{title}</h2>
            <p className="text-white">
              <span className="font-bold">Descrição: </span>
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default TaskPage;
