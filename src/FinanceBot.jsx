// src/FinanceEduBot.jsx
import React, { useState, useEffect } from "react";
import "./FinanceBot.css"; // import styles for chat UI

const FinanceBot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I’m Finance Bot 🤖. Ask me about financial topics like budgeting, credit, investing, and saving. You can also type 'quiz' to test your knowledge!"
    }
  ]);
  
  const [input, setInput] = useState("");
  const [points, setPoints] = useState(() => Number(localStorage.getItem("points")) || 0);
  const [quiz, setQuiz] = useState(null);
  const [level, setLevel] = useState("Beginner");
  const [badges, setBadges] = useState([]);
  const [streak, setStreak] = useState(() => Number(localStorage.getItem("streak")) || 0);
  const [lastActive, setLastActive] = useState(() => localStorage.getItem("lastActive") || null);

  // Track daily streaks
useEffect(() => {
  const today = new Date().toDateString();
  const storedLastActive = localStorage.getItem("lastActive");

  if (storedLastActive !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let newStreak = 1;
    if (storedLastActive === yesterday.toDateString()) {
      newStreak = streak + 1;
      setPoints(prev => prev + 5); // streak bonus
    }

    setStreak(newStreak);
    setLastActive(today);
    localStorage.setItem("lastActive", today);
  }
}, [streak]);



  useEffect(() => {
  setLevel(getLevelFromPoints(points));
  }, [points]);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("points", points);
    localStorage.setItem("streak", streak);
    if (lastActive) localStorage.setItem("lastActive", lastActive);
  }, [points, streak, lastActive]);

 const lessons = {
  budgeting: "Budgeting is the process of creating a plan to manage your income and expenses. It helps you control spending, prioritize needs and wants, and work toward financial goals without going into debt.",
  credit: "Credit represents your ability to borrow money and pay it back responsibly. A credit score is a measure of your borrowing history and repayment habits, which lenders use to decide loan approvals and interest rates.",
  investing: "Investing is committing money to assets like stocks, bonds, or funds with the expectation of growth or income over time. It involves risk, but also the potential for building long-term wealth.",
  saving: "Saving is the act of setting aside a portion of your income for short-term needs, emergencies, or future goals. Unlike investing, savings are usually low-risk, liquid, and easily accessible.",
  debt: "Debt is money you borrow and must repay, often with interest. Managing debt wisely means borrowing only what you can afford and making timely payments to avoid financial stress.",
  interest: "Interest is the cost of borrowing money or the reward for saving or investing money. For borrowers, it’s an added expense; for savers and investors, it’s potential earnings.",
  income: "Income is the money you earn from work, investments, or other sources. Managing income effectively means balancing spending, saving, and investing to reach financial stability.",
  expenses: "Expenses are the costs of goods and services you pay for, such as rent, food, and transportation. Tracking expenses helps prevent overspending and supports smarter budgeting.",
  assets: "Assets are things of value you own, such as cash, property, or investments. Building assets is key to long-term financial security and wealth.",
  liabilities: "Liabilities are financial obligations or debts you owe to others. Keeping liabilities low compared to assets improves financial health.",
  insurance: "Insurance is protection against financial loss. By paying premiums, you reduce the risk of large expenses from emergencies like accidents, illness, or damage.",
  retirement: "Retirement planning means saving and investing now to support yourself when you stop working. The earlier you start, the more time your money has to grow."
};

// Synonyms for better matching
const keywords = {
  budgeting: ["budget", "budgets", "budgeting"],
  credit: ["credit", "credits"],
  investing: ["invest", "invests", "investing", "investment", "investments"],
  saving: ["save", "saves", "saved", "saving"],
  debt: ["debt", "debts", "borrow", "loan", "loans"],
  interest: ["interest", "interests", "apr", "rate", "rates"],
  income: ["income", "earn", "earns", "earning", "salary", "wages"],
  expenses: ["expense", "expenses", "spend", "spending", "cost", "costs"],
  assets: ["asset", "assets", "property", "equity"],
  liabilities: ["liability", "liabilities", "debt", "obligation"],
  insurance: ["insurance", "insured", "policy", "premiums"],
  retirement: ["retire", "retirement", "401k", "pension", "ira"]
};

  const quizQuestions = [
    {
      q: "What's a good rule for an emergency fund?",
      options: [
        "A) 1 week of expenses",
        "B) 1 month of expenses",
        "C) 3-6 months of expenses",
        "D) 2 years of expenses"
      ],
      a: "C"
    },
    {
      q: "Does paying credit card bills on time help your credit score?",
      options: ["A) No", "B) Yes", "C) Sometimes", "D) Only for large amounts"],
      a: "B"
    },
    {
      q: "What does diversification mean in investing?",
      options: [
        "A) Putting all money in one stock",
        "B) Keeping money in cash only",
        "C) Spreading investments",
        "D) Only investing in real estate"
      ],
      a: "C"
    },
    {
      q: "What is the 50/30/20 rule for budgeting?",
      options: [
        "A) 50% needs, 30% wants, 20% savings/debt",
        "B) 50% savings, 30% needs, 20% wants",
        "C) 50% wants, 30% savings, 20% needs",
        "D) 20% needs, 30% savings, 50% wants"
      ],
      a: "A"
    },
    {
      q: "What is a 'bear market'?",
      options: [
        "A) A period of rising stock prices",
        "B) A period of stable stock prices",
        "C) A prolonged period of declining stock prices",
        "D) A nickname for Wall Street"
      ],
      a: "C"
    },
    {
      q: "What's the difference between a credit card and a debit card?",
      options: [
        "A) Both use borrowed money",
        "B) Credit uses borrowed money, debit uses your own money",
        "C) Debit has higher interest rates",
        "D) They are the same"
      ],
      a: "B"
    },
    {
      q: "What is compound interest?",
      options: [
        "A) Interest only on the initial principal",
        "B) Interest earned on both the principal and accumulated interest",
        "C) Interest that decreases over time",
        "D) A flat one-time fee"
      ],
      a: "B"
    },
    {
      q: "True or false: A high credit utilization ratio is good for your credit score.",
      options: ["A) True", "B) False"],
      a: "B"
    },
    {
      q: "What is a stock?",
      options: [
        "A) A loan to a company",
        "B) A share of ownership in a company",
        "C) A type of bond",
        "D) A savings account"
      ],
      a: "B"
    },
    {
      q: "What is a bond?",
      options: [
        "A) Ownership in a company",
        "B) A loan made by an investor to a borrower",
        "C) A government tax",
        "D) A type of stock"
      ],
      a: "B"
    },
    {
      q: "What is the primary benefit of a Roth IRA?",
      options: [
        "A) Tax-free withdrawals in retirement",
        "B) No contribution limits",
        "C) Employer matches contributions",
        "D) Withdraw anytime without penalty"
      ],
      a: "A"
    },
    {
      q: "What is the 'Rule of 72' used for?",
      options: [
        "A) Estimating investment risk",
        "B) Estimating how long it takes for an investment to double",
        "C) Calculating taxes",
        "D) Determining retirement age"
      ],
      a: "B"
    },
    {
      q: "What is an index fund?",
      options: [
        "A) A savings account",
        "B) A mutual fund that tracks a specific index",
        "C) A type of government bond",
        "D) An individual stock"
      ],
      a: "B"
    },
    {
      q: "What is the purpose of a credit report?",
      options: [
        "A) To calculate taxes",
        "B) A detailed summary of an individual's credit history",
        "C) To show investment returns",
        "D) To track savings accounts"
      ],
      a: "B"
    },
    {
      q: "What is the term for a tax-advantaged retirement plan offered by an employer?",
      options: ["A) IRA", "B) 529 Plan", "C) 401(k)", "D) HSA"],
      a: "C"
    },
    {
      q: "What is an asset?",
      options: [
        "A) A liability",
        "B) Something of value that can be converted into cash",
        "C) A loan you owe",
        "D) A monthly bill"
      ],
      a: "B"
    },
    {
      q: "What is a 'bull market'?",
      options: [
        "A) A prolonged period of rising stock prices",
        "B) A period of declining stock prices",
        "C) A flat market with no growth",
        "D) A type of bond"
      ],
      a: "A"
    },
    {
      q: "What is the concept of 'pay yourself first'?",
      options: [
        "A) Paying bills before saving",
        "B) Spending on wants before needs",
        "C) Saving money before paying other expenses",
        "D) Paying off debt last"
      ],
      a: "C"
    }
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);

    let botReply = "I’m not sure about that, try asking about budgeting, credit, investing, or saving.";

    // Define point values in one place for consistency
    const POINTS = {
      quizCorrect: 10,
      dailyLogin: 5,
      };

    const updateLevelAndBadges = (newPoints) => {
      setLevel(getLevelFromPoints(newPoints));   
      checkForNewBadges(newPoints);
    };


    if (quiz) {
      // Quiz mode: check case-insensitive
      if (input.trim().toUpperCase() === quiz.a.toUpperCase()) {
        botReply = "✅ Correct! You earn 10 points!";
        const newPoints = points + 10;
        setPoints(newPoints);
        updateLevelAndBadges(newPoints);
      } 
      else {
        const correctOption = quiz.options.find(opt => opt.startsWith(quiz.a));
        botReply = `❌ Not quite. The correct answer was ${quiz.a}) ${correctOption.slice(3)}`;
      }
      setQuiz(null);

    } else if (input.toLowerCase() === "quiz") {
      const q = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
      setQuiz(q);
      botReply = `📝 Quiz: ${q.q}\n${q.options.join("\n")}`;

    } else {
      // Synonym-based matching
      const lowerInput = input.toLowerCase();
      Object.keys(keywords).forEach(topic => {
        if (keywords[topic].some(word => lowerInput.includes(word))) {
          botReply = lessons[topic];
        }
      });
    }

    setMessages(prev => [...prev, { sender: "bot", text: botReply }]);
    setInput("");
  };


  // Function to update level based on points
  const getLevelFromPoints = (pts) => {
    if (pts <= 55) return "Beginner";
    if (pts <= 105) return "Intermediate";
    if (pts <= 155) return "Advanced";
    return "Pro";
  };


  const checkForNewBadges = (newPoints) => {

    let newBadges = [];

    if (newPoints >= 1 && !badges.includes("🏅 Saver")) {
      newBadges.push("🏅 Saver");
    }
    if (newPoints >= 50 && !badges.includes("💰 Credit Champ")) {
      newBadges.push("💰 Credit Champ");
    }
    if (newPoints >= 100 && !badges.includes("📈 Wealth Builder")) {
      newBadges.push("📈 Wealth Builder");
    }
    if (newPoints >= 150 && !badges.includes("🎯 Strategist")) {
      newBadges.push("🎯 Strategist");
    }
    if (newPoints >= 200 && !badges.includes("👑 Mastered Finances")) {
      newBadges.push("👑 Mastered Finances");
    }

    if (newBadges.length > 0) {
      setBadges((prev) => [...prev, ...newBadges]);
    }
  };


  // Add points and update state
  const addPoints = (amount) => {
    setPoints((prev) => {
      const newPoints = prev + amount;
      setLevel(getLevelFromPoints(newPoints));   // ✅ use getLevelFromPoints
      checkForNewBadges(newPoints);
      return newPoints;
    });
  };


  const progressPercent =
    level === "Beginner"
      ? (points / 55) * 100
      : level === "Intermediate"
      ? ((points - 55) / (105 - 55)) * 100
      : level === "Advanced"
      ? ((points - 105) / (155 - 105)) * 100
      : 100;



  return (
     <div id="FinanceBot">
      <h1>💸 Finance Bot</h1>
      <p className="finance-status">
        Points: {points} | Level: {level} | 🔥 Streak: {streak} days
      </p>

      <p className="badges-label">
      <div className="badges-display">
        {badges.map((badge, idx) => (
          <em key={idx} className="badges-icon">{badge}</em>
        ))}
      </div>
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>
      <p>{Math.round(progressPercent)}%</p><br></br><br></br>


      <div className="border p-2 w-80 h-64 overflow-y-auto mb-2 rounded-lg">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`my-1 ${msg.sender === "bot" ? "text-blue-600" : "text-gray-800"}`}
          >
            <b>{msg.sender === "bot" ? "Finance Bot" : "You"}:</b> {msg.text}
          </div>
        ))}
      </div>

      <div className="flex w-80">
        <input
          className="border flex-grow p-2 rounded-l-lg"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="lauch"
        >
          launch
        </button>
      </div>
    </div>
  );
};

export default FinanceBot;
