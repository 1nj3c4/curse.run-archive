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

      <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
  <pre data-aos="fade-down" data-aos-delay="50" className="font-mono text-xs leading-none whitespace-pre p-4 bg-black text-left ml-[-40px]">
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
  <div className="flex flex-col items-center gap-4 font-mono" data-aos="fade-down" data-aos-delay="150">
    <div className="flex flex-row gap-4">
      <a href="/1" className="text-xl">inject</a>
      <a href="/pat" className="text-xl">pat</a>
      <a href="/riasco" className="text-xl">riasco</a>
    </div>
    <div className="font-mono">
      <a href="https://comkid.sbs" className="text-xl" data-aos="fade-down" data-aos-delay="300">comkid.sbs</a>
    </div>
  </div>
</div>

    </>
  );
}


