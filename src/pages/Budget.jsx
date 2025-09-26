// Budget.jsx
import React from "react";
import "./style.css";

const Budget = () => {
  return (
    <div style={{ margin: 0, backgroundColor: "#f0edca", minHeight: "100vh" }}>
      {/* Title */}
      <div className="header2">
          <h2>View Potential Budget</h2>
        
          <img src="/images/budget503020.png" width="500" alt="Budget Chart" className="responsive-img"/><br></br>

        
        <h3>The 50/30/20 Rule</h3>
        <p>
          The 50/30/20 rule is a simple budgeting guideline that
          helps people divide their income into three categories:
        </p>
        <ul style={{ listStyleType: "none", padding: 0, textAlign: "center" }}>

          <li><strong>50% for needs</strong> (rent, food, utilities, transportation)</li>
          <li><strong>30% for wants</strong> (entertainment, dining out, shopping)</li>
          <li><strong>20% for savings & debt repayment</strong> (emergency fund, retirement, paying off loans)</li>
        </ul>
        <br></br>

        <h3>Why It’s Popular</h3>
        <p>
          It’s considered a standard because it’s easy to remember, flexible, 
          and beginner-friendly. For young adults just starting out in the
          workforce, this rule can act as a roadmap—giving structure to money
          management without feeling overwhelming. It builds the habit of{" "}
          always saving a portion of your income while still
          allowing room for fun and lifestyle choices.
        </p>
        <br></br>
        <h3>Why It’s Good to Practice Early</h3>
        <ul style={{ listStyleType: "none", padding: 0, textAlign: "center" }}>

          <li><strong>Creates healthy habits:</strong> Learning to save and spend with intention now sets the foundation for long-term financial security.</li>
          <li><strong>Balances priorities:</strong> You’re not sacrificing everything for savings, but you’re also not overspending on wants.</li>
          <li><strong>Builds resilience:</strong> Putting aside 20% helps prepare for unexpected expenses and future goals like buying a car, traveling, or investing.</li>
        </ul>
        <br></br>

        <h3>Limitations & Realities</h3>
        <p>
          The 50/30/20 rule is a guideline, not a one-size-fits-all solution. 
          In reality, cost of living plays a huge role:
        </p>
        <ul>
          <li>
            In high-cost cities, rent alone can eat up{" "}
            40% or more of income, leaving less room for the
            “wants” or even savings categories.
          </li>
          <li>
            For those with student loans, medical expenses, or supporting family,
            percentages might need to be adjusted.
          </li>
        </ul>
        <p>
          That’s why it’s important to view 50/30/20 as a{" "}
          starting framework rather than a strict rule. The key
          takeaway is the practice of splitting money into needs, wants, and
          savings in a way that fits your lifestyle and circumstances.
        </p>
        <br />
        <p>I came up with a few other budget templates to reference depending on your financial situation:</p>

        <h3>The 70/10/20 Rule</h3><br></br>
        <img src="/images/budget701020.png" width="500" alt="Budget Chart" className="responsive-img"/><br></br>
        <p>
          If your essential expenses take up more than half of your income, 
          the 70/10/20 rule can be a better fit than the 50/30/20 rule.
        </p>
        <ul style={{ listStyleType: "none", padding: 0, textAlign: "center" }}>
          <li><strong>70% for Needs</strong> – rent, food, bills, and transportation.</li>
          <li><strong>10% for Wants</strong> – hobbies, shopping, entertainment.</li>
          <li><strong>20% for Savings & Debt</strong> – saving, investing, or paying off debt.</li>
        </ul>
        <p>
          This rule is helpful in high-cost areas since it accounts for bigger living expenses 
          while still keeping savings a priority of 20%.
        </p><br></br>
      
      
        <h3>The 20/30/50 Budget</h3><br></br>
        <img src="/images/budget203050.png" width="500" alt="Budget Chart" className="responsive-img"/><br></br>
        <p>
          If your needs only take up a small portion of your income (around 20% or less), 
          the 20/30/50 budget might be a smarter option than the traditional 50/30/20 rule. 
          This can happen if you live at home, split bills, or only have a car payment.
        </p>
        <ul style={{ listStyleType: "none", padding: 0, textAlign: "center" }}>
          <li><strong>20% for Needs</strong> – essentials like car payments, insurance, or groceries.</li>
          <li><strong>30% for Wants</strong> – lifestyle spending such as dining out, hobbies, and fun.</li>
          <li><strong>50% for Savings & Future Goals</strong> – building savings, investing, or paying off debt faster.</li>
        </ul>
        <p>
          This approach is great for young adults who don’t yet have heavy financial 
          responsibilities. It allows you to enjoy life while still building a strong 
          financial foundation for the future.
        </p><br></br>

        <h3>The 10/20/70 Budget</h3><br></br>
        <img src="/images/budget102070.png" width="500" alt="Budget Chart" className="responsive-img"/><br></br>
        <p>
      The 10/20/70 rule is a powerful strategy for young adults who have very few 
      living expenses—such as interns with living stipends, or those living at home. 
      Since your “needs” are minimal, this plan shifts the focus toward building 
      long-term security.
      </p>
      <ul style={{ listStyleType: "none", padding: 0, textAlign: "center" }}>
        <li><strong>10% for Needs</strong> – small essentials like gas, phone bills, or minor expenses.</li>
        <li><strong>20% for Wants</strong> – entertainment, hobbies, or discretionary spending.</li>
        <li><strong>70% for Savings & Investing</strong> – aggressively saving and investing to take advantage of 
            a time in life when major bills aren’t weighing you down.</li>
      </ul>
      <p>
        This method works because there’s rarely another stage in life when 
        expenses are this low. By maximizing savings now, you create financial 
        freedom and flexibility for the future, when bills and responsibilities 
        inevitably grow.
      </p><br></br><br></br>
    </div>
  </div>
  );
};

export default Budget;
