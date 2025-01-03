import React, { useState, useEffect } from "react";
import "../index.css"; // Import the CSS for animation
import Aos from "aos";
import 'aos/dist/aos.css'
Aos.init({
  delay: 1200,
})

export default function Home() {
  return (
    <>

      <div className="flex items-center justify-center h-screen bg-black text-white">
        <pre data-aos="fade-down" data-aos-delay="50" className="font-mono text-xs leading-none whitespace-pre p-4 bg-black text-left">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:KW,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;L<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;,#W:&nbsp;&nbsp;&nbsp;&nbsp;,&nbsp;KG<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;;#W.&nbsp;jWi<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;i#KED.<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;L#W.<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;.GKj#K.<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;iWf&nbsp;&nbsp;&nbsp;i#K.<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;LK:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;t#E<br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;i&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;tDj<br />
        </pre>
        <div className="flex flex-col font-mono">
          <a href="/1" data-aos="fade-down" data-aos-delay="200" className="text-xl">inject</a>
          <a href="/pat" data-aos="fade-down" data-aos-delay="400" className="text-xl">pat</a>
        </div>
      </div>
    </>
  );
}


