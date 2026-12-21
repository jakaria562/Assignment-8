
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Website Info */}
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            BookNest
          </h2>

          <p className="text-gray-400 mt-4 leading-7">
            Welcome to BookNest! Explore your favorite books,
            discover new stories and enjoy your reading journey.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <Link href="/" className="hover:text-pink-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/books" className="hover:text-pink-400 transition">
                All Books
              </Link>
            </li>

            <li>
              <Link href="/profile" className="hover:text-pink-400 transition">
                My Profile
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-5">Contact Us</h3>

          <p className="text-gray-400 mb-3">
            Email: booknest@gmail.com
          </p>

          <p className="text-gray-400 mb-5">
            Phone: +880 1234-567890
          </p>

          <h4 className="font-semibold mb-4">Follow Us</h4>

          <div className="flex gap-5 text-2xl">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-500 transition duration-300"
            >
              <FaFacebook />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-pink-500 transition duration-300"
            >
              <FaInstagram />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-400 transition duration-300"
            >
              <FaLinkedin />
            </a>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-5 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 BookNest. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
