
import Link from "next/link";
import { FaBookOpen, FaEnvelope, FaLock } from "react-icons/fa";

const LoginPage = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 px-4 py-12">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">

        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl">
            <FaBookOpen size={32} />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            Welcome Back!
          </h1>
          <p className="text-gray-500 mt-2">
            Login to continue your reading journey.
          </p>
        </div>

        {/* Form Design */}
        <div className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
              <FaEnvelope className="text-gray-400" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
              <FaLock className="text-gray-400" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full py-3 outline-none"
              />
            </div>
          </div>

          <div className="text-right">
            <span className="text-sm text-purple-600 cursor-pointer">
              Forgot Password?
            </span>
          </div>

          <button className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition shadow-md">
            Login
          </button>

        </div>

        {/* Register Link */}
        <p className="text-center text-gray-600 mt-7">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-purple-600 hover:text-pink-500"
          >
            Register Now
          </Link>
        </p>

        <Link
          href="/"
          className="block text-center text-sm text-gray-500 mt-5 hover:text-purple-600"
        >
          ← Back to Home
        </Link>

      </div>
    </section>
  );
};

export default LoginPage;
