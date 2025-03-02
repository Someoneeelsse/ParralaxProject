export const getWeekNumber = () => {
  const currentDate = new Date();
  const startDate = new Date(currentDate.getFullYear(), 0, 1);

  // Get the number of days between the current date and the start of the year
  const days = Math.floor((currentDate - startDate) / (24 * 60 * 60 * 1000));

  // Calculate the week number (ISO 8601 standard)
  const weekNumber = Math.ceil((days + 1) / 7);

  return weekNumber;
};

export const getCurrentDay = () => {
  const weekday = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return weekday[new Date().getDay()];
};

export const getCurrentHour = () => {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

export const getCurrentDate = () => {
  return new Date().toISOString().split("T")[0];
};

export const loadWeeklyData = async (weekNumber) => {
  try {
    const data = await import(`/models/data/2025/week_${weekNumber}.json`);
    return data.default; // Return the array from the .json file
  } catch (error) {
    console.error(
      "Error loading weekly data for week ",
      weekNumber,
      ": ",
      error
    );
    return []; // Return an empty array if an error occurs
  }
};
