
"use client";

import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  FaBookOpen,
  FaEnvelope,
  FaGoogle,
  FaLock,
} from "react-icons/fa";

const LoginPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLogin = async (data) => {
    try {
      const { data: res, error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        rememberMe: true,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      if (res) {
        toast.success("Login successful!");

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1000);
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    }
  };
const handleGoogleSignin = async () => {
  const { data, error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: "/",
  });

  if (error) {
    toast.error(error.message);
  }
};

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

        {/* Login Form */}
        <form onSubmit={handleSubmit(handleLogin)}>
          <div className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  {...register("email", {
                    required: "Enter Your Email",
                  })}
                  placeholder="Enter your email"
                  className="w-full py-3 outline-none"
                />
              </div>

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
                <FaLock className="text-gray-400" />

                <input
                  type="password"
                  {...register("password", {
                    required: "Enter Your Password",
                  })}
                  placeholder="Enter your password"
                  className="w-full py-3 outline-none"
                />
              </div>

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition shadow-md disabled:opacity-60"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
             
              <button className="btn w-full border-purple-500 text-purple-500" onClick={handleGoogleSignin}>
          <FaGoogle />
          Login with google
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
        </form>

        {/* Home Link */}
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
