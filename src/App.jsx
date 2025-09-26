import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Goals from "./pages/Goals";
import Budget from "./pages/Budget";
import Education from "./pages/Education";
import FinanceBot from "./FinanceBot"; // 

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Header */}
        <header className="header">
          <h1>Cash Compass</h1>
          <img
            src="/images/LOGOS-removebg-preview.png"
            width="200"
            height="185"
            alt="Logo"
          />
                <div className="header2">
            <p className="description">
              Are you tired of feeling uncertain about your finances?
              <br />
              <br />
              Do you wish you had the tools to make smarter money decisions?
              <br />
              <br />
              Here to help our youth better manage their money.
              <br />
              <br />
              Know where your money goes with Cash Compass, an AI-powered financial companion built to empower young adults.
              <br /><br />
              With our automation bot, you’ll gain personalized guidance on budgeting, saving,  
              credit, and investing—so you can build healthy financial habits and plan for long-term success.  
              <br /><br /><br />
            </p>
          </div>
        </header>

        {/* Menu */}
        <div className="menu-container">
          <div className="dropdown-menu">
            <Link to="/budget"><button>View Potential Budget</button></Link>
            <Link to="/goals"><button>Goals and Reward System</button></Link>
            <Link to="/education"><button>Educational Links</button></Link>
          </div>
        </div>

        {/* Page Content */}
        <main>
          <Routes>
            <Route path="/budget" element={<Budget />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/education" element={<Education />} />
          </Routes>
        </main>

        {/* FinanceBot fixed at bottom center */}
        <div className="chatbot-container">
          <FinanceBot />
        </div>
      </div>
    </Router>
  );
}

export default App;
