// import { set } from "zod";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";

const Login =() => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const handleLogin = () => {
        // Simulate login logic
        // alert("Logged in successfully!");
        login({ name: "Rajesh rathore", email: "rajesh.rathore@example.com" });
        setTimeout(() => {
            navigate("/profile");
            // alert("Logged in successfully!");
        }, 500);
    }
    return (
        <div>
            <h1>Login Page</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleLogin}>Login</button>
            <p>This is the login page. Please enter your credentials to log in.</p>
        </div>
    )
}

export default Login;