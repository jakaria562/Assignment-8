"use client";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { FaBookOpen, FaUser, FaEnvelope, FaLock, FaGoogle, FaUserSecret } from "react-icons/fa";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  });

  const handleRegister = async (data) => {
    console.log(data);
    const { email, name, photo, password } = data;
    const { data: res, error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
      image: photo,
      callbackURL: "/",
    });
    if (res) {
      toast.success("Registration successful!");
    } else if (error) {
      toast.error(error.message);
    }
  };
  console.log(errors, "erroes");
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
            Create Account
          </h1>
        </div>

        {/* Register Form Design */}
        <form onSubmit={handleSubmit(handleRegister)}>
          <div className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
                <FaUser className="text-gray-400" />

                <input
                  type="text"
                  {...register("name", { required: "Enter Your Fill Name" })}
                  placeholder="Enter your full name"
                  className="w-full py-3 outline-none"
                  required
                />
              </div>
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </div>
            {/* Photo url */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
              Photo URl
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
              <FaUserSecret className="text-gray-400" />


                <input
                  type="url"
                  {...register("name", { required: "Enter Your Photo Url" })}
                  placeholder="Enter your photo url"
                  className="w-full py-3 outline-none"
                  required
                />
              </div>
              {errors.photo && (
                <p className="text-red-500">{errors.photo.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 focus-within:border-purple-500">
                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  {...register("email", { required: "Enter Your Email" })}
                  placeholder="Enter your email"
                  className="w-full py-3 outline-none"
                  required
                />
              </div>
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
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
                  {...register("password", { required: "Enter Your Password" })}
                  placeholder="Create a password"
                  className="w-full py-3 outline-none"
                  required
                />
              </div>
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition shadow-md"
            >
              Create Account
            </button>
            <button className="btn w-full border-purple-500 text-purple-500" >
                      <FaGoogle />
                      Login with google
                    </button>
          </div>

          {/* Login Link */}
          <p className="text-center text-gray-600 mt-7">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-purple-600 hover:text-pink-500"
            >
              Login Now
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

export default RegisterPage;
