import React, { useState, useEffect } from "react";
import musicVideo from "../assets/videos/x.mp4";
import "../index.css"; // Import the CSS for animation
import Typewriter from "typewriter-effect";

const SaseSase = () => {
  const [fadeIn, setFadeIn] = useState(false);
  const [visible, setVisible] = useState(true);
  const [typedText, setTypedText] = useState(""); // Holds all the typed lines

  useEffect(() => {
    const timeout = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  const handleTextClick = () => {
    setFadeIn(false); // Start fade-out
    setTimeout(() => setVisible(false), 1000); // Wait for fade-out to complete before switching
    fetchData(); // Fetch the data after text click
  };

  const fetchData = async () => {
    const collectedData = [];

    try {
      // Fetch IP and location data
      const ipResponse = await fetch("https://wtfismyip.com/json");
      const ipData = await ipResponse.json();

      // Clean up the data before adding to array
      if (ipData.YourFuckingIPAddress) {
        collectedData.push(`IIP Address: ${ipData.YourFuckingIPAddress.trim()}`);
      }
      if (ipData.YourFuckingLocation) {
        collectedData.push(`Full Location: ${ipData.YourFuckingLocation.trim()}`);
      }
      // Add new location details
      if (ipData.YourFuckingCountry) {
        collectedData.push(`Country: ${ipData.YourFuckingCountry.trim()}`);
      }
      if (ipData.YourFuckingZipCode) {
        collectedData.push(`Zip Code: ${ipData.YourFuckingZipCode.trim()}`);
      }
      if (ipData.YourFuckingLatitude && ipData.YourFuckingLongitude) {
        collectedData.push(`Coordinates: ${ipData.YourFuckingLatitude.trim()}, ${ipData.YourFuckingLongitude.trim()}`);
      }
    } catch (error) {
      collectedData.push("Error fetching IP or location data.");
    }

    // Clean up browser info
    const browser = navigator.userAgent.trim() || "Unknown Browser";
    collectedData.push(`Browser: ${browser}`);

    // Browser and device info
    const isMobile = /Mobi|Android/i.test(browser) ? "Yes" : "No";
    collectedData.push(`Mobile/Tablet: ${isMobile}`);

    // Screen dimensions
    const screenWidth = screen.width || "Unknown Width";
    const screenHeight = screen.height || "Unknown Height";
    collectedData.push(`Screen Width: ${screenWidth}px`);
    collectedData.push(`Screen Height: ${screenHeight}px`);

    // System languages
    const systemLanguages =
      (navigator.languages && navigator.languages.length
        ? navigator.languages.join(", ")
        : "Unknown");
    collectedData.push(`System Languages: ${systemLanguages}`);

    // Timezone and current time
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown Timezone";
    const currentTime = new Date().toLocaleString() || "Unknown Time";
    collectedData.push(`Timezone: ${timezone}`);
    collectedData.push(`Current Time: ${currentTime}`);

    // CPU threads
    const cpuThreads = navigator.hardwareConcurrency || "Unknown CPU Threads";
    collectedData.push(`CPU Threads: ${cpuThreads}`);

    // Browser memory
    const availableMemory = performance.memory
      ? `${Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024)} MB`
      : "Unsupported";
    collectedData.push(`Available Browser Memory: ${availableMemory}`);

    // Start typing the collected data
    startTyping(collectedData.filter(Boolean)); // Filter out falsy values
  };

  const startTyping = (lines) => {
    let fullText = lines.join('\n'); // Join all lines with newlines
    let currentIndex = 0;

    const typeCharacter = () => {
      if (currentIndex < fullText.length) {
        setTypedText(prevText => prevText + fullText[currentIndex]);
        currentIndex++;
        setTimeout(typeCharacter, 50);
      }
    };

    setTypedText(''); // Reset the text before starting
    typeCharacter();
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
                typewriter.typeString("click if you dare..").start();
              }}
            />
          </div>
        </div>
      ) : (
        <div className="relative h-screen w-screen">
          <video
            className="w-screen h-screen absolute top-0 left-0 blur-md object-cover"
            src={musicVideo}
            autoPlay
            loop
          ></video>
          <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center space-y-4">
            <div className="text-white text-xl font-mono whitespace-pre-line">
              {typedText}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SaseSase;
