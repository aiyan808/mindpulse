import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE</h4>
                <h5>Dhemaji Engineering College</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology in Computer Science and Engineering.
              12th AHSEC (First Division), 10th SEBA (First Division).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Intern</h4>
                <h5>Prodigy Infotech</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built responsive UI and improved UX. Gained hands-on experience with
              modern HTML, CSS, and JavaScript to deliver interactive user flows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Industrial Intern</h4>
                <h5>TechCreative Solitude</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Worked on Electronics Shop Stock Management System, implementing inventory
              tracking and functional front-end components.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
