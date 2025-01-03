import React, { useState, useEffect } from "react";
import injectAvatar from "../assets/photos/pat.png";
import heartOverlayImage from "../assets/gifs/angry.gif";
import { FaTelegram, FaSpotify } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { LuInstagram } from "react-icons/lu";
import { GiCurvyKnife } from "react-icons/gi";
import Typewriter from "typewriter-effect";
import "../index.css";
import Aos from "aos";
import 'aos/dist/aos.css'
Aos.init({
  delay: 1200,
})

const Pat = () => {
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

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const titles = ["doxing.wtf", ipAddress, "curse.run", "comkid.sbs"];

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
                typewriter.typeString("[click to enter]").start();
              }}
            />
          </div>
        </div>
      ) : (
        <>
          {/* Video Background */}
          <div className="absolute w-full h-full">
            <video
              className="w-full h-full object-cover top-0 left-0 absolute blur-md"
              src="https://files.catbox.moe/z3xao9.mp4"
              autoPlay
              loop
            ></video>
          </div>

          {/* Content Area */}
          <div data-aos="fade-down" data-aos-delay="50" className="relative flex items-center justify-center h-full w-full">
            <div className="flex-shrink-0 z-10">
              <div className="relative">
                <img
                  className="rounded-full w-24 h-24"
                  src={injectAvatar}
                  alt="pfp"
                  draggable="false"
                />
                <img
                  className="absolute inset-0 w-24 h-24 object-cover"
                  src={heartOverlayImage}
                  alt="hearts"
                  draggable="false"
                />
              </div>
            </div>

            {/* Content Section */}
            <div data-aos="fade-down" data-aos-delay="200" className="text-white flex flex-col items-start justify-center ml-4 space-y-2">
              <div className="flex items-center username1">
                <h3 className="text-2xl font-semibold">pat</h3>
                <GiCurvyKnife className="ml-2 text-xl" />
              </div>
              <p className="text-[15px] opacity-90">{ipAddress} 😋 sounds familiar?</p>
              <div className="flex space-x-4">
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  target="_blank"
                  href="https://t.me/sidescam"
                  rel="noopener noreferrer"
                >
                  <FaTelegram size={20} />
                </a>
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText("pat@doxing.wtf");
                    alert("Copied to your clipboard");
                  }}
                >
                  <TfiEmail size={20} />
                </a>
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  target="_blank"
                  href="https://open.spotify.com/user/9qd1xfmj467q2di8jd67hqjtm?si=ebf9957b0051494d"
                  rel="noopener noreferrer"
                >
                  <FaSpotify size={20} />
                </a>
                <a
                  className="social-icons hover:text-white transition-all duration-300"
                  target="_blank"
                  href="https://www.instagram.com/ratuscaaaa/"
                  rel="noopener noreferrer"
                >
                  <LuInstagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Pat;
