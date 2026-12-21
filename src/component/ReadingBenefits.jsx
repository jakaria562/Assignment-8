import Link from 'next/link';
import React from 'react';

const ReadingBenefits = () => {
    return (
        <div>
             <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 rounded-2xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">
            Reading Makes You Better
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-white/90">
            Books help you gain knowledge, improve creativity, build new skills
            and see the world from different perspectives.
          </p>

          <Link
            href="/all-books"
            className="inline-block mt-7 bg-white text-purple-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Explore Books
          </Link>
        </div>
      </section>
        </div>
    );
};

export default ReadingBenefits;