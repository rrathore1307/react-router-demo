import { useMutation, useQuery } from "react-query";
import apiAxios from "../lib/axios.interceptors";

type RegisterFormData = {
    name: string;
    email: string;
    password: string;
    role: string;
};

const login =(email:string, password:string)=>{
    return apiAxios.get(`/users?email=${email}&password=${password}`)
}

const signup =(data:RegisterFormData)=>{
    return apiAxios.post(`/users`, data)
}

export const userLoginHook = (username: string, password: string, onSuccess: (data: any) => void, onError: (error: any) => void) => {
    return useQuery(
        ['login', username, password],
        () => login(username, password),
        {
            onSuccess,
            onError,
            enabled: false,
        }
    )
}

export const userSignupHook = (onSuccess: (data: any) => void, onError: (error: any) => void) => {
    return useMutation(
        signup,
        {
            onSuccess,
            onError,
        }
    )
}

// const userAuthQuery = (email: string, onSuccess: (data: any) => void, onError: (error: any) => void) => {
//     return useQuery(
//         ["userAuth"],
//         async () => {
//             const response = await fetch(`/api/auth/user?email=${email}`);
//             if (!response.ok) {
//                 throw new Error("Failed to fetch user authentication status");
//             }
//             return response.json();
//         },
//         {
//             enabled: !!email, // Only run the query if email is provided
//             onSuccess,
//             onError
//         }
//     );
// }
// export default userLoginHook;