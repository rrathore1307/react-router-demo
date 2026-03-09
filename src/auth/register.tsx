import { zodResolver } from "@hookform/resolvers/zod/src/index.js";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { TextInput, Button, PasswordInput, Select } from '@mantine/core';
import { userSignupHook } from "../queries/user-auth-query";
import { useNavigate } from "react-router-dom";
import { showNotification } from "../components/notifications";
import { DatePickerInput } from '@mantine/dates';

type RegisterFormData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: string;
    dob: Date;
};

const schema:any = z.object({
    name: z.string().nonempty("Name is required"),
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6).max(100, { message: "Password must be between 6 and 100 characters" }),
    confirmPassword: z.string().min(6).max(100, { message: "Confirm Password must be between 6 and 100 characters" }),
    role: z.enum(["user", "admin"], { message: "Role must be either 'user' or 'admin'" }),
    dob: z.date()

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

    const { register, handleSubmit, formState, control } = useForm<RegisterFormData>({
        defaultValues: {
            name: "rajesh",
            email: "rajesh@example.com",
            password: "123456",
            confirmPassword: "123456",
            role: "user",
            dob: new Date(),
        },
        resolver: zodResolver(schema),
    });

    


    const handleRegister = async(data: any) => {
        console.log("Registering with:", data);
        await new Promise((resolve) => {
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
                disabled={formState.isSubmitting}
                labelProps={{ required: true }} placeholder="Enter your name" {...register("name")} />
                <p className="error">{formState.errors.name?.message}</p>
                <TextInput label="Email" 
                disabled={formState.isSubmitting}
                labelProps={{ required: true }} placeholder="Enter your email" {...register("email")} />
                <p className="error">{formState.errors.email?.message}</p>
                <PasswordInput label="Password" 
                disabled={formState.isSubmitting}
                labelProps={{ required: true }} placeholder="Enter your password" {...register("password")} />
                <p className="error">{formState.errors.password?.message}</p>
                <PasswordInput label="Confirm Password" 
                disabled={formState.isSubmitting}
                labelProps={{ required: true }} placeholder="Confirm your password" {...register("confirmPassword")} />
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
               <Controller
                name="role"
                control={control}
                render={({ field }) => (
                    <Select
                    label="Role"
                    data={[
                        { value: "user", label: "User" },
                        { value: "admin", label: "Admin" }
                    ]}
                    value={field.value}
                    onChange={field.onChange}
                    error={formState.errors.role?.message}
                    />
                )}
                />
                <p className="error">{formState.errors.role?.message}</p>


                
                <Controller
  name="dob"
  control={control}
  render={({ field }) => (
    <DatePickerInput
      label="Date of birth"
      placeholder="Select date"
      value={field.value}
      onChange={field.onChange}
      error={formState.errors.dob?.message}
    />
  )}
/>
                {/* <Controller
                name="dob"
                control={control}
                render={({ field }) => (
                    <DatePickerInput
                    label="Pick date"
                    placeholder="Pick date"
                    value={field.value}
                    onChange={field.onChange}
                    error={formState.errors.dob?.message}
                    />
                )}
                /> */}

                <p className="error">{formState.errors.dob?.message}</p>

                <Button type="submit" 
                disabled={formState.isSubmitting}
                loading = {isLoading}
                loaderProps={{ type: 'dots' }}
                >Register</Button>
            </form>
            <p>This is the registration page. Please fill out the form to register.</p>
        </div>
    );
};

export default Register;
