import { GoTrash } from "react-icons/go";
import useTaskStore from "../store/useTaskStore";

const Task = ({todo}) => {
    const { toggleTask, removeTask } = useTaskStore();
    const handleInputChange = () => {
        toggleTask(todo.id);
    }

    const handleDeleteBtn = () => {
        removeTask(todo.id);
    }

  return (
    <div className={`flex justify-between items-center gap-5 w-full px-4 py-2.5  rounded-full ${todo.isDone ? "bg-gray-100 line-through" : "bg-pink-200"}`}>
<div className="flex justify-center items-center gap-2">
          <div className="flex justify-center items-center">
        <input
          id="terms"
          type="checkbox"
          defaultValue
          className="w-3 h-3 border border-gray-300 rounded-sm bg-gray-50"
          checked = {todo.isDone}
          required
          onChange={handleInputChange}
        />
      </div>

      <div className="div">{todo.task}</div>
</div>
      <div className="div" onClick={handleDeleteBtn}>
        <GoTrash />
      </div>
    </div>
  );
};

export default Task;
