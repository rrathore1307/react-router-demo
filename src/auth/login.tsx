// import { set } from "zod";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod/src/index.js";

type LoginFormData = {
    email: string;
    password: string;
};

const schema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6).max(100, { message: "Password must be between 6 and 100 characters" }),
});

const Login =() => {
    const { login } = useAuth();
    const { register, handleSubmit, formState } = useForm<LoginFormData>({
        defaultValues: {
            email: "",
            password: "",
        },
        resolver: zodResolver(schema)
    });

    const { errors } = formState;

    const navigate = useNavigate();
    const handleLogin = (data: LoginFormData) => {
        // Simulate login logic
        console.log("Logging in with:", data);
        // alert("Logged in successfully!");
        login({ name: "Rajesh rathore", email: data.email, role: "user" });
        // setTimeout(() => {
        //     navigate("/profile");
        //     // alert("Logged in successfully!");
        // }, 500);
    }
    return (
        <div>
            <h1>Login Page</h1>
            <form onSubmit={handleSubmit(handleLogin)}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" {...register("email")} />
                    <p className="error">{errors.email?.message}</p>
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" {...register("password")} />
                    <p className="error">{errors.password?.message}</p>
                </div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit" disabled={!formState.isValid}>Login</button>

            </form>
            <p>This is the login page. Please enter your credentials to log in.</p>
        </div>
    )
}

export default Login;