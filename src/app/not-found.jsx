
import Link from "next/link";
import { FaBookOpen } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5 py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">

      <div className="text-center max-w-lg">

        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
            <FaBookOpen className="text-white text-5xl" />
          </div>
        </div>

        <h1 className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-5">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          Sorry, the page you are looking for doesn't exist
          or has been moved. Let's get you back to reading!
        </p>

        <Link
          href="/"
          className="inline-block mt-8 px-8 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:scale-105 transition duration-300 shadow-md"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
};

export default NotFound;
