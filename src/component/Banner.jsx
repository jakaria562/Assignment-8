import Link from "next/link";
import Marquee from "react-fast-marquee";
import { FaBookOpen } from "react-icons/fa";
import FeaturedBooksSection from "./FeaturedBooksSection";
import ChooseUs from "./ChooseUs";
import ReadingBenefits from "./ReadingBenefits";

const Banner =async () => {
    "use cache"
    const res = await fetch("http://localhost:3000/data.json");
const books = await res.json();
  return (
    <main>
      {/* Banner Section */}
      <section className="bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 py-24 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Find Your <br />
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                Next Read
              </span>
            </h1>

            <p className="text-gray-600 mt-5 max-w-lg">
              Explore thousands of books and discover your next favorite story
              with BookNest.
            </p>

            <Link
              href="/all-books"
              className="inline-block mt-7 px-8 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 transition"
            >
              Browse Now
            </Link>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
              alt="Library"
              className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="bg-gray-900 text-white py-4 overflow-hidden ">
        <Marquee pauseOnHover={true} speed={50} gradient={false}>
          <span className=" text-4xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            {" "}
            New Arrivals:{" "}
          </span>
          {books.map((book) => (
            <div
              key={book.id}
              className="mx-4 my-3 flex items-center gap-3 px-6 py-3 justify-between 
          rounded-xl 
          text-white font-semibold text-base
          shadow-lg shadow-red-500/20
          border border-purple-400/30
          "
            >
              <FaBookOpen className="text-xl" />

              <span>{book.title}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* Featured Books Section */}
     <FeaturedBooksSection books={books} />

      {/* Why Choose Us */}
     <ChooseUs/>

      {/* Reading Benefits */}
      <ReadingBenefits/>
    </main>
  );
};

export default Banner;
