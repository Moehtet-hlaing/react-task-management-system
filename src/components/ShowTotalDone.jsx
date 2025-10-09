import useTaskStore from '../store/useTaskStore'

const ShowTotalDone = () => {
  const { tasks } = useTaskStore();

  return (
    <div className="px-5">
      {`Done ( ${tasks.filter((task) => task.isDone === true).length} / ${tasks.length} )`}
    </div>
  );
};

export default ShowTotalDone;
