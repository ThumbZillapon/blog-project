import React from "react";
import manCatTree from "../images/man-cat-tree.jpg";

const HeroSection = () => {
  return (
    <section style={{
      background: "#F6F4F1",
      borderRadius: "48px",
      maxWidth: 1200,
      margin: "40px auto",
      padding: "48px 32px",
      display: "flex",
      alignItems: "center",
      gap: 48,
      boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
    }}>
      <div style={{ flex: 1, textAlign: "right" }}>
        <h1 style={{
          fontSize: 48,
          fontWeight: 700,
          margin: 0,
          color: "#23211F",
        }}>
          Stay<br />Informed,<br />Stay Inspired
        </h1>
        <p style={{
          marginTop: 24,
          fontSize: 16,
          color: "#6B6B6B",
          maxWidth: 350,
          marginLeft: "auto",
          marginRight: 0,
        }}>
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
        </p>
      </div>
      <img
        src={manCatTree}
        alt="Man with cat on shoulder"
        style={{
          width: 286,
          height: 374,
          objectFit: "cover",
          borderRadius: 24,
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        }}
      />
      <div style={{ flex: 1, textAlign: "left" }}>
        <p style={{ color: "#A6A29B", fontSize: 12, marginBottom: 8 }}>–Author</p>
        <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: "#23211F" }}>Thompson P.</h2>
        <p style={{ color: "#6B6B6B", fontSize: 16, marginTop: 16, marginBottom: 0 }}>
          I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.<br /><br />
          When i'm not writing, I spends time volunteering at my local animal shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;