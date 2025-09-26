// Goals.jsx
import React from "react";
import "./style.css";

const Goals = () => {
  return (
    <div style={{ margin: 0, backgroundColor: "#f0edca", minHeight: "100vh" }}>
      {/* Title */}
      <div className="header2">
        <h2>Goals & Rewards</h2>
            <p>
              The point system tracks your progress as you learn more about personal finance. 
              You earn points by asking questions, completing quizzes, and staying engaged with Finance Bot.
              Each new level represents stronger financial knowledge and better money habits. The progress bar 
              shows how close you are to reaching the next milestone.
            </p>
          <img src="/images/Point System.png" width="600" alt="Points System" className="responsive-img"/>
          <h3>Point System</h3><br /><br />

            <p>
            Badges celebrate your financial learning achievements. Unlike levels, which update automatically, 
            badges are collected and kept permanently as trophies. Each badge highlights a key milestone:
            Badges are displayed alongside your profile so you can see your journey at a glance.
            </p>
          <img src="/images/Badges.png" width="600" alt="Badge Chart" className="responsive-img"/>
                     <h3>Badge Chart</h3><br /><br />
      </div>  
    </div>
  );
};

export default Goals;

