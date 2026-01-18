<div align="center">

# ✨ Curse.run Bio Website Archive

<div>
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6.0.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Three.js-0.171.0-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
</div>

<div>
  <img src="https://img.shields.io/badge/Node.js-16%2B-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/npm-package%20manager-CB3837?style=flat-square&logo=npm&logoColor=white" alt="npm" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
</div>

<div>
  <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/Status-Archived-red?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/Version-0.0.0-blue?style=flat-square" alt="Version" />
</div>

### 🎨 *A React-based personal bio website with animated profiles, custom cursor effects, and video backgrounds*

---

> **⚠️ Note:** This repository contains the source code for the **old curse.run bio website** that is no longer active. This code is provided **for educational purposes and inspiration** - feel free to copy, modify, and use it in your own projects!

---

</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This is a modern, interactive bio website built with React and Vite. It features multiple user profile pages with custom animations, video backgrounds, IP display functionality, and unique cursor effects. Each profile page includes social media links, animated GIF overlays, and responsive design.

### 🌐 **Original Purpose**

This website was originally created for **curse.run**, a platform where users could showcase their personal profiles with creative designs and animations. While the original site is no longer active, this codebase serves as a **reference implementation** for building similar bio/profile websites.

### 💡 **Inspiration & Use Cases**

This project is perfect for:
- ✨ Creating your own personal bio/landing page
- 🎨 Learning React animation techniques
- 🖱️ Implementing custom cursor effects
- 📱 Building responsive profile pages
- 🎬 Working with video backgrounds in React
- 🎯 Understanding routing with React Router

---

## ✨ Features

### 🎭 **Interactive Profile Pages**
- Multiple user profiles with unique designs
- Custom animated GIF overlays on profile pictures
- Dynamic IP address display
- Social media integration (Telegram, Email, Discord, Instagram, Spotify)

### 🎬 **Visual Effects**
- Video backgrounds with blur effects
- Animated title text (typewriter effect)
- Fade-in/fade-out transitions
- AOS (Animate On Scroll) animations
- Custom cursor trail effects
- Sparkle cursor animations

### 🎨 **Styling & Design**
- Tailwind CSS for utility-first styling
- Custom CSS animations
- Responsive design
- Dark theme with accent colors
- Gradient backgrounds and text shadows

### 🛠️ **Technical Features**
- React Router for navigation
- Typewriter effect library integration
- Cursor effects library
- Video playback with mute/unmute controls
- Clipboard API for copying email addresses

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI framework |
| **Vite** | 6.0.3 | Build tool & dev server |
| **React Router DOM** | 7.1.0 | Client-side routing |
| **Tailwind CSS** | 3.4.17 | Utility-first CSS framework |
| **Three.js** | 0.171.0 | 3D graphics (via React Three Fiber) |
| **AOS** | 2.3.4 | Animate On Scroll library |
| **Typewriter Effect** | 2.21.0 | Text animation library |
| **Cursor Effects** | 1.0.17 | Custom cursor animations |
| **React Icons** | 5.4.0 | Icon library |

---

## 📁 Project Structure

```
curse-run-bio/
├── public/
│   └── _redirects              # Netlify redirects configuration
├── src/
│   ├── assets/
│   │   ├── gifs/               # Animated GIF overlays
│   │   ├── js/                 # Custom JavaScript utilities
│   │   │   ├── sparkleCursor.js      # Sparkle cursor effect
│   │   │   ├── ghostCursor.js        # Ghost cursor effect
│   │   │   └── disableDevTools.js    # Dev tools protection
│   │   ├── photos/             # Profile pictures
│   │   └── sounds/             # Audio files
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Inject.jsx          # Inject profile page
│   │   ├── Pat.jsx             # Pat profile page
│   │   ├── Riasco.jsx          # Riasco profile page
│   │   ├── Winter.jsx          # Winter profile page
│   │   ├── Maria.jsx           # Maria profile page
│   │   └── Dowez.jsx           # Dowez profile page
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd curse-run-bio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 📖 Usage

### Creating Your Own Profile Page

1. **Create a new component** in `src/pages/YourName.jsx`
2. **Add your route** in `src/App.jsx`:
   ```jsx
   <Route path="/yourname" element={<YourName />} />
   ```
3. **Add a link** on the Home page
4. **Customize** your profile picture, bio, and social links

### Customizing Cursor Effects

Cursor effects are loaded from `src/assets/js/`:
- `sparkleCursor.js` - Creates sparkle trail effect
- `ghostCursor.js` - Creates ghost cursor effect

Import and use them in your component:
```jsx
useEffect(() => {
  const script = document.createElement("script");
  script.src = "/src/assets/js/sparkleCursor.js";
  script.async = true;
  document.body.appendChild(script);
  return () => document.body.removeChild(script);
}, []);
```

### Adding Video Backgrounds

Replace the video URL in your component:
```jsx
<video
  src="https://your-video-url.mp4"
  autoPlay
  loop
  muted={isMuted}
  className="w-full h-full object-cover blur-md"
/>
```

---

## 🎨 Customization Tips

### Changing Colors

Edit `tailwind.config.js` to add custom colors, or modify `src/index.css` for CSS custom properties.

### Adding New Animations

Use the AOS library for scroll animations:
```jsx
<div data-aos="fade-down" data-aos-delay="200">
  Content here
</div>
```

### Modifying Styles

- Global styles: `src/index.css`
- Component-specific: Tailwind classes in JSX
- Custom classes: Add to `index.css`

---

## 🤝 Contributing

This is an archived project, but contributions are welcome! If you improve the code or fix issues:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ⚠️ Disclaimer

This codebase is provided **as-is** for educational and inspirational purposes. The original curse.run website is no longer active. Feel free to:

- ✅ Copy code for your own projects
- ✅ Modify and adapt it
- ✅ Learn from the implementation
- ✅ Use it as a starting point

---

## 📄 License

This project is provided without a specific license. Use it freely for learning and inspiration. If you use significant portions of this code, attribution is appreciated but not required.

---

## 🔗 Additional Resources

<div align="center">

### 📚 Libraries Used

<img src="https://img.shields.io/badge/React%20Router-7.1.0-CA4245?style=flat-square&logo=react-router&logoColor=white" alt="React Router" />
<img src="https://img.shields.io/badge/AOS-2.3.4-000000?style=flat-square" alt="AOS" />
<img src="https://img.shields.io/badge/React%20Icons-5.4.0-F80000?style=flat-square" alt="React Icons" />
<img src="https://img.shields.io/badge/Typewriter-2.21.0-FF6B6B?style=flat-square" alt="Typewriter" />

</div>

---

<div align="center">

### 🌟 **Inspired by the original curse.run**

**Made with ❤️ for the community**

---

<img src="https://img.shields.io/github/stars/user/repo?style=social" alt="GitHub stars" />
<img src="https://img.shields.io/github/forks/user/repo?style=social" alt="GitHub forks" />
<img src="https://img.shields.io/github/watchers/user/repo?style=social" alt="GitHub watchers" />

*Last updated: 2024*

[⬆ Back to Top](#-curse-run-bio-website-archive)

</div>
