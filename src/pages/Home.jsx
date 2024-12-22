import React, { useState, useEffect } from "react";
import musicVideo from '../assets/video.mp4';
import "../index.css"; // Import the CSS for animation
import Typewriter from "typewriter-effect";

const Home = () => {
  const [fadeIn, setFadeIn] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Trigger fade-in on page load
    const timeout = setTimeout(() => setFadeIn(true), 100);
    return () => {
      clearTimeout(timeout);
    };
  }, []);

  const handleTextClick = () => {
    setFadeIn(false); // Start fade-out
    setTimeout(() => setVisible(false), 1000); // Wait for fade-out to complete before switching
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
                typewriter
                  .typeString("click to enter...")
                  .pauseFor(400)
                  .deleteAll()
                  .typeString('or leave')
                  .pauseFor(300)
                  .deleteAll()
                  .typeString('we do not care')
                  .start();
              }}
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full">
          <video
            className="w-full h-full absolute top-0 left-0 blur-md"
            src={musicVideo}
            autoPlay
            loop
          ></video>
          <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center space-y-4">
            <div className="pulapat text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#000098] via-[#00002a] to-[#000000] animate-colorChange mt-[]">
            <Typewriter
              onInit={(typewriter) => {
                typewriter
                  .typeString("doxing.wtf")
                  .pauseFor(700)
                  .deleteAll()
                  .typeString('curse.run')
                  .pauseFor(700)
                  .deleteAll()
                  .start();
              }}
              options={{
                loop: true
              }}
            />
            </div>
            <div className="text-[#030373] text-3xl pula"><a href="/inject"><strong>inject</strong></a></div>
            <div className="text-[#030373] text-3xl pula opacity-50 cursor-not-allowed"><strong>riasco</strong></div>
            <div className="text-[#030373] text-3xl pula"><a href="/pat"><strong>pat</strong></a></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
