import React from 'react';
import privacyBanner from '../images/privacy-policy-banner.jpg';
import './PrivacyPolicy.css';

const AntiMoneyLaundering = () => {
  return (
    <div className="privacy-page">
      <section className="privacy-banner">
        <div className="privacy-banner-wrapper">
          <div className="banner-image" style={{ backgroundImage: `url(${privacyBanner})` }}>
            <div className="banner-overlay">
              <h1 className="banner-heading">AMPIRE FINANCE</h1>
            </div>
          </div>
          <div className="banner-content">
            <h2 className="banner-title">ANTI MONEY LAUNDERING POLICY</h2>
          </div>
        </div>
      </section>

      <section className="privacy-content">
        <div className="privacy-wrapper">
          <div className="privacy-text">
            <h3 className="section-heading">1. INTRODUCTION</h3>
            <p>
              Ampire Finance Private Limited ("Company") is committed to preventing money laundering and the financing of terrorism. This Anti-Money Laundering (AML) Policy is designed to comply with applicable laws and regulations, including the Prevention of Money Laundering Act, 2002 (PMLA), and the guidelines issued by the Reserve Bank of India (RBI) and Financial Intelligence Unit – India (FIU-IND).
            </p>

            <h3 className="section-heading">2. OBJECTIVES</h3>
            <p>The objectives of this AML Policy are:</p>
            <ul className="policy-list">
              <li>To prevent the Company from being used as a conduit for money laundering activities.</li>
              <li>To comply with all applicable AML laws and regulations.</li>
              <li>To implement a risk-based approach to customer due diligence (CDD).</li>
              <li>To establish robust monitoring, reporting, and record-keeping mechanisms.</li>
            </ul>

            <h3 className="section-heading">3. GOVERNANCE & RESPONSIBILITIES</h3>
            <ul className="policy-list">
              <li>The Board of Directors is responsible for oversight and approval of this AML Policy.</li>
              <li>The principal officer shall be responsible for implementing and monitoring AML measures.</li>
              <li>Employees shall receive periodic training on AML requirements.</li>
            </ul>

            <h3 className="section-heading">4. Principal Officer – Designation and Duties</h3>
            <p>
              The company has designated the Nodal Officer as the Principal Officer for due compliance with its AML measures. He / She will act as a central reference point in facilitating onward reporting of suspicious transactions and for playing an active role in the identification and assessment of potentially suspicious transactions. The duties of the Principal Officer will include monitoring the company's compliance with AML obligations and overseeing maintenance of AML records, communication and training for employees. The Principal Officer will ensure the filing of necessary reports with the Financial Intelligence Unit (FIU–IND). The Principal Officer is authorized to issue additional circulars and advisories to and seek information from the concerned officials for due compliance with AML measures from time to time.
            </p>
            <p>
              The company has provided the FIU with the contact information of the Principal Officer and will promptly notify FIU of any change in this information.
            </p>

            <h3 className="section-heading">5. Customer Due Diligence</h3>
            <p>
              At the time of opening an account the company will verify the identity records and current address(es) including permanent address(es) of the client, the nature of the business of the client and his financial status by scrupulously following the KYC norms. Adequate information to satisfactorily establish the identity of each new client and the purpose of the intended nature of the relationship should be obtained. KYC norms shall be followed while establishing the client relationship and may further be followed while carrying out transactions for the client or when there is doubt regarding the veracity or adequacy of previously obtained client identification data.
            </p>
            <p>
              Reliance would be placed on the documents as prescribed by the Reserve Bank of India for the opening of the Account as applicable from time to time. The account can be opened only after the completion of all the required documents and after due verification with originals. The concerned official of the company will put his signature with the stamp "verified with original" after due verification with the original documents on the copy thereof.
            </p>
            <p>Additionally, the following norms shall be observed:</p>
            <ul className="policy-list">
              <li><strong>i)</strong> No account will be opened in a fictitious, benami name or anonymous basis.</li>
              <li><strong>ii)</strong> Adhering to parameters developed to enable classification of clients into low, medium, and high risk.</li>
              <li><strong>iii)</strong> Documentation requirements and other information may be collected in respect of different classes of clients depending on the perceived risk and having regard to the requirements of the Prevention of Money Laundering Act, 2002 and the guidelines issued by RBI from time to time.</li>
              <li><strong>iv)</strong> The company shall consult the relevant authority in case the return of money that may be from suspicious trades is desired.</li>
              <li><strong>v)</strong> Any person other than the constituent can operate the account of the constituent only if he/she has been duly authorized by the constituents. In the case of a body corporate or other entities, accounts can be operated only by the authorized persons supported by necessary documents. It is further clarified that the transaction limits for the operation with the clients will be governed as per the Circular, Rules, Regulations and Byelaws of RBI and as per agreement(s) with the constituents. It is further reiterated that all payments should be received by Cheque/ RTGS/NEFT/IMPS, and all payments should be made through Cheque/ RTGS/NEFT/IMPS. Cash transactions are not allowed as per the direction of the RBI and the company shall comply with the same.</li>
              <li><strong>vi)</strong> Before opening an account, the Company will ensure that the identity of the client does not match with any person having a known criminal background or is not banned in any other manner, whether in terms of criminal or civil proceedings by any enforcement agency worldwide and may take a declaration to this effect from the prospective client.</li>
            </ul>
            <p>
              On failure by a prospective client to provide satisfactory evidence of identity, a new account shall not be opened, and the matter shall be reported to the higher authority.
            </p>
            <ul className="policy-list">
              <li><strong>vii)</strong> No accounts will be opened without acceptance of a copy of PAN Card as directed by RBI. The said PAN received will be verified from the Income Tax/NSDL website before the account is opened.</li>
              <li><strong>viii)</strong> Without diluting the above requirements, the personnel opening a new account may obtain other independent information to satisfactorily establish the identity of each new client and the purpose of the intended nature of the relationship.</li>
              <li><strong>ix)</strong> Records of all identification information shall be maintained for ten years after the account has been closed unless some inquiry/investigation is pending at that time for which retention for further period is directed by an agency/authority. Special care shall be taken while opening accounts of Clients of Special Category (CSC). Such clients include the following:
                <ul className="policy-list" style={{ marginTop: '12px' }}>
                  <li><strong>a.</strong> Non-resident clients</li>
                  <li><strong>b.</strong> High net worth clients</li>
                  <li><strong>c.</strong> Trust, Charities, NGOs and organizations receiving donations</li>
                  <li><strong>d.</strong> Companies having close family shareholdings or beneficial ownership</li>
                  <li><strong>e.</strong> Politically exposed persons (PEP) of foreign origin e.g. current/former heads of states, current/former senior high profile politicians, senior government/ judicial/ military, senior executives of state-owned corporations and connected persons (immediate family, close advisors and companies in which such individuals have interest or significant influence)</li>
                  <li><strong>f.</strong> Companies offering foreign exchange offerings.</li>
                  <li><strong>g.</strong> Clients in high risk countries (where existence / effectiveness of money laundering controls is suspected, where there is unusual banking secrecy, countries active in narcotics production, countries where corruption (as per transparency international corruption perception index) is highly prevalent, countries against which government sanctions are applied, countries reputed to be any of the following – havens / sponsors of international terrorism, offshore financial centers, tax havens, countries where fraud is highly prevalent.)</li>
                  <li><strong>h.</strong> Non-face to face clients</li>
                  <li><strong>i.</strong> Clients with dubious reputation as per public information available etc.</li>
                </ul>
                The above-mentioned list is only illustrative, and the company exercises independent judgment to ascertain whether new clients should be classified as CSC or not.
              </li>
              <li><strong>x)</strong> The Company shall duly comply with the KYC / client identification procedures that may be specified by RBI from time to time.</li>
              <li><strong>xi)</strong> The concerned officials should take extra caution in case of existing or potential Politically Exposed Persons (PEP). They may seek additional information and also take the help of publicly available information.</li>
              <li><strong>xii)</strong> No business relationships can be established with PEP without the permission of any of the Directors of the Company or the Principal Officer. Where a customer has been accepted and the customer or beneficial owner is subsequently found to be, or subsequently becomes a PEP, the approval from the above said officials is required to continue the business relationship.</li>
              <li><strong>xiii)</strong> The Officials of the Company may track the financial soundness of the clients and shall take reasonable measures to verify source of funds of clients identified as PEP.</li>
            </ul>

            <h3 className="section-heading">6. Maintenance of records</h3>
            <p>The Principal Officer shall ensure the maintenance of the following records:</p>
            <ul className="policy-list">
              <li>all cash transactions of the value of more than rupees ten lakhs or its equivalent in foreign currency;</li>
              <li>all series of cash transactions integrally connected to each other which have been valued below rupees ten lakhs or its equivalent in foreign currency where such series of transaction have taken place within a month;</li>
              <li>all cash transactions where forged or counterfeit currency notes or bank notes have been used as genuine and where any forgery of a valuable security has taken place;</li>
              <li>all suspicious transactions - Suspicious transaction means a transaction whether or not made in cash and including inter-alia, credits or debits into or from any non-monetary account such as demat account, security account etc. which, to a person acting in good faith gives rise to a reasonable ground of suspicion that it may involve the proceeds of crime; or appears to be made in circumstances of unusual or unjustified complexity; or appears to have no economic rationale or bonafide purpose.</li>
            </ul>
            <p>The records shall contain the following information:</p>
            <ul className="policy-list">
              <li>the nature of the transactions;</li>
              <li>the amount of the transaction and the currency in which it was denominated;</li>
              <li>the date on which the transaction was conducted; and</li>
              <li>the parties to the transaction.</li>
            </ul>
            <p>
              The Company shall also endeavor to maintain such records as are sufficient to permit reconstruction of individual transactions (including the amounts and types of currencies involved, if any) so as to provide, if necessary, evidence to the investigating agencies for prosecution of criminal behavior. For this purpose the company shall retain the documents as to:
            </p>
            <ul className="policy-list">
              <li><strong>a.</strong> the beneficial owner of the account;</li>
              <li><strong>b.</strong> the volume of the funds flowing through the account; and</li>
              <li><strong>c.</strong> for selected transactions:
                <ul className="policy-list" style={{ marginTop: '12px' }}>
                  <li>the origin of the funds;</li>
                  <li>the form in which the funds were offered or withdrawn, e.g. cash, cheques, etc.;</li>
                  <li>the identity of the person undertaking the transaction;</li>
                  <li>the destination of the funds;</li>
                  <li>the form of instruction and authority.</li>
                </ul>
              </li>
            </ul>
            <p>
              The Principal Officer shall ensure that all customer and transaction records and information are available on a timely basis to the competent investigating authorities. Where appropriate, he may consider retaining certain records, e.g. customer identification, account files, and business correspondence, for periods that may exceed that required under the RBI Act, Rules and Regulations framed there-under PMLA 2002, other relevant legislations, Rules and Regulations, bye-laws or circulars.
            </p>

            <h3 className="section-heading">7. Retention of Records</h3>
            <p>
              The records of the identity of clients is maintained and preserved for a period of ten years from the date of cessation of transactions between the client and the Company. In situations where the records relate to ongoing investigations or transactions that have been the subject of suspicious transaction reporting, they should be retained until it is confirmed that the case has been closed.
            </p>

            <h3 className="section-heading">8. Monitoring Accounts for Suspicious Activity</h3>
            <p>The following kinds of activities are to be treated as red flags and reported to the Principal Officer:</p>
            <ul className="policy-list">
              <li><strong>i.</strong> Clients whose identity verification seems difficult or clients who appear not to cooperate</li>
              <li><strong>ii.</strong> Where the source of the funds is not clear or not in keeping with clients apparent standing/business activity;</li>
              <li><strong>iii.</strong> Clients in high-risk jurisdictions or clients introduced by such clients or banks or affiliates based in high risk jurisdictions;</li>
              <li><strong>iv.</strong> Substantial increases in business without apparent cause;</li>
              <li><strong>v.</strong> Unusually large cash deposits made by an individual or business;</li>
              <li><strong>vi.</strong> Clients transferring large sums of money to or from overseas locations with instructions for payment in cash;</li>
              <li><strong>vii.</strong> Transfer of investment proceeds to apparently unrelated third parties;</li>
              <li><strong>viii.</strong> Unusual transactions by CSCs and businesses undertaken by shell corporations, offshore banks/financial services, businesses reported to be in the nature of export/import of small items.</li>
            </ul>
            <p>
              The above-mentioned list is only illustrative, and whether a particular transaction is suspicious or not will depend upon the background, details of the transactions and other facts and circumstances.
            </p>
            <p>
              When any functionary of the company detects any red flag, he or she will cause it to be further investigated for his/her satisfaction or report the same to the Principal Officer for further investigation and necessary action.
            </p>

            <h3 className="section-heading">9. Reporting to Financial Intelligence Unit – India</h3>
            <p>
              In terms to the PMLA rules, Principal Officer is required to report information relating to cash and suspicious transactions to the Director, Financial Intelligence Unit-India (FIU-IND) at the following address.
            </p>
            <p>
              <strong>Director, FIU-IND,</strong><br />
              Financial Intelligence Unit-India, 6th Floor, Hotel Samrat, Chankyapuri,<br />
              New Delhi – 110 021.<br />
              Website: <a href="http://fiuindia.gov.in" target="_blank" rel="noopener noreferrer" className="email-link">http://fiuindia.gov.in</a>
            </p>
            <h4 className="subsection-heading">For Cash Transaction Reporting</h4>
            <p>
              Dealings in Cash, if any, requiring reporting to the FIU IND will be done in the CTR format and in the manner and at intervals as prescribed by the FIU IND.
            </p>
            <h4 className="subsection-heading">Procedure for Suspicious Transactions Reporting</h4>
            <p>
              The staff at operating terminal shall be adequately trained with PMLA requirements and reporting suspicious transaction to Principal Officer. The Principal Officer will make a note of suspicion transaction that have not been explained to his satisfaction and thereafter report the same to the FIU IND within the required deadlines.
            </p>
            <p>
              Where a client aborts/abandons a suspicious transaction on being asked some information by the company officials, the matter shall be reported to FIU in the STR irrespective of the amount by the Principal Officer. The Principal Officer will not base the decision on whether to file a STR solely on whether the transaction falls above a set threshold. The Principal Officer will file a STR and notify law enforcement of all transactions that raise an identifiable suspicion of criminal or terrorist corrupt activities.
            </p>
            <p>
              The Company will not notify any person involved in the transaction that the transaction has been reported, except as permitted by the PML Act and Rules thereof.
            </p>
            <p>
              Utmost confidentiality shall be maintained in filing of CTR and STR to FIU-IND. The reports may be transmitted by speed/registered post/fax at the notified address.
            </p>
            <p>
              No nil reporting needs to be made to FIU-IND in case there are no cash/suspicious transactions to be reported. The Company shall not put any restrictions on operations in the accounts where an STR has been made. The Company and its directors, officers and employees (permanent and temporary) shall be prohibited from disclosing ("tipping off") the fact that a STR or related information is being reported or provided to the FIU-IND. It should be ensured that there is no tipping off to the client at any level. The company will create and maintain STRs and CTRs and relevant documentation on customer identity and verification and will maintain STRs and their accompanying documentation for such period as prescribed from time to time.
            </p>

            <div className="effective-date">
              <p><strong>Document Reference: AFPL_Anti-Money-Laundering-Policy_FEB2025_SR010</strong></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AntiMoneyLaundering;
