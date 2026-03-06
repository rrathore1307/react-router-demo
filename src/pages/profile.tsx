import { useNavigate } from "react-router-dom";
import { useAuth } from "../authContext/auth-context";
import Header from "../layouts/header";

const Profile = () => {
    const userName = useAuth().user?.name || "Guest";
    const navigate = useNavigate();
    const isAuthenticated = useAuth().isAuthenticated;
    if (!isAuthenticated) {
        return (
            <div>
                <p>You need to log in to view your profile information.</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => navigate("/auth/login")}>Go to Login</button>
            </div>
        )
    }
    return (
        <div>
            <Header />
            <h1>Profile Page {userName}</h1>
            <p>This is the profile page. Here you can view and edit your profile information.</p>
        </div>
    )
}

export default Profile;
