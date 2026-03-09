// import { set } from "zod";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";
import { useForm } from "react-hook-form";
import z, { set } from "zod";
import { zodResolver } from "@hookform/resolvers/zod/src/index.js";
import { userLoginHook } from "../queries/user-auth-query";
import { showNotification } from "../components/notifications";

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

    const onSuccess = (data: any) => {
    

        console.log("Login successful:", data);
        if(data.data.length > 0){
        showNotification("Login Successful", "You have logged in successfully!", "green");
            login({ name: data.data[0].name, email: data.data[0].email, role: data.data[0].role });
            setTimeout(() => {
                navigate("/profile");
            }, 1000);
        }else{
            showNotification("Login Failed", "Invalid email or password. Please try again.", "red");
        }
        // Handle successful login, e.g., navigate to profile page
    };
    const navigate = useNavigate();

    const onError = (error: any) => {
        console.error("Login failed:", error);
        // Handle login error, e.g., show error message to user
    }

    const { register, handleSubmit, formState, getValues } = useForm<LoginFormData>({
        defaultValues: {
            email: "",
            password: "",
        },
        resolver: zodResolver(schema)
    });

    const { isFetching, data, error, refetch } = userLoginHook(getValues().email, getValues().password, onSuccess, onError);


    const { errors } = formState;

    const handleLogin = (data: LoginFormData) => {
        // Simulate login logic
        console.log("Logging in with:", data);
        refetch();
        // alert("Logged in successfully!");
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