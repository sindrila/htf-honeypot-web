import Navbar from "../components/Navbar.jsx";
import { Outlet } from "react-router";

export function RootLayout() {
    return (
        <div className="min-h-screen min-w-full bg-whiteish">
            <Navbar />
            <main className="py-8">
                <Outlet />
            </main>
        </div>
    );
}

export default RootLayout;
