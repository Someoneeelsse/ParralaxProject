import React from "react";
import { AnimatePresence, motion } from "framer-motion";

const PopupNewsWindow = ({ selectedNews, setSelectedNews }) => {
  const closePopup = () => setSelectedNews(null);

  return (
    <AnimatePresence>
      {selectedNews && (
        <motion.div
          initial={{ x: "100vw", opacity: 0 }}
          animate={{ x: "0", opacity: 1 }}
          exit={{ x: "100vw", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="fixed top-[5vh] right-[10vw] rounded-lg shadow-2xl p-6 z-50 w-[80vw] h-[90vh] overflow-auto bg-gradient-to-br from-[#020821] to-[#112562]"
        >
          <div className="flex justify-between items-start bg-linear-to-r">
            {/* Image Section */}
            <img
              src={selectedNews.img}
              alt={selectedNews.article.title}
              className="w-1/3 h-40 object-cover rounded-lg mr-4"
            />

            {/* Title Section */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-800">
                {selectedNews.article.title}
              </h2>
              <p className="text-lg text-gray-600 mt-2">
                {selectedNews.article.subtitle}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={closePopup}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {/* Content Section */}
          <div className="mt-6">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
              {selectedNews.article.content}
            </p>
          </div>

          {/* Footer Section */}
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
              <p>Published on: {selectedNews.date}</p>
              <p>Estimated read time: {selectedNews.article.length} minutes</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PopupNewsWindow;
