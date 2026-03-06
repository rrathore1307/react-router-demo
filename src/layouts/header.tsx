import { NavLink } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";

const Header = () => {
    const { isAuthenticated, logout } = useAuth();
    
    return (
        <header className="bg-blue-600 text-white p-4">
            <h1 className="text-2xl font-bold">My React App</h1>
            <nav className="mt-2">
                <ul className="flex space-x-4">
                    <li> <NavLink to="/" className={({ isActive }) => isActive ? "underline" : "hover:underline"}>Home</NavLink></li>
                    {isAuthenticated ? (
                        <>
                        <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? "underline" : "hover:underline"}>Dashboard</NavLink></li>
                        <li><NavLink to="/profile" className={({ isActive }) => isActive ? "underline" : "hover:underline"}>Profile</NavLink></li>
                        <li><button  onClick={logout} >Logout</button></li>
                        </>
                    ) : (
                        <li><NavLink to="/auth/login" className={({ isActive }) => isActive ? "underline" : "hover:underline"}>Login</NavLink></li>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default Header;