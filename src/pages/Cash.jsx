import React, { useState, useEffect } from "react";
import CashAvatar from "../assets/photos/Cash.jpg";
import "../index.css";
import Typewriter from "typewriter-effect";
import heartOverlayImage from "../assets/gifs/in-love.gif";
import backgroundVideo from "../assets/videos/Cash1.mp4"; // Replace with your video file
import { TfiEmail } from "react-icons/tfi";
import { LuInstagram } from "react-icons/lu";
import { SiCashapp } from "react-icons/si";


const Cash = () => {
  const [fadeIn, setFadeIn] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ipAddress, setIpAddress] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);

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

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const titles = [
      "doxing.wtf",
      "" + ipAddress,
      "curse.run",
      "comkid.sbs"
    ];

    const interval = setInterval(() => {
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 2000);

    document.title = titles[titleIndex];

    return () => clearInterval(interval);
  }, [titleIndex, ipAddress]);

  const handleTextClick = () => {
    setFadeIn(false);
    setTimeout(() => setVisible(false), 1000);
  };

  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center">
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
                typewriter.typeString("♱").start();
              }}
            />
          </div>
        </div>
      ) : (
        <>
          <div className="relative h-screen w-screen">
            <video
              className="absolute w-full h-full object-cover top-0 left-0 blur-md"
              src={backgroundVideo}
              autoPlay
              loop
            ></video>
          </div>
          <div className="center">
            <div className="container blurcacat">
              <div className="pfp-container">
                <img
                  className="pfp-image"
                  src={CashAvatar}
                  alt="pfp"
                  draggable="false"
                />
                <img
                  className="overlay-image1"
                  src={heartOverlayImage}
                  alt="hearts"
                  draggable="false"
                />
              </div>
              <div className="username2">
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString("cash")
                      .pauseFor(1500)
                      .deleteAll().
                      typeString('andrei ').
                      pauseFor(1500)
                      .start();
                  }}
                  options={{
                    loop: true
                  }}
                />
                <SiCashapp />
            </div>
              <p className="bio-text">desired</p>

              <div className="social-icons-container">
              <a
                  className="social-icons"
                  target="_blank"
                  href="https://www.instagram.com/andreiqxz0/"
                  rel="noopener noreferrer"
                >
                  <LuInstagram />
                </a>
                <a
                  className="social-icons"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText("cash@doxing.wtf");
                    alert("Copied to your clipboard");
                  }}
                >
                  <TfiEmail />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cash;
