import { useState } from "react";
import Task from "./Task";
import useTaskStore from "../store/useTaskStore";
import ToggleBox from "./ToggleBox";
import useToggleStore from "../store/useToggleStore";
import EmptyTask from "./EmptyTask";
import ShowTotalDone from "./ShowTotalDone";

const TodoList = () => {
  const {tasks, addTask} = useTaskStore();
  const {hide} = useToggleStore();
  const [inputText, setInputText] = useState();
  const handleChangeInput = (e) => {
    setInputText(e.target.value.trim());
  };

  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      task: inputText,
      isDone: false,
      created_at: Date.now().toLocaleString
    };
    if(!inputText){
      alert("Add Task To Save");
      return;
    }
    addTask(newTask);
    hide();
  };

  
  return (
    <div className="flex flex-col justify-center items-center gap-3 p-4 max-w-[1200px] h-auto mx-auto mb-4">
              <ShowTotalDone />

      {!tasks.length ? <EmptyTask /> : (tasks.map((todo) => (
        <Task key={todo.id} todo={todo} />
      )))}
      <ToggleBox inputText={inputText} handleChangeInput={handleChangeInput} handleAddTask={handleAddTask}/>
    </div>
  );
};

export default TodoList;
