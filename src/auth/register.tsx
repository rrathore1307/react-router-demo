import { zodResolver } from "@hookform/resolvers/zod/src/index.js";
import { useForm } from "react-hook-form";
import z, { set } from "zod";
import { TextInput, Button, PasswordInput } from '@mantine/core';
import { userSignupHook } from "../queries/user-auth-query";
import { useNavigate } from "react-router-dom";
import { showNotification } from "../components/notifications";

type RegisterFormData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: string;
};

const schema:any = z.object({
    name: z.string().nonempty("Name is required"),
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6).max(100, { message: "Password must be between 6 and 100 characters" }),
    confirmPassword: z.string().min(6).max(100, { message: "Confirm Password must be between 6 and 100 characters" }),
    role: z.enum(["user", "admin"], { message: "Role must be either 'user' or 'admin'" }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
});

const Register = () => {
    const navigate = useNavigate();
    const onSuccess = (data: any) => {
        console.log("Signup successful:", data);
        if(data.data){
            showNotification("Signup Successful", "You have registered successfully!", "green");
            setTimeout(() => {
                navigate("/auth/login");
            }, 1000);
        }else{
            showNotification("Signup Failed", "An error occurred during signup. Please try again.", "red");
        }
        // Handle successful signup, e.g., navigate to login page
    }

    const onError = (error: any) => {
        console.error("Signup failed:", error);
        // Handle signup error, e.g., show error message to user
    }
    const { mutate, isLoading } = userSignupHook(onSuccess, onError);

    const { register, handleSubmit, formState } = useForm<RegisterFormData>({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            role: "user",
        },
        resolver: zodResolver(schema),
    });

    


    const handleRegister = async(data: any) => {
        console.log("Registering with:", data);
        new Promise((resolve) => {
            setTimeout(() => {
                resolve(data);
            }, 3000);
        });
        mutate(data);
    }
    return (
        <div>
            <h1>Signup</h1>
            <form className="register-form" onSubmit={handleSubmit(handleRegister)}>
                <TextInput label="Name"
                labelProps={{ required: true }} placeholder="Enter your name" {...register("name")} />
                <p className="error">{formState.errors.name?.message}</p>
                <TextInput label="Email" labelProps={{ required: true }} placeholder="Enter your email" {...register("email")} />
                <p className="error">{formState.errors.email?.message}</p>
                <PasswordInput label="Password" labelProps={{ required: true }} placeholder="Enter your password" {...register("password")} />
                <p className="error">{formState.errors.password?.message}</p>
                <PasswordInput label="Confirm Password" labelProps={{ required: true }} placeholder="Confirm your password" {...register("confirmPassword")} />
                <p className="error">{formState.errors.confirmPassword?.message}</p>
                {/* <Select {...register("role")}
      label="Your favorite library"
      placeholder="Pick value"
      data={['React', 'Angular', 'Vue', 'Svelte']}
    />
                <Select label="Role" description="Select your role" {...register("role")}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </Select> */}
                <Button type="submit" loading={isLoading}>Register</Button>
            </form>
            <p>This is the registration page. Please fill out the form to register.</p>
        </div>
    );
};

export default Register;
