import React, { useState, useEffect } from "react";
import { LuCalendarDays } from "react-icons/lu";
import NewsCard from "../components/NewsCard";
import NewsCardTilt from "../components/NewsCardTilt";
import PopupNewsWindow from "../components/PopupNewsWindow";
import {
  getCurrentDay,
  getWeekNumber,
  getCurrentHour,
  getCurrentDate,
  loadWeeklyData,
} from "../scripts/CalculateDate";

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

  const totalPages = Math.ceil(data.length / itemsPerPage);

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
    <div
      className="min-h-screen bg-gradient-to-br from-black to-blue-900 flex flex-col items-center p-10"
      id="news"
    >
      <div className="text-5xl items-center justify-center flex mb-10 gap-5">
        <h1 className="font-bold text-white ">Latest Parallel News</h1>
        <button>
          <LuCalendarDays className="text-white mt-0.5" />
        </button>
      </div>

      {/* Render News Cards */}
      {currentData.map((item) => (
        <div key={item.id} className="w-full max-w-4xl flex my-2">
          {/* Left Side - Date & Time */}
          <div className="w-1/4 text-right pr-4 text-gray-300 mt-2 flex-shrink-0">
            <h1 className="text-gray-200 text-4xl mb-3 font-semibold truncate">
              {getCurrentDay()}
            </h1>
            <p className="text-gray-200 text-lg font-bold">
              {getCurrentDate()}
            </p>
            <p className="text-gray-400 text-md">{getCurrentHour()}</p>
          </div>

          {/* Divider */}
          <div className="w-[2px] bg-gray-100 h-auto mx-4 mb-6"></div>

          {/* Right Side - News Card */}
          <div className="w-3/4 pl-2 flex-grow">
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
      <div className="flex space-x-2 mt-8">
        <button
          onClick={goToPreviousWeek}
          disabled={disablePrev}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-white px-4 py-2">Week: {displayWeek}</span>
        <button
          onClick={goToNextWeek}
          disabled={disableNext}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default News;
