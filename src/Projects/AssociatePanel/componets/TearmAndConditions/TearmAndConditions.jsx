import React from 'react';
import './TermAndConditions.css'; // Custom styles (if any)

const TermsAndConditions = () => {
  return (
    <div className="main-wrapper">
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="page-header">
                <div className="row align-items-center">
                  <div className="col-12 text-center my-5">
                    <h1 className="page-title">Terms & Conditions</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <p>
                Between Real Estate Broker and RAV Global Solutions Pvt. Ltd.
                By agreeing to these terms and conditions, the Real Estate Broker (hereinafter referred to as "Broker") acknowledges and agrees to the following clauses set forth by RAV Global Solutions Pvt. Ltd. (hereinafter referred to as "Company") for the promotion and sale of real estate projects:
              </p>

              <ol className="condition-ol">
                <li>
                  <b>Commission on Unit Cancellation</b> <br />
                  If a unit sale is cancelled, any commission previously paid to the Broker will be deducted. The Broker shall promptly refund the deducted commission amount to the Company.
                </li>
                <li>
                  <b>Accurate Information and No False Promises</b> <br />
                  The Broker shall not provide misleading information, make false promises, or misrepresent any project details to potential clients. All information shared must align with the details provided by the Company.
                </li>
                <li>
                  <b>Confidentiality</b> <br />
                  The Broker agrees to keep confidential all proprietary information received from the Company, including client details, project plans, pricing structures, and marketing strategies. Disclosure of such information to unauthorized parties is strictly prohibited.
                </li>
                <li>
                  <b>Non-Engagement in Activities Against the Company</b> <br />
                  The Broker shall not engage in any activities, communications, or practices that are detrimental to the Company's reputation, clients, or business interests.
                </li>
                <li>
                  <b>Restriction on Document Publishing</b> <br />
                  The Broker shall not create, modify, or distribute any new documents, promotional materials, or marketing content related to the Company’s projects without prior written approval.
                </li>
                <li>
                  <b>Company’s Right to Termination</b> <br />
                  The Company reserves the right to terminate the Broker's engagement at any time, with or without cause, especially if the Broker violates any of the terms of this agreement.
                </li>
                <li>
                  <b>Compliance with Laws and Regulations</b> <br />
                  The Broker shall comply with all applicable laws, regulations, and ethical standards governing real estate practices, including RERA (Real Estate Regulation and Development Act) guidelines and any other relevant local or national legislation.
                </li>
                <li>
                  <b>Professional Conduct</b> <br />
                  The Broker shall maintain professional behavior while interacting with clients, other brokers, and Company representatives. Unethical behavior or misconduct will lead to termination of the agreement.
                </li>
                <li>
                  <b>Client Privacy</b> <br />
                  The Broker shall not misuse or share client information for personal benefit or with any third party not authorized by the Company.
                </li>
                <li>
                  <b>Use of Company Branding</b> <br />
                  Any use of the Company’s logos, trademarks, or branding elements must be pre-approved in writing by the Company.
                </li>
                <li>
                  <b>Conflict of Interest</b> <br />
                  The Broker shall avoid any conflict of interest that could adversely affect the Company. If such a situation arises, the Broker must immediately inform the Company.
                </li>
                <li>
                  <b>Indemnification</b> <br />
                  The Broker agrees to indemnify and hold the Company harmless from any legal claims, losses, or damages arising from the Broker’s actions, negligence, or breach of these terms.
                </li>
                <li>
                  <b>Reporting and Transparency</b> <br />
                  The Broker shall provide regular updates and accurate reports on client interactions, leads generated, and sales progress as required by the Company.
                </li>
                <li>
                  <b>No Exclusivity</b> <br />
                  This agreement does not create an exclusive relationship between the Broker and the Company. The Company may engage with other brokers simultaneously.
                </li>
                <li>
                  <b>Amendments to Terms</b> <br />
                  The Company reserves the right to modify these terms and conditions at any time. Brokers will be notified of any updates, and continued engagement signifies acceptance of the new terms.
                </li>
                <li style={{
                  // fontWeight: 'bold',
                  // backgroundColor: '#f9f9f9',
                  // padding: '10px',
                  // // borderLeft: '4px solid black'
                }}>
                  Declaration and Acceptance: <br />
                  By clicking "I Agree", the Broker confirms that they have read, understood, and agreed to comply with the above terms and conditions.
                </li>
              </ol>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
