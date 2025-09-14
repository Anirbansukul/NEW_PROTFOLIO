import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./component/ThemeContext";
import Header from "./component/Header";
import Home from "./component/Home";
import About from "./component/About";
import Projects from "./component/Projects";
import Skills from "./component/Skills";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import ScrollToTop from "./component/ScrollToTop";
import Preloader from "./component/Preloader";
import "./styles/App.css";
import { ParallaxProvider } from "react-scroll-parallax";
import { Element } from "react-scroll";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ParallaxProvider>
      <ThemeProvider>
        {loading ? (
          <Preloader onFinish={() => setLoading(false)} />
        ) : (
          <Router>
            <Header />
            <ScrollToTop />
            <Element name="home"><Home /></Element>
            <Element name="about"><About /></Element>
            <Element name="projects"><Projects /></Element>
            <Element name="skills"><Skills /></Element>
            <Element name="contact"><Contact /></Element>
            <Footer />
          </Router>
        )}
      </ThemeProvider>
    </ParallaxProvider>

  );
}

export default App;
