import * as React from "react";

export default function HomeHero({ image, alt, title, subtitle }) {
  return (
    <section className="home-hero">
      <img src={image} alt={alt} />
      <div className="home-hero-overlay">
        <div className="home-hero-content">
            <h1>
                {title || (
                    <>
                        Welcome to <br />
                        Empathy Bytes!
                    </>
                )}
            </h1>
            <p>
                {subtitle ||
                    "We're a Georgia Tech VIP working to create and document lived student experiences."}
            </p>
        </div>
    </div>
    </section>
  );
}