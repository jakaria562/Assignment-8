
"use client";

import { useState } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
const { data: session } = authClient.useSession()
const user = session?.user
  // Demo login condition
  

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md px-5 md:px-10">

      <div className="max-w-7xl mx-auto flex items-center justify-between h-20">

        {/* Logo */}
        <div>
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent"
          >
            BookNest
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          <Link
            href="/"
            className="font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-500 hover:to-orange-500 hover:bg-clip-text hover:text-transparent transition-all duration-300"
          >
            Home
          </Link>

          <Link
            href="/all-books"
            className="font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-500 hover:to-orange-500 hover:bg-clip-text hover:text-transparent transition-all duration-300"
          >
            All Books
          </Link>

          <Link
            href="/my-profile"
            className="font-semibold hover:bg-gradient-to-r hover:from-purple-600 hover:via-pink-500 hover:to-orange-500 hover:bg-clip-text hover:text-transparent transition-all duration-300"
          >
            My Profile
          </Link>

        </div>

        {/* Desktop Login / Logout */}
        <div className="hidden md:flex items-center gap-4">

          {user? (
            <>
              <div className="flex flex-col m-2">
                <span className="font-semibold text-center text-purple-600">
                {user.name}
              </span>

            
              <button className=" px-8 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 transition"  onClick={async()=> await authClient.signOut()}>
                Logout
              </button>
              </div>
             
            </>
          ) : (
            <Link
              href="/login"
              className="px-6 py-2 rounded-lg font-bold bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 border border-purple-300 transition"
            >
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                Login
              </span>
            </Link>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-purple-600"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="md:hidden pb-5 flex flex-col gap-4 border-t pt-5">

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-semibold hover:text-pink-500"
          >
            Home
          </Link>

          <Link
            href="/books"
            onClick={() => setMenuOpen(false)}
            className="font-semibold hover:text-pink-500"
          >
            All Books
          </Link>

          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className="font-semibold hover:text-pink-500"
          >
            My Profile
          </Link>

          {user? (
            <>
             <div className="flex flex-col m-2">
               <span className="font-semibold text-center text-purple-600">
                {user.name}
              </span>

           
              <button className=" px-8 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 transition" onClick={async()=>await authClient.signOut()}>
                Logout
              </button>
             </div>
           
            </>
          ) : (
            <Link
              href="/login"
              className="w-fit px-6 py-2 rounded-lg font-bold bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-300"
            >
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Login
              </span>
            </Link>
          )}

        </div>
      )}

    </nav>
  );
};

export default Navbar;
