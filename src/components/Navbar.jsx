import images from "../constants/images.js";
import { NavLink } from "react-router";

function Navbar() {
    return (
        <nav className="bg-gradient-to-r from-brown to-brown shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src={images.logo} className="h-12 w-12 rounded-md object-cover shadow-sm" alt="logo"/>
                        <span className="text-whiteish text-2xl font-semibold tracking-tight">Winnie</span>
                    </div>

                    <div className="hidden md:flex md:items-center md:space-x-3">
                        <NavLink to="/" className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-yellow text-brown shadow-inner' : 'text-whiteish hover:bg-yellow/20'}`}>
                            Home
                        </NavLink>
                        <NavLink to="/ssh" className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-yellow text-brown shadow-inner' : 'text-whiteish hover:bg-yellow/20'}`}>
                            SSH Logs
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;