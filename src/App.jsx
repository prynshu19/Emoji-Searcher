import { useEffect, useState, useMemo } from "react";
import { EmojiArr } from "./Emoji";
import { motion, AnimatePresence } from "framer-motion";

const App = () => {
  const [searchText, setSearchText] = useState(
    () => localStorage.getItem("searchText") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState(
    () => localStorage.getItem("selectedCategory") || "All"
  );
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("searchText", searchText);
    localStorage.setItem("selectedCategory", selectedCategory);
  }, [searchText, selectedCategory]);

  const filtered = useMemo(() => {
    return EmojiArr.filter((t) => {
      const filterSearch =
        selectedCategory === "All" ||
        selectedCategory.toLowerCase() === t.type.toLowerCase();

      const searchMatch = t.type
        .toLowerCase()
        .includes(searchText.trim().toLowerCase());

      return searchMatch && filterSearch;
    });
  }, [searchText, selectedCategory]);

  const handleCopy = (emoji) => {
    navigator.clipboard.writeText(emoji);
    setToastMessage("✅ Copied!");
    setTimeout(() => setToastMessage(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-indigo-800 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-extrabold text-white mb-8 tracking-tight">
        😀 Emoji Searcher
      </h1>

      {/* Search Bar */}
      <div className="flex items-center gap-2 mb-6 w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden">
        <input
          type="text"
          className="flex-1 p-3 outline-none text-gray-800 placeholder-gray-400"
          placeholder="Search by type..."
          autoFocus
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button
          onClick={() => setSearchText("")}
          className={`bg-red-500 px-4 text-white font-semibold hover:bg-red-600 transition h-[3rem] flex items-center justify-center ${
            !searchText && "opacity-50 cursor-not-allowed"
          }`}
          disabled={!searchText}
        >
          Clear
        </button>
      </div>

      {/* Category Buttons */}
      {!searchText && (
        <div className="flex gap-3 flex-wrap justify-center mb-6">
          {["All", "Animals", "emotions", "Food"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 shadow-md ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-yellow-400 to-pink-500 text-white scale-105"
                  : "bg-white text-gray-700 hover:scale-105"
              }`}
            >
              {cat === "Animals"
                ? "🐶 Animals"
                : cat === "emotions"
                ? "😀 Face"
                : cat === "Food"
                ? "🍔 Food"
                : "All"}
            </button>
          ))}
        </div>
      )}

      {/* Emoji Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-5xl">
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            filtered.map((t, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-5 hover:scale-105 transition cursor-pointer flex flex-col items-center"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-semibold text-gray-800 mb-3">{t.type}</p>
                <div className="flex gap-3 flex-wrap text-4xl justify-center">
                  {t.emoji.map((e, j) => (
                    <motion.span
                      key={j}
                      onClick={() => handleCopy(e)}
                      title="Click to copy"
                      whileHover={{ scale: 1.4 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))
          ) : (
            <motion.p
              className="text-gray-300 text-lg col-span-full text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              No results found 😞
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="fixed top-5 bg-green-500 text-white px-5 py-2 rounded-xl shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
