// src/components/VerbFlashcards.tsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface Verb {
  verb: string;
  present: string;
  past: string;
  future: string;
  example: string;
}

const verbs: Verb[] = [
  { verb: "Be", present: "am / is / are", past: "was / were", future: "will be", example: "I am happy. She was late." },
  { verb: "Have", present: "have / has", past: "had", future: "will have", example: "I have a book. She had a cat." },
  { verb: "Go", present: "go / goes", past: "went", future: "will go", example: "We go to school. He went to market." },
  { verb: "Do", present: "do / does", past: "did", future: "will do", example: "I do homework. She did her work." },
  { verb: "Eat", present: "eat / eats", past: "ate", future: "will eat", example: "I eat rice. He ate pizza." },
  { verb: "Run", present: "run / runs", past: "ran", future: "will run", example: "They run fast. She ran yesterday." },
  { verb: "Write", present: "write / writes", past: "wrote", future: "will write", example: "I write notes. He wrote a letter." },
  { verb: "Speak", present: "speak / speaks", past: "spoke", future: "will speak", example: "We speak English. She spoke clearly." },
  { verb: "See", present: "see / sees", past: "saw", future: "will see", example: "I see a bird. They saw a movie." },
  { verb: "Sleep", present: "sleep / sleeps", past: "slept", future: "will sleep", example: "I sleep early. He slept well." }
];

const themes = [
  "bg-white text-[#181811] border border-gray-300", // white
  "bg-[#FFD60A] text-black", // mustard yellow
  "bg-white text-black shadow-md",
  "bg-[#FFF6D1] text-gray-800",
  "bg-[#FAF3E0] text-gray-900"
];

const VerbsPage: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const navigate = useNavigate();

  const next = () => {
    setFlipped(false);
    setCurrent((prev) => (prev + 1) % verbs.length);
  };

  const prev = () => {
    setFlipped(false);
    setCurrent((prev) => (prev - 1 + verbs.length) % verbs.length);
  };

  const toggleFlip = () => setFlipped((f) => !f);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const theme = themes[current % themes.length];
  const verb = verbs[current];

  return (
    <div
      className="flex flex-col min-h-screen bg-white"
      style={{ fontFamily: "Inter, Noto Sans, sans-serif" }} 
    >
      {/* ✅ Navbar */}
      <header className="flex items-center justify-between border-b border-gray-200 px-10 py-3 bg-white shadow-sm">
        <div className="flex items-center gap-4 text-black">
          <Link to="/" className="flex items-center gap-2 text-[#181811]">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
              <path
                d="M24 45.8C19.7 45.8 15.5 44.5 11.9 42.1C8.3 39.7 5.5 36.3 3.9 32.3C2.2 28.4 1.8 24 2.6 19.7C3.5 15.5 5.5 11.6 8.6 8.6C11.6 5.5 15.5 3.5 19.7 2.6C24 1.8 28.4 2.2 32.3 3.9C36.3 5.5 39.7 8.3 42.1 11.9C44.5 15.5 45.8 19.7 45.8 24H24V45.8Z"
                fill="currentColor"
              />
            </svg>
            <h2 className="text-lg font-bold">FlashCards</h2>
          </Link>
        </div>
        <nav className="flex gap-8">
          <button
            className="text-sm font-medium text-black hover:text-[#d4a017]"
            onClick={() => navigate("/dashboard")}
          >
            Home
          </button>
          <span className="text-sm font-medium text-[#d4a017]">Categories</span>
          <span className="text-sm font-medium text-black hover:text-[#d4a017]">My Library</span>
          <span className="text-sm font-medium text-black hover:text-[#d4a017]">Profile</span>
        </nav>
      </header>

      {/* ✅ Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
          Practice: Common Verbs & Conjugations
        </h1>

        {/* ✅ Card container */}
        <div
          className="relative w-[22rem] h-[18rem] sm:w-[28rem] sm:h-[20rem] [perspective:1400px] cursor-pointer mb-6"
          onClick={toggleFlip}
        >
          <div
            className={`absolute inset-0 rounded-3xl shadow-xl transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
          >
            <div
              className={`absolute inset-0 flex items-center justify-center text-5xl font-extrabold rounded-3xl backface-hidden ${theme}`}
            >
              {verb.verb}
            </div>
            {/* Back */}
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-white text-gray-800 px-6 text-center [transform:rotateY(180deg)] backface-hidden">
              <div className="text-xl font-bold mb-2">{verb.verb} — Conjugations</div>
              <div className="font-semibold">Present: {verb.present}</div>
              <div className="font-semibold">Past: {verb.past}</div>
              <div className="font-semibold">Future: {verb.future}</div>
              <div className="mt-3 text-sm text-gray-600 italic">{verb.example}</div>
            </div>
          </div>
        </div>

        {/* ✅ Controls */}
        <div className="flex gap-4 mb-4">
          <button
            onClick={prev}
            className="px-6 py-3 rounded-xl bg-[#FFD60A] text-gray-900 font-bold shadow hover:bg-yellow-400 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            ⬅ Prev
          </button>
          <button
            onClick={next}
            className="px-6 py-3 rounded-xl bg-[#FFD60A] text-gray-900 font-bold shadow hover:bg-yellow-400 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Next ➡
          </button>
        </div>

        {/* ✅ Progress */}
        <div className="text-sm text-gray-600">
          Card {current + 1} of {verbs.length}
        </div>
      </main>
    </div>
  );
};

export default VerbsPage;
