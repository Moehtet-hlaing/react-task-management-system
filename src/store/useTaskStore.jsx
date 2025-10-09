import { create } from "zustand";
import { persist } from "zustand/middleware";

const useTaskStore = create(persist((set) => ({
  tasks: [
    {
      id: 1,
      task: "Finish React tutorial",
      isDone: false,
      created_at: "2025-10-01T09:30:00Z",
    },
    {
      id: 2,
      task: "Build task management app",
      isDone: true,
      created_at: "2025-09-25T14:15:00Z",
    },
    {
      id: 3,
      task: "Review JavaScript concepts",
      isDone: false,
      created_at: "2025-10-03T18:45:00Z",
    },
    {
      id: 4,
      task: "Write README for project",
      isDone: true,
      created_at: "2025-09-28T11:20:00Z",
    },
    {
      id: 5,
      task: "Push code to GitHub",
      isDone: false,
      created_at: "2025-10-06T07:50:00Z",
    },
  ],

   addTask: (newTask) =>
    set((state) => ({
      tasks: [...state.tasks, newTask],
    })),
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((item) =>
        item.id === id ? { ...item, isDone: !item.isDone } : item
      ),
    })),
  removeTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((item) => item.id !== id),
    })),
}),
  {
    name: 'tasks-storage'
  }
));

export default useTaskStore;
