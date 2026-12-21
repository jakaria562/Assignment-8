
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { FaBookOpen } from "react-icons/fa";
const books = 
[
  {
    "id": "1",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "category": "Story",
    "description": "A journey of following your dreams and discovering your destiny.",
    "image_url": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
  },
  {
    "id": "2",
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Science",
    "description": "Learn how small habits can create remarkable results.",
    "image_url": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500"
  },
  {
    "id": "3",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "category": "Tech",
    "description": "A handbook of agile software craftsmanship.",
    "image_url": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500"
  },
  {
    "id": "4",
    "title": "The Power of Now",
    "author": "Eckhart Tolle",
    "category": "Story",
    "description": "A guide to spiritual enlightenment and living in the present.",
    "image_url": "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500"
  }
]

const Banner = () => {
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
              Explore thousands of books and discover your next
              favorite story with BookNest.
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
            <span className=" text-4xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent"> New Arrivals: </span>
      {books.map((book) => (

        
        <div
          key={book.id}
          className="mx-4 my-3 flex items-center gap-3 px-6 py-3 justify-between 
          rounded-xl bg-gradient-to-rbg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 
          text-white font-semibold text-base
          shadow-lg shadow-red-500/20
          border border-red-400/30
          hover:scale-105 hover:shadow-red-500/40
          transition-all duration-300 cursor-pointer"
        >
          <FaBookOpen className="text-xl" />

         <span>{book.title}</span>
        </div>
      ))}
    </Marquee>
      </section>


      {/* Featured Books Section */}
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

                <p className="text-gray-500 text-sm mt-1">
                  By {book.author}
                </p>

                <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                  {book.description}
                </p>

                <Link
                  href={`/books/${book.id}`}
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
            href="/books"
            className="inline-block border border-purple-500 text-purple-600 px-7 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition"
          >
            View All Books
          </Link>
        </div>

      </section>


      {/* Extra Section 1: Why Choose Us */}
      <section className="bg-purple-50 py-16 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">
              Why Choose BookNest?
            </h2>

            <p className="text-gray-500 mt-3">
              Make your reading experience simple and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold">Huge Collection</h3>
              <p className="text-gray-500 mt-3">
                Discover books from different categories and genres.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold">Easy Borrowing</h3>
              <p className="text-gray-500 mt-3">
                Find and borrow your favorite books easily.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl text-center shadow-sm">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bold">Reading Community</h3>
              <p className="text-gray-500 mt-3">
                Enjoy reading and explore new ideas every day.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Extra Section 2: Reading Benefits */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 rounded-2xl p-10 md:p-16 text-center text-white">

          <h2 className="text-3xl md:text-4xl font-bold">
            Reading Makes You Better
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-white/90">
            Books help you gain knowledge, improve creativity,
            build new skills and see the world from different perspectives.
          </p>

          <Link
            href="/books"
            className="inline-block mt-7 bg-white text-purple-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Explore Books
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Banner;
