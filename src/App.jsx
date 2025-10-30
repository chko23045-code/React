import React, { useState } from "react";

const images = [
  { src: "images/pic1.jpg", alt: "Closeup of a human eye" },
  { src: "images/pic2.jpg", alt: "Rock that looks like a wave" },
  { src: "images/pic3.jpg", alt: "Purple and white pansies" },
  { src: "images/pic4.jpg", alt: "Section of wall from a pharoah's tomb" },
  { src: "images/pic5.jpg", alt: "Large moth on a leaf" },
];

export default function App() {
  // 初期表示は images[0]
  const [current, setCurrent] = useState(images[0]);
  const [isDark, setIsDark] = useState(false);

  function handleThumbClick(img) {
    setCurrent(img);
  }

  function toggleDark() {
    setIsDark((d) => !d);
  }

  return (
    <>
      <h1>Image gallery example</h1>

      <div className="full-img">
        <img
          className="displayed-img"
          src={current.src}
          alt={current.alt}
        />
        {/* overlay に darken クラスを付け外し */}
        <div className={`overlay ${isDark ? "darken" : ""}`} />
        <button className="dark" onClick={toggleDark}>
          {isDark ? "Lighten" : "Darken"}
        </button>
      </div>

      <div className="thumb-bar">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img.src}
            alt={img.alt}
            onClick={() => handleThumbClick(img)}
          />
        ))}
      </div>
    </>
  );
}
