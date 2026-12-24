
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { FaUserEdit, FaArrowLeft } from "react-icons/fa";
import Navbar from "@/component/navbar";

const UpdateProfile = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load current user information
  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session]);

  // Update user information using BetterAuth
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name.trim() || !image.trim()) {
      toast.error("Please fill in all fields!");
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim(),
      });

      if (error) {
        toast.error(error.message || "Update failed!");
        return;
      }

      toast.success("Profile updated successfully!");

      setTimeout(() => {
        router.push("/my-profile");
        router.refresh();
      }, 1000);

    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // Loading
  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-purple-600 font-semibold text-xl">
          Loading...
        </p>
      </div>
    );
  }

  // Not logged in
  if (!session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-700 font-semibold">
          Please login first.
        </p>
      </div>
    );
  }

  return (
    <div>
         <Navbar/>
        <main className="min-h-screen bg-gray-50 px-5 py-16">
       

      <div className="max-w-xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">

          {/* Header */}
          <div className="text-center mb-8">

            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
              <FaUserEdit className="text-3xl text-purple-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-800">
              Update Information
            </h1>

            <p className="text-gray-500 mt-2">
              Update your profile information
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleUpdate} className="space-y-6">

            {/* Name Input */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Your Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>

            {/* Image Input */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Profile Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Enter your image URL"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>

            {/* Image Preview */}
            {image && (
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-3">
                  Profile Preview
                </p>

                <img
                  src={image}
                  alt="Profile Preview"
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-purple-200 shadow-md"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            {/* Update Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Information"}
            </button>

            {/* Back Button */}
            <Link
              href="/my-profile"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition"
            >
              <FaArrowLeft />
              Back to My Profile
            </Link>

          </form>

        </div>

      </div>

    </main>
    </div>
      
  );
};

export default UpdateProfile;
