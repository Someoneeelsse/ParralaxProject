import React from "react";
import { LuCircleUser } from "react-icons/lu";

const NewsCard = ({
  image,
  title,
  description,
  estimatedTime,
  userImage,
  userName,
  positiveMeter,
}) => {
  // Calculate the width of the green portion, ensuring the green portion doesn't go below 1px
  const greenWidth = Math.min((positiveMeter / 10) * 150, 150); // Calculate the green portion
  const adjustedGreenWidth = Math.max(greenWidth - 2, 1); // Ensure the width doesn't go below 1px

  // Function to calculate the color based on positiveMeter
  const getBarColor = (meter) => {
    if (meter <= 1.2) {
      return "rgb(255, 0, 0)"; // Red
    } else if (meter <= 2.8) {
      const redToRedOrange = ((meter - 1.2) / (2.8 - 1.2)) * 100;
      return `rgb(${255 - redToRedOrange}, ${redToRedOrange}, 0)`; // Red to Red-Orange
    } else if (meter <= 7.2) {
      const redOrangeToYellow = ((meter - 2.8) / (7.2 - 2.8)) * 100;
      return `rgb(${255 - redOrangeToYellow}, ${165 + redOrangeToYellow}, 0)`; // Red-Orange to Orange-Yellow
    } else if (meter <= 9.5) {
      const orangeYellowToGreen = ((meter - 7.2) / (9.5 - 7.2)) * 100;
      return `rgb(${255 - orangeYellowToGreen}, ${255 - orangeYellowToGreen}, ${
        100 + orangeYellowToGreen
      })`; // Orange-Yellow to Green
    } else {
      return "rgb(0, 255, 0)"; // Fully Green
    }
  };

  // Get the color for the progress bar based on the positiveMeter
  const barColor = getBarColor(positiveMeter);

  return (
    <div className="w-full max-w-4xl bg-gray-800 p-4 rounded-2xl shadow-lg flex flex-col md:flex-row items-center md:items-start mb-6">
      {/* Image Section */}
      <img
        //src={image}
        src="./models/imgs/ArticleBackgrounds/billy-huynh-W8KTS-mhFUE-unsplash.jpg"
        alt={title}
        className="w-full md:w-1/3 h-40 object-cover rounded-3xl"
      />

      {/* Text Section */}
      <div className="md:w-2/3 md:pl-6 text-center md:text-left">
        <div className="text-white">
          <h2 className="text-2xl font-bold">
            {title.replace('"', " ").split(": ")[0]}
          </h2>
          <h1 className="text-md text-gray-300 ">
            {title
              .replace('"', " ")
              .split(": ")[1]
              ?.split(" ")
              .slice(0, 20)
              .join(" ")}
            ...
          </h1>
        </div>

        <div className="flex justify-start items-end mt-5 text-sm">
          <p className="text-blue-300">
            Estimated Time:{" "}
            <span className="text-green-200">{estimatedTime} minutes</span>
          </p>
        </div>

        <div className="bg-gray-500 h-[1px] w-full rounded-md mb-2" />
        <div className="flex justify-between items-center">
          {/* User Info Section */}
          <div className="mt-3 flex justify-start items-center">
            <LuCircleUser className="size-7 mr-2" />
            <span className="text-sm text-gray-400 font-serif">{userName}</span>
          </div>

          <div>
            <p className="text-gray-200">
              Posivite Meter: {positiveMeter * 10}%
            </p>
            {/* Positive Meter Bar */}
            <div className="w-[150px] h-2 border-2 border-gray-500 rounded-full">
              {/* Green Portion */}

              <div
                style={{
                  width: `${adjustedGreenWidth}px`,
                  height: "100%",
                  backgroundColor: barColor,
                  borderRadius: "inherit",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
