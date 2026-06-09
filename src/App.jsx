import React, { useState } from 'react';
import './App.css';
import Header from "./components/Header"
import Footer from "./components/Footer"
import News from "./components/News"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  const [pagesize] = useState(9);
  const apikey = import.meta.env.VITE_NEWS_API_KEY;

  if (!apikey) {
    return (
      <div className="container mt-4">
        <h1>NewsPlayz</h1>
        <p className="text-danger">
          Missing API key. Please add <code>VITE_NEWS_API_KEY=your_api_key</code> to the <code>.env</code> file.
        </p>
      </div>
    );
  }

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<News apikey={apikey} key="home" category="general" pagesize={pagesize} />} />
        <Route path="/business" element={<News apikey={apikey} key="business" category="business" pagesize={pagesize} />} />
        <Route path="/entertainment" element={<News apikey={apikey} key="entertainment" category="entertainment" pagesize={pagesize} />} />
        <Route path="/general" element={<News apikey={apikey} key="general" category="general" pagesize={pagesize} />} />
        <Route path="/health" element={<News apikey={apikey} key="health" category="health" pagesize={pagesize} />} />
        <Route path="/science" element={<News apikey={apikey} key="science" category="science" pagesize={pagesize} />} />
        <Route path="/sports" element={<News apikey={apikey} key="sports" category="sports" pagesize={pagesize} />} />
        <Route path="/technology" element={<News apikey={apikey} key="technology" category="technology" pagesize={pagesize} />} />
        <Route path="*" element={<News apikey={apikey} key="home" category="general" pagesize={pagesize} />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;