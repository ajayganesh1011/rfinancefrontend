import React , { useState , useEffect} from 'react';
import { TrendingUp, Lock, ArrowLeft } from 'lucide-react';
import { Link, useLocation , useNavigate} from 'react-router-dom';
import { loginUser, registerUser } from "../api";

function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLogin = location.pathname === "/login";

  const title = isLogin ? "Welcome Back" : "Join Raynott Today";
  const buttonText = isLogin ? "Login" : "Create Account";
  const toggleText = isLogin ? "New to Raynott?" : "Already have an account?";
  const toggleLinkText = isLogin ? "Sign Up" : "Log In";
  const togglePath = isLogin ? "/signup" : "/login";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("raynott_token");
    if (token) navigate("/dashboard");
  }, [navigate]);

  useEffect(() => {
    setFullName(""); setEmail(""); setPassword("");
  }, [isLogin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isLogin) {
        const res = await loginUser({ email, password });
        localStorage.setItem("raynott_token", res.token);
        localStorage.setItem("raynott_user", JSON.stringify(res.user));
        navigate("/dashboard");
      } else {
        const res = await registerUser({ fullName, email, password });
        localStorage.setItem("raynott_token", res.token);
        localStorage.setItem("raynott_user", JSON.stringify(res.user));
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err?.response?.data || err);
      alert(err?.response?.data?.message || "Something went wrong");
    } finally { setSubmitting(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4 py-12">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl">
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <TrendingUp className="text-white" size={24} />
            </div>
            <span className="text-3xl font-bold text-white">Raynott</span>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-white text-center mb-6">{title}</h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLogin && <input value={fullName} onChange={e => setFullName(e.target.value)} type="text" placeholder="Full Name" required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />}
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email Address" required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />

          <button type="submit" disabled={submitting}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition flex items-center justify-center space-x-2"
          >
            <Lock size={20} />
            <span>{submitting ? "Processing..." : buttonText}</span>
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400">
          {toggleText}
          <Link to={togglePath} className="text-purple-400 font-semibold hover:text-white transition ml-1">{toggleLinkText}</Link>
        </p>

        <div className="mt-8 text-center">
          <Link to="/" className="text-gray-400 hover:text-white transition flex items-center justify-center space-x-2">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
