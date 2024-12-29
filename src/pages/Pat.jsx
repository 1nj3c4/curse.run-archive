import React, { useState, useEffect } from "react";
import injectAvatar from "../assets/photos/pat.png";
import "../index.css";
import Typewriter from "typewriter-effect";
import { FaTelegram } from "react-icons/fa";
import heartOverlayImage from "../assets/gifs/angry.gif";
import backgroundVideo from "../assets/videos/pat.mp4"; // Replace with your video file
import { TfiEmail } from "react-icons/tfi";
import { FaSpotify } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";
import { GiCurvyKnife } from "react-icons/gi";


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
                typewriter.typeString("[click to enter]").start();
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
                  src={injectAvatar}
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
              <div className="username1">
                <p>pat</p>
                <GiCurvyKnife />
              </div>
              <p className="bio-text">{ipAddress} 😋 sounds familiar?</p>

              <div className="social-icons-container">
                <a
                  className="social-icons"
                  target="_blank"
                  href="https://t.me/sidescam"
                  rel="noopener noreferrer"
                >
                  <FaTelegram />
                </a>
                <a
                  className="social-icons"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText("pat@doxing.wtf");
                    alert("Copied to your clipboard");
                  }}
                >
                  <TfiEmail />
                </a>
                <a
                  className="social-icons"
                  target="_blank"
                  href="https://open.spotify.com/user/9qd1xfmj467q2di8jd67hqjtm?si=ebf9957b0051494d"
                  rel="noopener noreferrer"
                >
                  <FaSpotify />
                </a>
                <a
                  className="social-icons"
                  target="_blank"
                  href="https://www.instagram.com/ratuscaaaa/"
                  rel="noopener noreferrer"
                >
                  <LuInstagram />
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
