import React, { useState, useEffect } from "react";
import DowezAvatar from "../assets/photos/Dowez.jpg";
import "../index.css";
import Typewriter from "typewriter-effect";
import { FaTelegram } from "react-icons/fa";
import heartOverlayImage from "../assets/in-love.gif";
import backgroundMusic from "../assets/song.mp3"; // Your audio file here
import { TfiEmail } from "react-icons/tfi";
import { GiCrown } from "react-icons/gi";
import { trailingCursor } from 'cursor-effects';



const Dowez = () => {
  const [fadeIn, setFadeIn] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ipAddress, setIpAddress] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const audioRef = React.useRef(null);

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        setIpAddress(data.ip);
      } catch (error) {
        console.error("Error fetching IP address:", error);
        setIpAddress("Unknown IP");
      }
    };

    fetchIP();

    const timeout = setTimeout(() => setFadeIn(true), 100);
    const script = document.createElement("script");
    script.src = "/src/assets/cacat.js";
    script.async = true;
    document.body.appendChild(script);

    new trailingCursor()

    return () => {
      clearTimeout(timeout);
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const titles = [
      "doxing.wtf",
      "" + ipAddress,
      "curse.run",
      "dowez"
    ];



    const interval = setInterval(() => {
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 2000);

    document.title = titles[titleIndex];

    

    return () => clearInterval(interval);
  }, [titleIndex, ipAddress]);

  const handleTextClick = () => {
    setFadeIn(false);
    audioRef.current.play();
    setTimeout(() => setVisible(false), 1000);
  };

  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center">
      <audio ref={audioRef} src={backgroundMusic} loop volume="0.05"></audio>
      {visible ? (
        <div
          className={`flex items-center justify-center ${
            fadeIn ? "opacity-100" : "opacity-0"
          } transition-opacity duration-1000`}
          onClick={handleTextClick}
        >
          <div className="cursor-pointer text-white text-3xl">
            <Typewriter
              onInit={(typewriter) => {
                typewriter.typeString("[click to enter]").start();
              }}
            />
          </div>
        </div>
      ) : (
        <div className="center">
          <div className="container blurcacat">
            <div className="pfp-container">
              <img
                className="pfp-image"
                src={DowezAvatar}
                alt="pfp"
                draggable="false"
              />
              <img
                className="overlay-image"
                src={heartOverlayImage}
                alt="hearts"
                draggable="false"
              />
            </div>
            <div className="username">
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString("Dowez")
                      .pauseFor(1000)
                      .deleteAll().
                      typeString('luca').
                      pauseFor(1000)
                      .start();
                  }}
                  options={{
                    loop: true
                  }}
                />
                <GiCrown />
            </div>
            <p className="bio-text">hate when people like other people</p>
          
            <div class="social-icons-container">
              <a class="social-icons"
                 target="_blank"
                 href="https://t.me/retailfraud"
                 rel="noopener noreferrer">
                  <FaTelegram />
                 </a>
              <a class="social-icons"
                 href="#"
                 onClick={(e) => {
                   e.preventDefault();
                   navigator.clipboard.writeText("Dowez@doxing.wtf");
                   alert("copied to your clipboard")
                 }} 
                  >
                    <TfiEmail />
                  </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dowez;
