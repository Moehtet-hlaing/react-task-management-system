import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "./pages/ErrorPage";
import Layout from "./components/Layout";
import TodoListPage from "./pages/TodoListPage";

const router = createBrowserRouter ([
    {
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <TodoListPage/>
            }
        ]
    }
]);

export default router;