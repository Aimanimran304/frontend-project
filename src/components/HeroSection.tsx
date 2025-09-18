import React from "react";
import { useNavigate } from "react-router-dom";

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full h-[450px] md:h-[550px] bg-gradient-to-r from-yellow-200 to-yellow-400 flex items-center justify-center overflow-hidden">
      {/* Background banner image */}
      

      {/* Overlay content */}
      <div className="relative z-10 text-center px-6 md:px-20">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Master Your Learning with Flashcards
        </h1>
        <p className="text-lg md:text-xl text-gray-800 mb-6 max-w-2xl mx-auto">
          Learn new words, verbs, nouns, and adjectives easily. Interactive flashcards to boost your memory and retention.
        </p>
        <button
          onClick={() => navigate("/signup")}
          className="bg-gray-900 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-800 transition"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
