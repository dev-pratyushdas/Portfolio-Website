import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Building <span>→</span>
          <br /> still developing
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Event & student initiative</h4>
                <h5>College activities</h5>
              </div>
              <h3>Active</h3>
            </div>
            <p>
              I enjoy organizing and participating in events that bring people
              together, create momentum, and help ideas move from conversations
              into action.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Leadership & collaboration</h4>
                <h5>Learning by building</h5>
              </div>
              <h3>Ongoing</h3>
            </div>
            <p>
              My work is shaped by initiative, collaboration, and a hands-on
              mindset. I like learning in public, sharing what I build, and
              improving through feedback.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Product thinking</h4>
                <h5>Entrepreneurial mindset</h5>
              </div>
              <h3>Now</h3>
            </div>
            <p>
              I’m focused on understanding problems deeply, experimenting with
              practical solutions, and building prototypes that can turn into
              useful experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
