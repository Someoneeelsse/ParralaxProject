import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PopupNewsWindow = ({ selectedNews, setSelectedNews }) => {
  const closePopup = () => setSelectedNews(null);

  return (
    <div>
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{
              x: "100vw", // Start fully off-screen (right)
              opacity: 0,
            }}
            animate={{
              x: "0", // Slide in to position
              opacity: 1,
            }}
            exit={{
              x: "100vw", // Slide out to the right
              opacity: 0,
            }}
            transition={{
              duration: 0.4,
              ease: [0.25, 1, 0.5, 1], // Custom cubic bezier for acceleration effect
            }}
            className="fixed top-[5vh] right-[10vw] bg-white rounded-lg shadow-2xl p-6 z-50 w-[80vw] h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-800 text-3xl"
            >
              &times;
            </button>

            {/* News Content */}
            <div className="h-full flex flex-col">
              <img
                src={selectedNews.img}
                alt=""
                className="w-full h-1/3 object-cover rounded-lg"
              />
              <h1 className="text-4xl font-bold mt-4">
                {selectedNews.article.title}
              </h1>
              <p className="text-gray-700 mt-2">
                {selectedNews.article.content}
              </p>
              <div className="mt-auto flex items-center">
                <img
                  src={selectedNews.user.profilePic}
                  className="w-10 h-10 rounded-full mr-2"
                  alt=""
                />
                <span className="text-gray-500">
                  {selectedNews.user.profileName}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PopupNewsWindow;
