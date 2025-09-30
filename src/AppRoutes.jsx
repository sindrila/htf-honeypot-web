import {createBrowserRouter} from "react-router";
import RootLayout from "./layouts/RootLayout.jsx";
import App from "./App.jsx";
import SSHLogs from "./pages/SSHLogs.jsx";

const AppRoutes = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <App /> },
            { path: "ssh", element: <SSHLogs /> },
            { path: "about", element: <div className="mx-auto max-w-4xl p-6">About</div> }
        ]
    }
]);

export default AppRoutes;
