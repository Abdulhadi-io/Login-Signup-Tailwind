import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Login
        </h1>

        <form className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full p-3 rounded-lg outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 duration-300"
          >
            Login
          </button>
        </form>

        <div className="flex justify-between mt-5 text-sm">
          <Link
            to="/forget-password"
            className="text-blue-400 hover:text-blue-300"
          >
            Forgot Password?
          </Link>

          <Link
            to="/signup"
            className="text-blue-400 hover:text-blue-300"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;