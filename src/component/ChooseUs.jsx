import React from 'react';

const ChooseUs = () => {
    return (
        <div>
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
        </div>
    );
};

export default ChooseUs;