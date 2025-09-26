// Education.jsx
import React from "react";
import "./style.css";

const Education = () => {
  return (
    <div style={{ margin: 0, backgroundColor: "#f0edca", minHeight: "100vh" }}>
      {/* Title */}
      <div className="header2">
        <h2>View Educational Links</h2>

        <p className="education">
          As we young adults transition from college to the workforce, many of us start 
          earning more money than we’ve ever managed before—sometimes even seeing a comma 
          in our paycheck for the first time. While that can feel exciting, it’s also the 
          perfect time to build healthy financial habits. The key is simple: as we earn more, 
          we should also save more.
          <br /><br />
          But before saving, it’s important to ask: what are we saving for? <br />
          Here are three essential categories to guide your financial plan:
          <br />
        </p>

        <h3>Sinking Funds</h3>
        <p className="education">
          A sinking fund is a dedicated savings account for specific, planned expenses like vacations or an expensive gift, 
          allowing you to save up for them over time rather than relying on debt or dipping into emergency funds. 
          I recommend a High Yields Saving Account (HYSA), however, for easy access you can keep it in a regular savings account.
        </p>

        <h3>Emergency Fund</h3>
        <p className="education">
          An emergency fund is a savings buffer for unexpected financialexpenses, or income loss.
          Aim to save 3-6 months' worth of living expenses in an easily accessible account.
          This fund acts as your financial safety net, keeping you secure when life throws surprises your way.
          This should be kept in an HYSA.
        </p>

        <h3>Long-Term Investments</h3>
        <p className="education">
          Long-term investments are assets held with the intention of generating returns over an extended period, typically more than three years. 
          These investments are characterized by a longer time horizon, allowing for potential growth and the benefits of compounding returns.
          Examples include stocks, real estate, and retirement accounts like 401(k)s and Roth IRAs.
          This may be kept in a brokerage account or retirement account.
        </p>
        

        <p className="education">
          Visit these links to learn more about your finances:
        </p>

         <p className="education">BUDGET</p>
        <a
          className="link"
          href="https://www.nerdwallet.com/article/finance/budget-worksheet"
          target="_blank"
          rel="noopener noreferrer"
        >
          Budget Template and Tips For Getting Started by Lauren Schwahn 
        </a>
        <br />


         <p className="education">CREDIT</p>
        <a
          className="link"
          href="https://www.nerdwallet.com/article/finance/great-credit-powerful-tool"
          target="_blank"
          rel="noopener noreferrer"
        >
          Great Credit Is a Powerful Financial Tool — Here's How to Build It
        </a>

        <br />
        <p className="education">SAVE</p>
        <a
          className="link"
          href="https://www.nerdwallet.com/m/banking/standout-online-savings-accounts-2?utm_source=goog&utm_medium=cpc&utm_campaign=bk_mktg_paid_010123_savings_hysa&utm_content=ta&mktg_place=kwd-3646362635-9012578-g--c&gad_source=1&gad_campaignid=18872027969&gbraid=0AAAAADNEjT3O0lK4cqiQ8ZQ_Yb1_D212G&gclid=Cj0KCQjw5c_FBhDJARIsAIcmHK_8pExzgQFG_PabLWQuFv4AS-MTkPYc5zhfJWnBLfE7wKQ-yhF4U60aAgGHEALw_wcB"
          target="_blank"
          rel="noopener noreferrer"
        >
          Check Out Some of the top High-Yield Savings Accounts 
        </a>
        <br />
        
        <p className="education">INVEST</p>
        <a
          className="link"
          href="https://www.nerdwallet.com/article/investing/how-to-start-investing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Managing Your Wealth
        </a>
        <a href="files/investment.exe" download className="link">My Investment Calculator</a>
        <br />
        <br />
        <br />
      </div>
    </div>
  );
};

export default Education;
