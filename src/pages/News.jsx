import React, { useState, useEffect } from "react";
import { LuCalendarDays, LuArrowBigLeft } from "react-icons/lu";
import NewsCard from "../components/NewsCard";
import NewsCardTilt from "../components/NewsCardTilt";
import PopupNewsWindow from "../components/PopupNewsWindow";
import { getWeekNumber, loadWeeklyData } from "../scripts/CalculateDate";
import "../index.css";
import { Link } from "react-router-dom";

const News = () => {
  const itemsPerPage = 7;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedNews, setSelectedNews] = useState(null);
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 });
  const [data, setData] = useState([]);
  const [currentWeek, setCurrentWeek] = useState(getWeekNumber());
  const [disableNext, setDisableNext] = useState(false);
  const [disablePrev, setDisablePrev] = useState(false);
  const [displayWeek, setDisplayWeek] = useState(getWeekNumber());

  useEffect(() => {
    isPreviousNext(currentWeek);
    // Load the weekly data when the component mounts or when currentWeek changes
    loadWeeklyData(currentWeek)
      .then((loadedData) => {
        console.log("Weekly Data: ", loadedData);
        setData(loadedData); // Set the data in the state
      })
      .catch((error) => {
        console.error("Error loading weekly data:", error);
      });
  }, [currentWeek]); // Dependency array includes currentWeek, so it reloads when the week changes

  const checkWeekExistence = async (weekIndex) => {
    try {
      // Attempt to import the week data
      await import(`/models/data/2025/week_${weekIndex}.json`);
      return true; // Week exists
    } catch (error) {
      return false; // Week doesn't exist
    }
  };

  const isPreviousNext = async (currentIndex) => {
    try {
      const nextExists = await checkWeekExistence(currentIndex + 1);
      const prevExists = await checkWeekExistence(currentIndex - 1);

      // Set the state to disable buttons based on week existence
      setDisableNext(!nextExists);
      setDisablePrev(!prevExists);
    } catch (error) {
      console.error(
        "Error checking weekly data for week ",
        currentIndex,
        ": ",
        error
      );
      setDisableNext(true); // Disable Next if error occurs
      setDisablePrev(true); // Disable Prev if error occurs
    }
  };

  const goToNextWeek = () => {
    if (!disableNext) {
      // Proceed to the next week if the Next button is not disabled
      setCurrentWeek((prevWeek) => prevWeek + 1);
      setDisplayWeek((prevWeek) => prevWeek + 1);
    }
  };

  const goToPreviousWeek = () => {
    if (!disablePrev) {
      // Proceed to the previous week if the Previous button is not disabled
      setCurrentWeek((prevWeek) => prevWeek - 1);
      setDisplayWeek((prevWeek) => prevWeek - 1);
    }
  };

  // Get current page data
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIndex, startIndex + itemsPerPage);

  // Handle opening news popup
  const handleNewsClick = (event, item) => {
    const { clientX, clientY } = event;
    setClickPosition({ x: clientX, y: clientY });
    setSelectedNews(item);
  };

  return (
    <div className="scrollbar-custom-hide overflow-hidden">
      <div
        className="min-h-screen bg-gradient-to-br from-black to-blue-900 flex flex-col items-center p-4 sm:p-6 md:p-10"
        id="news"
      >
        <div className="text-3xl sm:text-4xl md:text-5xl items-center justify-center flex mb-6 sm:mb-8 md:mb-10 gap-3 sm:gap-4 md:gap-5">
          {/* Button to Navigate to "/" */}
          <Link to="/">
            <div className="border-gray-300 border-1 rounded-lg hover:bg-gray-300 p-1 sm:p-2">
              <LuArrowBigLeft className="text-gray-300 hover:text-black" />
            </div>
          </Link>

          <h1 className="font-bold text-white text-center">
            Latest Parallel News
          </h1>
          <button>
            <LuCalendarDays className="text-white" />
          </button>
        </div>

        {/* Render News Cards */}
        {[...currentData].reverse().map((item) => (
          <div
            key={item.id}
            className="w-full max-w-4xl flex flex-col md:flex-row my-2"
          >
            {/* Left Side - Date & Time */}
            <div className="w-full md:w-1/4 text-center md:text-right pr-4 text-gray-300 mt-2 flex-shrink-0">
              <h1 className="text-gray-200 text-3xl sm:text-4xl mb-2 sm:mb-3 font-semibold truncate">
                {item.time.weekDay}
              </h1>
              <p className="text-gray-200 text-lg sm:text-xl font-bold">
                {item.time.date}
              </p>
              <p className="text-gray-400 text-md sm:text-lg">
                {item.time.hour}
              </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-[2px] bg-gray-100 h-auto mx-4 mb-6"></div>

            {/* Right Side - News Card */}
            <div className="w-full md:w-3/4 pl-2 flex-grow">
              <div
                onClick={(e) => handleNewsClick(e, item)}
                className="cursor-pointer"
              >
                <NewsCardTilt className="w-full">
                  <NewsCard
                    image={item.img}
                    title={item.article.title.replace('"', " ")}
                    description={item.article.content}
                    estimatedTime={item.article.length}
                    className="w-full"
                    userName={item.user.profileName}
                    userImage={item.user.profilePic}
                    positiveMeter={item.article.positiveScale}
                  />
                </NewsCardTilt>
              </div>
            </div>
          </div>
        ))}

        {/* Animated Popup */}
        <PopupNewsWindow
          selectedNews={selectedNews}
          setSelectedNews={setSelectedNews}
        />

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-6 sm:mt-8">
          <button
            onClick={goToPreviousWeek}
            disabled={disablePrev}
            className="bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-white px-3 sm:px-4 py-2 text-center">
            Week: {displayWeek}
          </span>
          <button
            onClick={goToNextWeek}
            disabled={disableNext}
            className="bg-gray-700 text-white px-3 sm:px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default News;
