import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from "./NavBar";
import HeroSection from "./HeroSection";

function App() {
  return (
    <div style={{ background: '#F6F4F1', minHeight: '100vh' }}>
      <NavBar />
      <HeroSection />
    </div>
  );
}

export default App
