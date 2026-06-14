import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Sign Up
        </h1>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 rounded-lg outline-none"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-white mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;