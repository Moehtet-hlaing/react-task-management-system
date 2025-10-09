import useToggleStore from "../store/useToggleStore";

const ToggleBox = ({inputText, handleChangeInput, handleAddTask}) => {
  const { isVisible } = useToggleStore();

  if (!isVisible) return null;

  return (
    <div className="absolute w-[80%] h-40 bg-white flex justify-center items-center p-4">

      <div>
        <label
          htmlFor="first_name"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Add New Task Todo
        </label>
        <input
          type="text"
          id="first_name"
          value={inputText}
          onChange={handleChangeInput}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 mb-4"
          required
        />
        <button
          type="submit"
          onClick={handleAddTask}
          className="text-white bg-pink-700 hover:bg-pink-800 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-1.5 text-center"
        >
          Save
        </button>
      </div>

    </div>
  );
};

export default ToggleBox;
