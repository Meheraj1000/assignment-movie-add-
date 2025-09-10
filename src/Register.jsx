import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "./AuthProvider";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const { handleRegister, checkUsername } = useAuth(); // add checkUsername for real-time check
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameAvailable, setUsernameAvailable] = useState(true);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profilePic, setProfilePic] = useState(null);

  // Check username availability
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (username) {
        const available = await checkUsername(username);
        setUsernameAvailable(available);
      }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [username, checkUsername]);

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePic(file);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return Swal.fire("Error", "Passwords do not match!", "error");
    }
    if (!usernameAvailable) {
      return Swal.fire("Error", "Username already taken!", "error");
    }

    const userData = { fullName, username, phone };
    if (profilePic) userData.profilePic = profilePic;

    try {
      await handleRegister(email, password, role, userData);
      Swal.fire("Success", "Registration successful!", "success");
      navigate("/login");
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="flex flex-col md:flex-row items-center max-w-6xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Left Side - Welcome */}
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-10">
          <h2 className="text-4xl font-bold mb-4">Welcome 👋</h2>
          <p className="text-lg opacity-90 text-center">
            Join now and personalize your movie experience with your profile.
          </p>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 w-full p-10">
          <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>
          <form onSubmit={onSubmit} className="space-y-4">
            
            {/* Full Name */}
            <input
              type="text"
              placeholder="Full Name"
              className="input input-bordered w-full rounded-xl"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            {/* Username with availability */}
            <div className="relative">
              <input
                type="text"
                placeholder="Username"
                className={`input input-bordered w-full rounded-xl ${!usernameAvailable && "border-red-500"}`}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              {username && (
                <span className={`absolute right-3 top-3 text-sm ${usernameAvailable ? "text-green-500" : "text-red-500"}`}>
                  {usernameAvailable ? "✔ Available" : "✖ Taken"}
                </span>
              )}
            </div>

            {/* Phone */}
            <input
              type="tel"
              placeholder="Phone Number (optional)"
              className="input input-bordered w-full rounded-xl"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {/* Profile Picture */}
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePicChange}
              className="file-input file-input-bordered w-full rounded-xl"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              className="input input-bordered w-full rounded-xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="input input-bordered w-full rounded-xl pr-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="input input-bordered w-full rounded-xl pr-12"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button type="button" className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
              </button>
            </div>

            {/* Role */}
            <select
              className="select select-bordered w-full rounded-xl"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">🎬 User</option>
              <option value="admin">⚙️ Admin</option>
            </select>

            {/* Register Button */}
            <button type="submit" className="btn btn-primary w-full rounded-xl">
              Register
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-600 mt-3">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
