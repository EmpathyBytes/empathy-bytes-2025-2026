import * as React from "react";

export default function HomeHero({ image, alt, titleIntro, title, subtitle }) {
  return (
    <section className="home-hero">
      <img src={image} alt={alt} />

      {/* Text shown over the hero image */}
      <div className="home-hero-text">
        <h1 className="home-hero-title">
          <span className="home-hero-title-intro">{titleIntro}</span>
          <span className="home-hero-title-main">{title}</span>
        </h1>

        <p className="home-hero-subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
