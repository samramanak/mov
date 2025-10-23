"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function CineVerse() {
  const movies = [
    { id: 1, title: "Inception", year: 2010, poster: "/i.jpg", rating: 8.8 },
    { id: 2, title: "Interstellar", year: 2014, poster: "/in.jpg", rating: 8.6 },
    { id: 3, title: "Avatar", year: 2009, poster: "/a.jpg", rating: 7.8 },
    { id: 4, title: "The Dark Knight", year: 2008, poster: "/d.jpg", rating: 9.0 },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-900 to-black text-white font-sans relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_70%)]"></div>

      {/* Header */}
      <header className="text-center py-12 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold tracking-wide"
        >
          Cine<span className="text-purple-400">Verse</span>
        </motion.h1>
        <p className="text-gray-300 mt-3">Explore. Watch. Feel the Magic 🎥</p>
      </header>

      {/* Search Bar */}
      <div className="flex justify-center mt-6 relative z-10">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="w-1/2 p-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Movie Grid */}
      <section className="grid grid-cols1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-10 py-14 relative z-10">
        {movies.map((movie) => (
          <motion.div
            key={movie.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden border border-white/20"
          >
            <Image
              src={movie.poster}
              alt={movie.title}
              width={400}
              height={400}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h2 className="text-xl font-semibold">{movie.title}</h2>
              <p className="text-gray-400">{movie.year}</p>
              <p className="text-yellow-400 mt-2">⭐ {movie.rating}</p>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium"
              >
                Watch Trailer
              </motion.button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm relative z-10">
        © 2025 CineVerse — Designed with 🎬 by Samra
      </footer>
    </main>
  );
}
