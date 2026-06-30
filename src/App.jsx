import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Internship from "./components/Internship";
import Education from "./components/Education";
import Coding from "./components/Coding";

import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/education" element={<Education />} />
        <Route path="/coding" element={<Coding />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;