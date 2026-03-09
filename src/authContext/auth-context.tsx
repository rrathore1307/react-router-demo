import { MantineProvider } from "@mantine/core";
import { createContext, useContext, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "react-query";

type User = {
  name: string;
  email: string;
  role: string;
};

type AuthContextType = {
  user: User;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User>(()=>{
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = (userData: User) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser({
        name: "",
        email: "",
        role: ""
    });
  };
  const isAuthenticated =() => {
    const storedUser = localStorage.getItem("user");
    return !!storedUser;
  }
  return (
    <QueryClientProvider client={new QueryClient()}>
      <AuthContext.Provider value={{ user, login, logout, isAuthenticated: isAuthenticated() }}>
        {children}
      </AuthContext.Provider>
    </QueryClientProvider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};