import * as React from "react";
import { Link } from "gatsby";
import teampic from "../images/homepage/teampic.jpg";

export default function NewHomeAbout({ image, alt }) {
    return (
        <section className="new-home-about">
            <div className="new-home-about-container">
                <div className="new-home-about-text">
                    <h2> Here at Empathy Bytes ...</h2>
                    <p>
                        We explore how multimedia and emerging technologies can enhance
                        empathy and understanding as we create digital scholarship. Our work
                        documents the stories of diverse communities in Georgia and beyond!
                    </p>
                    <p>
                        We're using technology to deepen empathy, expand access to 
                        resources, help us understand new perspectives, solve problems, and
                        be better people in a world full of daily challenges.
                    </p>
                    <Link to="/new_about" className="home-read-more">
                        Read More
                    </Link>
                </div>

                <div className="new-home-about-image">
                    <img
                        src={image || teampic}
                        alt={alt || "Empathy Bytes team working together"}
                    />
                </div>
            </div>
        </section>
    );
}