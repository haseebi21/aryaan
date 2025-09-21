// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center bg-blue-50 px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-700 mb-4">
          The World of Medicine
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Medicine insaan ki sehat aur zindagi bachane ka sabse important field hai. 
          Ye science aur care ka combination hai jo diseases ko treat aur prevent 
          karne mai help karta hai.
        </p>
      </section>

      {/* Cards Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Modern Medicine
          </h2>
          <p className="text-gray-600 text-sm">
            Antibiotics, vaccines aur advanced drugs ne duniya bhar mai 
            countless zindagiyan bachayi hain.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Traditional Medicine
          </h2>
          <p className="text-gray-600 text-sm">
            Herbal remedies aur natural healing methods abhi bhi kai cultures 
            mai use hote hain aur effective hote hain.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Future of Medicine
          </h2>
          <p className="text-gray-600 text-sm">
            AI, biotechnology aur personalized treatment health care ka 
            future badalne wale hain.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;