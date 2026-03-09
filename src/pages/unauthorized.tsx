import { Link } from "react-router-dom";

const Unauthorized = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold mb-4">Unauthorized Access</h1>
            <p className="text-lg text-gray-600">You do not have permission to view this page.</p>
            <Link to="/auth/login">Go to Loin</Link>
        </div>
    )
}

export default Unauthorized;