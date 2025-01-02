import React, { useState, useEffect } from "react";
import injectAvatar from "../assets/photos/inject.png";
import "../index.css";
import { FaTelegram } from "react-icons/fa";
import heartOverlayImage from "../assets/gifs/in-love.gif";
import { TfiEmail } from "react-icons/tfi";
import { GiCrown } from "react-icons/gi";
import { trailingCursor } from "cursor-effects";
import Aos from "aos";
import 'aos/dist/aos.css'
Aos.init({
  delay: 1200,
})

const Inject = () => {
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
    const script = document.createElement("script");
    script.src = "/src/assets/cacat.js";
    script.async = true;
    document.body.appendChild(script);

    new trailingCursor();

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
      "comkid.sbs",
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
          <div className="cursor-pointer text-white text-3xl">x</div>
        </div>
      ) : (
        <>
          {/* Video Background */}
          <div className="absolute w-full h-full">
            <video
              className="w-full h-full object-cover top-0 left-0 absolute blur"
              src="https://files.catbox.moe/y90yl7.mp4"
              autoPlay
              loop
            ></video>
          </div>

          {/* Content Area */}
          <div className="relative flex items-center justify-center h-full w-full">
            {/* Profile Picture */}
            <div data-aos="fade-down" data-aos-delay="50" className="flex-shrink-0 z-10">
              <div className="relative">
                <img
                  className="rounded-full w-24 h-24"
                  src={injectAvatar}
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
            </div>

            {/* Content Section */}
            <div data-aos="fade-down" data-aos-delay="200" className="text-white flex flex-col items-start justify-center ml-4 space-y-2">
              {/* Name */}
              <div className="flex items-center username">
                <h3 className="text-red-600 text-2xl font-semibold">luca</h3>
                <GiCrown className="ml-2 text-xl" />
              </div>
              {/* Bio */}
              <p className="text-[15px] opacity-90">i love you | {ipAddress}</p>
              {/* Social Icons */}
              <div className="flex space-x-4">
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  target="_blank"
                  href="https://t.me/retailfraud"
                  rel="noopener noreferrer"
                  style={{
                    textShadow: '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff',
                    filter: 'brightness(1.2)'
                  }}
                >
                  <FaTelegram size={20} />
                </a>
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText("inject@doxing.wtf");
                    alert("Copied to your clipboard");
                  }}
                  style={{
                    textShadow: '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff',
                    filter: 'brightness(1.2)'
                  }}
                >
                  <TfiEmail size={20} />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Inject;
