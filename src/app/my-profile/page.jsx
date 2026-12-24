
"use client";

import Navbar from "@/component/navbar";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { FaUser, FaEnvelope, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const MyProfile = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-purple-600">
          Loading Profile...
        </h2>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">
          Please Login to View Your Profile
        </h2>
      </div>
    );
  }

  const user = session.user;

  return (
   <div>
    <Navbar/>
     <main className="min-h-screen bg-gray-50 px-5 py-16">
      <div className="max-w-3xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 p-8 text-center">
            <h1 className="text-3xl font-bold text-white">
              My Profile
            </h1>
            <p className="text-white/90 mt-2">
              Welcome to your BookNest account
            </p>
          </div>

          {/* Profile Image */}
          <div className="flex flex-col items-center -mt-2 pt-8">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || "User"}
                className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-purple-100 flex items-center justify-center border-4 border-white shadow-md">
                <FaUser className="text-4xl text-purple-600" />
              </div>
            )}

            <h2 className="text-2xl font-bold text-gray-800 mt-4">
              {user.name || "No Name"}
            </h2>

            <p className="text-gray-500">
              BookNest Member
            </p>
          </div>

          {/* User Information */}
          <div className="p-8 space-y-5">

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <FaUser className="text-purple-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-800">
                  {user.name || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <FaEnvelope className="text-purple-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-semibold text-gray-800">
                  {user.email || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              {user.emailVerified ? (
                <FaCheckCircle className="text-green-500 text-xl" />
              ) : (
                <FaTimesCircle className="text-red-500 text-xl" />
              )}

              <div>
                <p className="text-sm text-gray-500">
                  Email Verification
                </p>
                <p className="font-semibold text-gray-800">
                  {user.emailVerified ? "Verified" : "Not Verified"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <FaUser className="text-purple-600 text-xl" />
              <div>
                <p className="text-sm text-gray-500">User ID</p>
                <p className="font-semibold text-gray-800 break-all">
                  {user.id}
                </p>
              </div>
            </div>
           <Link
  href="/my-profile/update"
  className="inline-block mt-6 px-6 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition"
>
  Update Information
</Link>
          </div>
        </div>
      </div>
    </main>
   </div>
  );
};

export default MyProfile;
