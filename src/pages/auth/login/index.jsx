import { useContext } from "react";
import LoginContext from "../../../context";
import { useNavigate } from "react-router";

function Login() {
  const {  setIsLogged } = useContext(LoginContext);

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-100 flex items-center justify-center">
      <div className="w-full max-w-sm px-10 py-12 bg-white border border-zinc-200 rounded shadow-sm">
        <h1 className="text-zinc-900 text-2xl font-normal mb-2 tracking-wide">
          Welcome back
        </h1>
        <p className="text-zinc-400 text-sm mb-9">Sign in to your account</p>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded text-zinc-900 text-sm outline-none placeholder:text-zinc-300"
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="block text-zinc-500 text-xs uppercase tracking-widest mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded text-zinc-900 text-sm outline-none placeholder:text-zinc-300"
          />
        </div>

        <button
          type="button"
          className="w-full py-3 bg-zinc-900 text-white text-sm tracking-wide rounded cursor-pointer"
          onClick={() => {
            localStorage.setItem("isLogged", "true");
            setIsLogged(true);
            navigate("/admin");
          }}
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

export default Login;
