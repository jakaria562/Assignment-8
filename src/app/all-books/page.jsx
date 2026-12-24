
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/component/navbar";

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((error) => console.log(error));
  }, []);

  const categories = ["All", "Story", "Tech", "Science"];

  // Search and Category Filter
  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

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

        {/* Sidebar + Books */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Category Sidebar */}
          <aside className="bg-white p-6 rounded-xl shadow-md h-fit">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Categories
            </h2>

            <div className="flex flex-row flex-wrap md:flex-col gap-3">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-left px-4 py-3 rounded-lg font-semibold transition ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-purple-100 hover:text-purple-600"
                  }`}
                >
                  {category === "All" ? "All Categories" : category}
                </button>
              ))}

            </div>
          </aside>

          {/* Books Section */}
          <section className="md:col-span-3">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                {selectedCategory === "All"
                  ? "All Books"
                  : `${selectedCategory} Books`}
              </h2>

              <p className="text-gray-500 text-sm">
                {filteredBooks.length} Books Found
              </p>
            </div>

            {/* Books Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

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

                    <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {book.category}
                    </span>

                    <h2 className="text-xl font-bold text-gray-800 mt-3">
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
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <h2 className="text-2xl font-bold text-gray-700">
                  No Books Found!
                </h2>

                <p className="text-gray-500 mt-2">
                  Try another category or book title.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                  className="mt-5 px-6 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500"
                >
                  Show All Books
                </button>
              </div>
            )}

          </section>
        </div>
      </main>
    </div>
  );
};

export default AllBooks;
