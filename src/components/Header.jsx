import useToggleStore from "../store/useToggleStore";

const Header = () => {
  const { toggle } = useToggleStore();

  return (
    <header className="flex gap-3 p-4 max-w-[1200px] mx-auto bg-pink-100 mb-4">
      <div className="flex md:justify-between gap-6 items-center w-full md:w-[70%] mx-auto">
        <h1 className="text-lg font-semibold text-nowrap">Todo List</h1>
      </div>
      <div className="flex justify-center items-center px-4">
        <button className="px-2 py-1 bg-black text-white text-nowrap" onClick={toggle}> Add Task To do+ </button>
      </div>
    </header>
  );
};

export default Header;
