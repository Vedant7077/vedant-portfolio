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
                <h4>Cloud Computing Intern</h4>
                <h5>Reliance Industries</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Gained hands-on experience in cloud computing, focusing on
              deployment strategies and scalable infrastructure solutions.
              Collaborated to optimize cloud workflows, evaluated and tested
              cloud-based solutions for reliability in enterprise environments.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Developer Intern</h4>
                <h5>FyreGig</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Built and maintained multiple REST APIs using Django & MongoDB to
              support core product functionalities. Integrated backend APIs into
              the company's main website, optimized database queries and API
              responses, and collaborated in an agile workflow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
