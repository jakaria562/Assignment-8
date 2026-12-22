
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/component/navbar";

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("http://localhost:3000/data.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar/>
        <main className="max-w-7xl mx-auto px-5 py-12">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
          Explore All Books
        </h1>

        <p className="text-gray-500 mt-3">
          Find your favorite books and start reading.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <input
          type="text"
          placeholder="Search books by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-4 rounded-xl border border-purple-200 outline-none focus:border-pink-500 focus:ring-2 focus:ring-purple-200 shadow-sm"
        />
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">

        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >

            <img
              src={book.image_url}
              alt={book.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-bold text-gray-800">
                {book.title}
              </h2>

              <p className="text-gray-500 mt-2">
                By {book.author}
              </p>

              <Link
                href={`/all-books/${book.id}`}
                className="block text-center mt-5 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition"
              >
                Details
              </Link>

            </div>
          </div>
        ))}

      </div>

      {/* No Books Found */}
      {filteredBooks.length === 0 && (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-gray-700">
            No Books Found!
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching with another book title.
          </p>
        </div>
      )}

    </main>
    </div>
  
  );
};

export default AllBooks;
