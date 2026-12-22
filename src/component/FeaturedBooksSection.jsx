import Link from 'next/link';
import React from 'react';

const FeaturedBooksSection = ({books}) => {
    return (
        <div>
             <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Featured Books
          </h2>

          <p className="text-gray-500 mt-3">
            Explore our popular books and find your next favorite.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {books.slice(0, 4).map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            >
              <img
                src={book.image_url}
                alt={book.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <span className="text-sm text-purple-600 font-semibold">
                  {book.category}
                </span>

                <h3 className="text-xl font-bold text-gray-800 mt-2">
                  {book.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">By {book.author}</p>

                <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                  {book.description}
                </p>

                <Link
                  href={`/all-books/${book.id}`}
                  className="block text-center mt-5 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/all-books"
            className="inline-block border border-purple-500 text-purple-600 px-7 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition"
          >
            View All Books
          </Link>
        </div>
      </section>
        </div>
    );
};

export default FeaturedBooksSection;