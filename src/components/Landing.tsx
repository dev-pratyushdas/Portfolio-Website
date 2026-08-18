import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="brand-mark" aria-label="Pratyush Das logo">
            <span>PD</span>
          </div>
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              PRATYUSH
              <br />
              <span>DAS</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Data Science • Technology • Analytics • Entrepreneurship</h3>
            <p className="landing-tagline">
              Building things that solve problems, not just projects that fill
              resumes.
            </p>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
