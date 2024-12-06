import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";

const Login = () => {
    const { handelLogin, handelGoogleLogin } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await handelLogin(email, password);
            Swal.fire("Success", "Login successful!", "success");
            navigate("/"); 
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await handelGoogleLogin();
            Swal.fire("Success", "Google login successful!", "success");
            navigate("/");
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        }
    };

    
    return (
        <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col">
            <h1 className="text-5xl font-bold">Login Now!</h1>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <form onSubmit={handleSubmit} className="card-body">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="input input-bordered"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="input input-bordered"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-control mt-2">
                        <button type="submit" className="btn btn-primary">
                            Login
                        </button>
                    </div>
                    <div className="mt-4 text-center">
                        <a href="/forgot-password" className="link link-primary">
                            Forgot Password?
                        </a>
                    </div>
                    <div className="mt-4 text-center">
                        <p>
                            Don't have an account?{" "}
                           <NavLink to='/regist'> <a  className="link link-primary">
                                Register here
                            </a></NavLink>
                        </p>
                    </div>
                </form>
                <div className="card-body">
                    <button onClick={handleGoogleLogin} className="btn btn-secondary">
                    <i className="fa-brands fa-google"></i>
                        Login with Google
                    </button>
                </div>
            </div>
        </div>
    </div>
        
    );
};

export default Login;