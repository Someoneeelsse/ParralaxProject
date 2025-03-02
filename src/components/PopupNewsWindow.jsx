import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../index.css";

const PopupNewsWindow = ({ selectedNews, setSelectedNews }) => {
  const closePopup = () => setSelectedNews(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    // Get the bounding box of the popup
    const boundingBox = event.currentTarget.getBoundingClientRect();

    // Calculate relative x and y positions
    const x = event.clientX - boundingBox.left;
    const y = event.clientY - boundingBox.top;

    setCursorPos({ x, y });
  };

  return (
    <AnimatePresence>
      {selectedNews && (
        <motion.div
          initial={{ x: "100vw", opacity: 0 }}
          animate={{ x: "0", opacity: 1 }}
          exit={{ x: "100vw", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="fixed top-[5vh] right-[10vw] rounded-lg shadow-2xl p-6 z-50 w-[80vw] h-[90vh] overflow-auto bg-gradient-to-br from-[#020821] to-[#112562] custom-scrollbar overflow-x-hidden"
        >
          <div className="flex justify-between items-start bg-linear-to-r">
            {/* Image Section */}
            <img
              //src={selectedNews.img}
              src="./models/imgs/ArticleBackgrounds/billy-huynh-W8KTS-mhFUE-unsplash.jpg"
              alt={selectedNews.article.title}
              className="w-1/3 h-40 object-cover rounded-lg mr-4"
            />

            {/* Title Section */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white">
                {selectedNews.article.title.split(": ")[0]}
              </h2>
              <p className="text-xl text-gray-300 mt-2">
                {selectedNews.article.title.split(": ")[1]}
              </p>
            </div>

            {/* Close Button */}
            <div className="hover:bg-[#0a1c4d] rounded-lg items-center justify-center w-7 h-7 flex">
              <button
                onClick={closePopup}
                className="text-gray-200 hover:text-red-200"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="w-auto bg-gray-600 h-[1px] mt-4 mb-6"></div>
          {/* Content Section with Hover Effect */}
          <div className="mt-6 relative" onMouseMove={handleMouseMove}>
            {/* Aura Effect */}
            <div
              className="absolute w-40 h-40 bg-[#3a1df2] opacity-20 blur-3xl rounded-full pointer-events-none transition-all duration-75"
              style={{
                top: `${cursorPos.y}px`,
                left: `${cursorPos.x}px`,
                transform: "translate(-50%, -50%)", // Centering the aura effect
              }}
            />

            {/* News Content */}
            <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line select-none">
              {selectedNews.article.content.split(" ").map((word, index) => (
                <span key={index} className="hover:underline">
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>

          {/* Footer Section */}
          <div className="w-auto bg-gray-600 h-[1px] mt-4 mb-6"></div>
          <div className="mt-6 flex justify-between items-center">
            <div className="flex items-center">
              <img
                src={selectedNews.user.profilePic}
                alt={selectedNews.user.profileName}
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="text-gray-600 font-medium">
                {selectedNews.user.profileName}
              </span>
            </div>
            <div className="text-gray-500">
              <p>Published on: {selectedNews.time.date}</p>
              <p>Estimated read time: {selectedNews.article.length} minutes</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PopupNewsWindow;
