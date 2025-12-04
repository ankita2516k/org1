import Sidebar from "../components/Sidebar_o";
import Navbar from "../components/Navbar_o";
import "./FeedbackRatings_o.css";

export default function FeedbackRatings() {
  return (
    <>
      <Sidebar />
      <Navbar />

      <div className="page-content feedback-page">

        <h2 className="title-main">Event Feedback & Ratings</h2>
        <p className="subtitle-text">
          View student reviews, event ratings and overall feedback insights to
          evaluate event performance and plan improvements.
        </p>

        {/* Rating Summary */}
        <div className="rating-summary card">
          <div className="rating-left">
            <h1 className="rating-number">4.6</h1>
            <div className="rating-stars">⭐⭐⭐⭐⭐</div>
            <p className="rating-total">Based on 125 reviews</p>
          </div>

          <div className="rating-bars">
            <div className="bar-row">
              <span>5 ★</span>
              <div className="bar"><div className="fill" style={{ width: "80%" }}></div></div>
              <span>100</span>
            </div>

            <div className="bar-row">
              <span>4 ★</span>
              <div className="bar"><div className="fill" style={{ width: "60%" }}></div></div>
              <span>20</span>
            </div>

            <div className="bar-row">
              <span>3 ★</span>
              <div className="bar"><div className="fill" style={{ width: "30%" }}></div></div>
              <span>5</span>
            </div>

            <div className="bar-row">
              <span>2 ★</span>
              <div className="bar"><div className="fill" style={{ width: "10%" }}></div></div>
              <span>2</span>
            </div>

            <div className="bar-row">
              <span>1 ★</span>
              <div className="bar"><div className="fill" style={{ width: "5%" }}></div></div>
              <span>1</span>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <h3 className="feedback-title">Student Reviews</h3>

        <div className="feedback-list">

          <div className="feedback-card card">
            <img src="https://i.pravatar.cc/40?img=1" className="profile-pic" />
            <div className="feedback-content">
              <h4>Alice Johnson</h4>
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>
                Amazing event! The organization was flawless, and I loved the tech
                showcase section. Looking forward to next year!
              </p>
            </div>
          </div>

          <div className="feedback-card card">
            <img src="https://i.pravatar.cc/40?img=2" className="profile-pic" />
            <div className="feedback-content">
              <h4>Bob Williams</h4>
              <div className="stars">⭐⭐⭐⭐</div>
              <p>
                Great experience overall. I enjoyed the coding challenges, but more
                workshops would have been even better.
              </p>
            </div>
          </div>

          <div className="feedback-card card">
            <img src="https://i.pravatar.cc/40?img=3" className="profile-pic" />
            <div className="feedback-content">
              <h4>Diana Prince</h4>
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>
                Wonderful event! The cultural performances were fantastic and very
                well coordinated.
              </p>
            </div>
          </div>

          <div className="feedback-card card">
            <img src="https://i.pravatar.cc/40?img=4" className="profile-pic" />
            <div className="feedback-content">
              <h4>Frank White</h4>
              <div className="stars">⭐⭐⭐</div>
              <p>
                Good event, but the registration lines were too long. Please improve
                the check-in process.
              </p>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}
