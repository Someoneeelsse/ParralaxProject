import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import News from "./pages/News.jsx";

const App = () => {
  // Sample data that you want to pass to News component

  return (
    <Router>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<News />} />
      </Routes>
    </Router>
  );
};

export default App;
