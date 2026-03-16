import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./index.css"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"
import Footer from "./Components/Footer";
import Newsletter from "./Components/Newsletter";
import Home from "./Components/Home";
import NavStrip from "./Components/navstrip";
import Navbar from "./Components/Navbar";
import BottomNavbar from "./Components/Bottomnavbar";

function App() {


  return (
    <>
      <Router>
        <NavStrip />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Newsletter />
        <Footer />
        <BottomNavbar />
      </Router>



    </>
  )
}

export default App
