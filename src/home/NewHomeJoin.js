import * as React from "react";
import { Link } from "gatsby";

export default function NewHomeJoin() {
  return (
    <section className="home-learn-more">
        <div className="home-learn-more-content">
            <h2>Want to Learn More?</h2>
            <p>Check out our Teams and Projects to learn more about our work!</p>
            <div className="home-learn-more-buttons">
                <Link to="/new_teamspage" className="home-learn-more-btn">
                    Teams
                </Link>
                <Link to="/new_projects" className="home-learn-more-btn">
                    Projects
                </Link>
            </div>
        </div>
    </section>
  );
}