import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "../src/ScrollToTop";

import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
      <BrowserRouter>
       <ScrollToTop />
      <Navbar />
        <Routes>
          <Route path="/" element={ <Home /> } ></Route>
          <Route path="/landscapes" element={ <Gallery category="landscapes" /> }></Route>
          <Route path="/travel" element={ <Gallery category="travel" /> }></Route>
          <Route path="/automotive" element={ <Gallery category="automotive" /> }></Route>
          <Route path="/horses" element={ <Gallery category="horses" /> }></Route>
        </Routes>
      <Footer />
      </BrowserRouter>
  )
}

export default App;