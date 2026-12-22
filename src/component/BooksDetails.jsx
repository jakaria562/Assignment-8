import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/component/navbar";

const BooksDetails = () => {
      const { id } = useParams();

  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/data.json")
      .then((res) => res.json())
      .then((data) => {
        const singleBook = data.find(
          (item) => item.id === id
        );

        setBook(singleBook);
      });
  }, [id]);

  if (!book) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">
          Loading Book Details...
        </h2>
      </div>
    );
  }
    return (
        <div>
    <Navbar/>
     <main className="max-w-6xl mx-auto px-5 py-16">

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">

        {/* Book Image */}
        <div>
          <img
            src={book.image_url}
            alt={book.title}
            className="w-full h-[400px] object-cover rounded-xl"
          />
        </div>

        {/* Book Information */}
        <div className="flex flex-col justify-center">

          <span className="w-fit px-4 py-1 rounded-full text-sm font-semibold text-purple-600 bg-purple-100">
            {book.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-5">
            {book.title}
          </h1>

          <p className="text-gray-500 mt-3">
            Author: <span className="font-semibold text-gray-700">{book.author}</span>
          </p>

          <p className="text-gray-600 leading-7 mt-5">
            {book.description}
          </p>

          <div className="mt-6">
            <p className="text-gray-700 font-semibold">
              Available Quantity:
              <span className="text-purple-600 ml-2">
                {book.available_quantity}
              </span>
            </p>
          </div>

          {/* Back Button */}
 <div className="flex gap-4 justify-center">
           <Link
            href="/all-books"
            className="text-center mt-8 px-6 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition"
          >
            Back to All Books
          </Link>
          <Link
            href="/register"
            className="text-center mt-8 px-6 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 hover:opacity-90 transition"
          >
            Borrow This Book
          </Link>
 </div>

        </div>

      </div>

    </main>
   </div>
    );
};

export default BooksDetails;