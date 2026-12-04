// Hawkma prototype data, Insurance Authority edition. The app reads window.HAWKMA_DATA once at load.
// Company, people, statuses, documents and dates are MOCK. Rule excerpts are the official English text of:
//   Insurtech Rules (قواعد التقنية المالية التأمينية), issued by SAMA Governor's decision 1/S/445 dated 08/01/1445H, published on ia.gov.sa
//   Implementing Regulations of the Cooperative Insurance Companies Control Law, Minister of Finance resolution 1/596 dated 01/03/1425H
// "SAMA" appears in excerpts because it is the issuer named in the source text.
(function () {
  const TODAY = '03 Dec 2026';
  const users = {
    Rand: { initials: 'RA', name: 'Rand Al-Kharashi', role: 'Head of Compliance' },
    Faisal: { initials: 'FA', name: 'Faisal', role: 'CEO' },
    Sara: { initials: 'SA', name: 'Sara', role: 'Finance' },
    Omar: { initials: 'OM', name: 'Omar', role: 'CTO' },
    Noura: { initials: 'NO', name: 'Noura', role: 'Operations' },
  };

  const RULES = 'Insurtech Rules';
  const IMPL = 'Implementing Regulations';
  const srcOf = (ref) => ref.startsWith('Insurtech') ? RULES : IMPL;

  const O = (id, title, ref, category, stage, owner, deadline, evidence, risk, status, excerpt, why, procedure, extra) =>
    Object.assign({ id, title, reg: 'IA', src: srcOf(ref), ref, category, stage, owner, deadline, evidence, risk, status, excerpt, why, procedure, freq: stage === 'Ongoing' ? 'Quarterly' : 'Once',
      log: [
        { when: '14 Oct 2026', who: 'Hawkma', what: `Extracted from ${srcOf(ref)} baseline (${ref})` },
        { when: '16 Oct 2026', who: 'Rand Al-Kharashi', what: `Owner assigned: ${users[owner].name}` },
        ...(status !== 'Pending sign-off' ? [{ when: '17 Oct 2026', who: 'Rand Al-Kharashi', what: 'Approved obligation' }] : []),
        ...(evidence.length ? [{ when: '12 Nov 2026', who: users[owner].name, what: `Evidence linked (${evidence.length})` }] : []),
      ] }, extra || {});

  const A5 = 'For the purpose of practicing the Insurtech Activities, the Insurtech Company must comply with the following: ';
  const A54 = 'Upon obtaining the initial license, the Insurtech Company shall: ';
  const A6 = 'The Insurtech Company shall develop and operate its Electronic Platform, and shall develop standard technological interfaces to ensure the following: ';
  const A9 = 'The Insurtech Company shall: ';
  const A12 = 'The Insurtech Company shall: ';
  const MONTHLY = { freq: 'Monthly' };
  const ANNUAL = { freq: 'Annually' };

  const obligations = [
    // ---- Article 1: compliance with named laws
    O('OB-001', 'Map and comply with every law named in Article 1', 'Insurtech Rules Art. 1', 'Licensing', 'Application', 'Rand', '31 Dec 2026', ['D02'], 'Medium', 'In progress',
      'The Insurtech Company shall comply with the Saudi Central Bank Law, the Cooperative Insurance Companies Control Law and its Implementing Regulation, the Anti-Money Laundering Law and its Implementing Regulation, the Law on Combating Terrorist Crimes and its Financing and its Implementing Regulations, and the Anti-Money Laundering and Counter-Terrorism Financing (AML/CTF) Guide issued by SAMA, the Electronic Transactions Law and its Implementing Regulation, the Anti-Cyber Crime Law, complying with requirements related to information security, Personal Data Protection Law, along with the Instructions issued by SAMA related to the Insurtech Activities, Financial Consumer Protection Principles and Rules, and any relevant laws and regulations.',
      'Applies to every Insurtech Company. Article 1 pulls nine further instruments into scope. The Personal Data Protection Law and AML/CTF mappings are complete; the Electronic Transactions Law and Anti-Cyber Crime Law mappings are in draft.',
      [['List every instrument named in Article 1', true], ['Map PDPL and AML/CTF obligations', true], ['Map Electronic Transactions Law and Anti-Cyber Crime Law', false], ['Compliance officer sign-off on the full map', false]], ANNUAL),

    // ---- Article 5: licensing conditions
    O('OB-002', 'Obtain the Insurtech licence before practising any Insurtech Activity', 'Insurtech Rules Art. 5(1)', 'Licensing', 'Application', 'Faisal', '15 Feb 2027', ['D07', 'D20'], 'High', 'In progress',
      A5 + '1) Obtain a prior license to practice Insurtech Activities according to the licensing stages and requirements set out by the SAMA.',
      'Applies because Nuqta Insurtech is in the sandbox and must hold a licence before it sells to the public. The application pack is drafted; the business plan (OB-023) and cancellation mechanism (OB-043) are the blocking sections.',
      [['Confirm licensing stages and requirements', true], ['Draft application pack', true], ['Close blocking sections', false], ['Submit application', false]]),
    O('OB-003', 'Operate through a legal person only', 'Insurtech Rules Art. 5(2)', 'Licensing', 'Application', 'Faisal', '15 Dec 2026', ['D09'], 'Medium', 'Compliant',
      A5 + '2) Insurtech Activities shall be practiced by legal persons only.',
      'Applies to the applicant entity. Nuqta Insurtech is incorporated with a commercial registration; no activity is carried out by individuals in their own name.',
      [['Incorporate the company', true], ['Link commercial registration', true]]),
    O('OB-004', 'Evidence sufficient insurance and technology knowledge and experience', 'Insurtech Rules Art. 5(3)', 'Licensing', 'Application', 'Faisal', '20 Dec 2026', ['D15'], 'High', 'In progress',
      A5 + '3) Availability of sufficient knowledge and experience in the insurance and technological business.',
      'Applies because the regulator assesses the team before licensing. Four of five management CVs are collected; the insurance experience of the CTO is not yet evidenced.',
      [['Collect management CVs and certificates', true], ['Map each person to insurance or technology experience', true], ['Close CTO insurance-experience gap', false]]),
    O('OB-005', 'Commence licensed activities within the period set after the initial licence', 'Insurtech Rules Art. 5(4)(a)', 'Licensing', 'Ongoing', 'Faisal', 'On initial licence', [], 'Medium', 'In progress',
      A54 + 'a. Commence the licensed Insurtech Activities within the period and according to the conditions specified by SAMA.',
      'Applies from the day the initial licence is granted. The launch plan exists; the period itself is set by the regulator in the licence and is not yet known.',
      [['Prepare launch plan', true], ['Record the commencement period from the licence', false], ['Confirm launch to the regulator', false]]),
    O('OB-006', 'Obtain prior approval before marketing or advertising licensed activities', 'Insurtech Rules Art. 5(4)(b)', 'Market Conduct', 'Application', 'Noura', '31 Jan 2027', [], 'High', 'Gap',
      A54 + 'b. Not to market or advertise the licensed Insurtech Activities to be conducted without prior approval from SAMA.',
      'Applies because a launch campaign has been drafted. It has not been submitted for approval and must not run until it is.',
      [['Freeze launch campaign', true], ['Submit campaign for prior approval', false], ['Record approval before release', false]]),
    O('OB-007', 'Submit a monthly summary of Insurtech operations', 'Insurtech Rules Art. 5(4)(c)', 'Supervision', 'Ongoing', 'Sara', '10 Jan 2027', ['D04'], 'Medium', 'In progress',
      A54 + 'c. Provide SAMA with a summary of the Insurtech operations carried out by the Insurtech Company, on a monthly basis, via the application form provided by SAMA.',
      'Applies every month after the initial licence. The Rules set the frequency, not a submission day; the 10th is an internal target pending confirmation.',
      [['Build monthly summary from platform data', true], ['Obtain the prescribed application form', false], ['File first monthly summary', false]], MONTHLY),
    O('OB-008', 'Report discovered, occurred and expected risks every month', 'Insurtech Rules Art. 5(4)(d)', 'Supervision', 'Ongoing', 'Rand', '10 Jan 2027', [], 'High', 'Gap',
      A54 + 'd. Report to SAMA, on a monthly basis, any risks discovered, occurred, or expected while practicing Insurtech Activities.',
      'Applies every month after the initial licence. No risk register feeds a monthly report yet; risks are tracked informally by each owner.',
      [['Stand up a single risk register', false], ['Define monthly risk report template', false], ['File first monthly risk report', false]], MONTHLY),
    O('OB-009', 'Report any cyber incident to the regulator immediately', 'Insurtech Rules Art. 5(4)(e)', 'Technology Environment', 'Ongoing', 'Omar', 'Event-driven', ['D14'], 'High', 'Compliant',
      A54 + 'e. Report to SAMA immediately of any cyber incidents.',
      'Applies to any cyber incident affecting the platform. The incident procedure names the reporting route and was tested in a tabletop exercise in November.',
      [['Document incident reporting route', true], ['Tabletop test', true]]),

    // ---- Article 6: technology environment
    O('OB-010', 'Build standard interfaces to exchange basic client information electronically', 'Insurtech Rules Art. 6(1)', 'Technology Environment', 'Application', 'Omar', '31 Jan 2027', ['D21'], 'Medium', 'In progress',
      A6 + '1. Electronically exchanging information and communicating with the users of Insurtech Company\'s systems for the purpose of exchanging basic Client information.',
      'Applies to the platform itself. The client-profile API is live; the insurer-facing interface is in build.',
      [['Client-profile API', true], ['Insurer-facing interface', false], ['Interface documentation', false]]),
    O('OB-011', 'Enable data exchange with the entities the platform links to', 'Insurtech Rules Art. 6(2)', 'Technology Environment', 'Application', 'Omar', '31 Jan 2027', [], 'Low', 'In progress',
      A6 + '2. Enable exchange of data and information with entities desired to be linked with.',
      'Applies because the platform connects to partner insurers for quotes. Two of four partner connections are live.',
      [['Connect partner insurers', false], ['Document data flows per partner', false]]),
    O('OB-012', 'Encrypt every electronic exchange with clients and third parties', 'Insurtech Rules Art. 6(3)', 'Technology Environment', 'Application', 'Omar', '20 Dec 2026', ['D17'], 'High', 'Compliant',
      A6 + '3. Efficient and secured communication through encrypted channels in accordance with the best practices for all electronic exchange processes, e.g. between Insurtech Company and third party service provider, and between Insurtech Company and Client.',
      'Applies to every channel. All client and partner traffic runs over TLS 1.3; the encryption standard is in the Information Security Policy.',
      [['Enforce TLS on all endpoints', true], ['Record encryption standard in policy', true]]),
    O('OB-013', 'Include technology, operational and security risks in the risk profile and review controls', 'Insurtech Rules Art. 6(4)', 'Technology Environment', 'Ongoing', 'Rand', '31 Mar 2027', [], 'Medium', 'Gap',
      A6 + '4. Including the technological, operational and security risks in the risk profile in addition to setting and regularly reviewing precautionary controls.',
      'Applies to the company risk profile. Technology risks sit in an engineering backlog, not in the risk profile, and no control review cycle is set.',
      [['Add technology and security risks to risk profile', false], ['Set control review cycle', false]]),
    O('OB-014', 'Maintain incident response plans and report medium and high incidents', 'Insurtech Rules Art. 6(5)', 'Technology Environment', 'Application', 'Omar', '15 Jan 2027', ['D05', 'D14'], 'High', 'In progress',
      A6 + '5. Developing technological and security incident response plans to ensure effective incident management and business continuity, and reporting to SAMA directly in case of business interruption or security incidents that are classified as medium or high risk, according to the classification approved by the competent authority.',
      'Applies to the platform. The continuity plan is due for its annual refresh and does not yet use the approved incident classification.',
      [['Incident response plan', true], ['Adopt approved incident classification', false], ['Refresh continuity plan', false]]),
    O('OB-015', 'Comply with information security requirements', 'Insurtech Rules Art. 6(6)', 'Technology Environment', 'Application', 'Omar', '15 Jan 2027', ['D17', 'D16'], 'High', 'In progress',
      A6 + '6. Complying with requirements related to information security.',
      'Applies to the whole platform. Policy v2 and a 2026 penetration test exist; two medium findings remain open.',
      [['Information security policy', true], ['Penetration test', true], ['Close open findings', false]]),

    // ---- Article 7: identity verification and information accuracy
    O('OB-016', 'Verify client identity and submitted data through a reliable source', 'Insurtech Rules Art. 7(1)', 'Information Accuracy', 'Application', 'Noura', '20 Dec 2026', ['D10'], 'High', 'Compliant',
      '1. The Insurtech Company shall verify the Client\'s identity and validity of the information, data and documents submitted by the Client electronically through using a reliable source.',
      'Applies to every client onboarded. Identity is verified against a national digital identity source at onboarding.',
      [['Integrate national identity verification', true], ['Document verification procedure', true]]),
    O('OB-017', 'Keep electronic records of client documents and every transaction', 'Insurtech Rules Art. 7(2)', 'Information Accuracy', 'Ongoing', 'Omar', 'Continuous', [], 'Medium', 'Gap',
      '2. The Insurtech Company shall keep electronic records of its Clients\' documents, including identity documents, in addition to all records, documents and files of all Insurtech transactions for a period specified by SAMA.',
      'Applies to all client records. The retention period is set by the regulator and has not been confirmed; current configuration deletes chat transcripts after 12 months.',
      [['Confirm retention period with the regulator', false], ['Configure retention across all record types', false], ['Include chat channels', false]]),
    O('OB-018', 'Create an electronic client record with verified email and phone', 'Insurtech Rules Art. 7(3)(a)', 'Information Accuracy', 'Application', 'Noura', '20 Dec 2026', ['D10'], 'Medium', 'Compliant',
      '3. While taking into consideration relevant Instructions, the Insurtech Company shall create an electronic record for each Client and set at least the following procedures and measures to protect the records of Clients: a. Verifying the Client\'s email address and phone number.',
      'Applies to every client. Email and phone are verified by one-time code before the record is created.',
      [['Email verification', true], ['Phone verification', true]]),
    O('OB-019', 'Keep client information up to date', 'Insurtech Rules Art. 7(3)(b)', 'Information Accuracy', 'Ongoing', 'Noura', 'Continuous', [], 'Medium', 'In progress',
      '3. ... b. Establishing the necessary procedures to ensure that the information provided is up-to-date.',
      'Applies to every client record. Clients are prompted to confirm details at renewal; there is no check between renewals.',
      [['Prompt at renewal', true], ['Periodic refresh for long-term clients', false]]),

    // ---- Article 8: confidentiality
    O('OB-020', 'Keep client data confidential and use it only for the purpose collected', 'Insurtech Rules Art. 8(1)', 'Confidentiality', 'Ongoing', 'Rand', 'Continuous', ['D01'], 'High', 'In progress',
      '1. The Insurtech Company shall protect and maintain the confidentiality of the data of Clients, and shall not disclose such data to other parties. In addition, the Insurtech Company shall not use or process the data of Clients for purposes other than the purposes for which such data are obtained, unless required by court or relevant laws and Instructions.',
      'Applies to all client data. The policy is in place; partner insurers still receive full client profiles where a quote needs only part of them.',
      [['Adopt confidentiality policy', true], ['Minimise data shared with partner insurers', false]]),
    O('OB-021', 'Host and store all client information in Saudi Arabia', 'Insurtech Rules Art. 8(2)', 'Confidentiality', 'Application', 'Omar', '15 Dec 2026', ['D13', 'D06'], 'High', 'Compliant',
      '2. The Insurtech Company shall take all security measures and procedures necessary to protect the information exchanged with Clients electronically, and shall use the latest technologies and programs compatible with the requirements of competent authorities to ensure the protection and soundness of payments made through the Insurtech Company\'s website. All Information exchanged with Clients electronically shall be hosted and stored in Saudi Arabia.',
      'Applies to all client information. The cloud provider has attested to in-Kingdom hosting and the contract fixes the region.',
      [['Data residency attestation', true], ['Region fixed in hosting contract', true]]),
    O('OB-022', 'Keep continuous backups and prove data can be recovered', 'Insurtech Rules Art. 8(3)', 'Confidentiality', 'Ongoing', 'Omar', '31 Mar 2027', ['D05'], 'Medium', 'In progress',
      '3. While observing relevant laws and Instructions, the Insurtech Company shall keep backup copies on an ongoing basis and ensure the integrity, functioning and recoverability of data for a period specified by SAMA.',
      'Applies to all platform data. Backups run daily; no restore test has been recorded.',
      [['Daily backups', true], ['Recorded restore test', false]]),

    // ---- Article 9: business plan, disclosures and platform duties
    O('OB-023', 'Board-approve the business plan after regulator non-objection and review it annually', 'Insurtech Rules Art. 9(1)', 'Licensing', 'Application', 'Faisal', '10 Jan 2027', ['D03'], 'High', 'Gap',
      A9 + '1. Approve the business plan for the Insurtech activities by a decision of the Insurtech Company\'s board of directors or manager or board of managers after obtaining SAMA\'s non-objection. The board of directors or manager or board of managers shall review such plan annually, given that SAMA\'s non-objection must be obtained prior to making any material change to the Insurtech Company\'s strategy that affects the nature of Insurtech Activities, its mechanism, the clients\' right, or the protection of their data. SAMA may request re-evaluation to the business plan, whenever deemed necessary.',
      'Applies before licensing and every year after. The board has a draft plan, but non-objection has not been requested, so the board cannot yet approve it.',
      [['Draft business plan', true], ['Request non-objection', false], ['Board approval', false], ['Set annual review', false]], ANNUAL),
    O('OB-024', 'Explain the services and the relationship with each party on the platform', 'Insurtech Rules Art. 9(2)', 'Market Conduct', 'Application', 'Noura', '31 Jan 2027', [], 'Medium', 'In progress',
      A9 + '2. Clarify the nature of the services provided for Clients through the Electronic Platform, and shall ensure that the nature of the relationship between the Insurtech Company and relevant parties is clear.',
      'Applies because clients see quotes from several insurers. The platform does not yet say which party carries the risk on each product.',
      [['Service description page', true], ['Show the risk-carrying insurer on every quote', false]]),
    O('OB-025', 'Publish licensing information on the platform', 'Insurtech Rules Art. 9(3)', 'Market Conduct', 'Ongoing', 'Noura', 'On licence grant', [], 'Low', 'In progress',
      A9 + '3. Publish the licensing information on its Electronic Platform.',
      'Applies from licensing. The footer component is ready and waits for the licence number.',
      [['Footer component', true], ['Publish licence number', false]]),
    O('OB-026', 'Obtain clear client acknowledgements before platform use', 'Insurtech Rules Art. 9(4)', 'Client Rights', 'Application', 'Noura', '31 Dec 2026', ['D11'], 'Medium', 'Compliant',
      A9 + '4. Set relevant acknowledgements for the review and agreement of Clients before using the Electronic Platform. Such acknowledgements must be easy to read and understand.',
      'Applies at onboarding. Acknowledgements are in plain Arabic and English and were readability-tested with ten users.',
      [['Draft acknowledgements', true], ['Readability test', true]]),
    O('OB-027', 'Disclose terms of use, security instructions, payment methods and confidentiality', 'Insurtech Rules Art. 9(5)', 'Client Rights', 'Application', 'Noura', '31 Dec 2026', ['D11'], 'Medium', 'In progress',
      A9 + '5. Clearly disclose on its Electronic Platform the terms and conditions of use of the Electronic Platform, security instructions, payment methods, information confidentiality, any other instructions related to the use of the Platform, and all data that must be disclosed under law.',
      'Applies to the public platform. Terms and confidentiality are published; security instructions and payment methods are missing.',
      [['Publish terms of use', true], ['Publish confidentiality notice', true], ['Publish security instructions and payment methods', false]]),
    O('OB-028', 'Let clients upload photos and files in common formats', 'Insurtech Rules Art. 9(6)', 'Technology Environment', 'Application', 'Omar', '20 Dec 2026', ['D21'], 'Low', 'Compliant',
      A9 + '6. Provide a feature through its Electronic Platform that enables Clients to upload photos and files in the common file formats and sizes in accordance with the type of service provided by the Insurtech Company to use the services.',
      'Applies to the client portal. Upload accepts JPEG, PNG, HEIC and PDF up to 20 MB.',
      [['Upload feature', true]]),
    O('OB-029', 'Use two-factor authentication with SMS one-time passwords', 'Insurtech Rules Art. 9(7)', 'Technology Environment', 'Application', 'Omar', '15 Dec 2026', ['D17'], 'High', 'Compliant',
      A9 + '7. Use the two-factor authentication (2FA) method to provide the services to Clients. SMS one-time password (OTP) shall be used as one of the 2FA forms. The Insurtech Company shall electronically notify the Client once the Client is entitled to the service.',
      'Applies to every client login. 2FA with SMS OTP is enforced; clients receive an electronic notice on activation.',
      [['Enforce 2FA', true], ['SMS OTP as one factor', true], ['Activation notice', true]]),
    O('OB-030', 'Disclose the commission or fee received for each service', 'Insurtech Rules Art. 9(8)', 'Market Conduct', 'Application', 'Sara', '31 Dec 2026', [], 'High', 'Gap',
      A9 + '8. Disclose to the client the amount or percentage of the financial consideration received for providing Insurtech services.',
      'Applies because the platform earns a commission from partner insurers. The quote screen does not show it.',
      [['Agree disclosure wording', false], ['Show commission on quote screen', false]]),
    O('OB-031', 'Inform clients of any additional charges for related services', 'Insurtech Rules Art. 9(9)', 'Market Conduct', 'Ongoing', 'Sara', 'Continuous', [], 'Medium', 'In progress',
      A9 + '9. Inform Clients of any additional charges or expenses for any related services upon providing the basic service.',
      'Applies where add-ons are sold. Add-on prices are shown, but the policy-amendment fee is not.',
      [['Show add-on prices', true], ['Show amendment fee', false]]),
    O('OB-032', 'Obtain client approval before changing agreed disclosures and conditions', 'Insurtech Rules Art. 9(10)', 'Client Rights', 'Ongoing', 'Rand', 'Before any change', [], 'Medium', 'In progress',
      A9 + '10. Obtain the Client\'s approval before making any changes to the terms of disclosure and the conditions that a Client has agreed to initially before being entitled to the service.',
      'Applies to every change in terms. Re-consent is designed but not built.',
      [['Design re-consent flow', true], ['Build re-consent flow', false]]),
    O('OB-033', 'Notify clients in good time before a fixed-term service ends', 'Insurtech Rules Art. 9(11)', 'Client Rights', 'Ongoing', 'Noura', 'Continuous', [], 'Medium', 'Gap',
      A9 + '11. Notify Clients in ample time before the end of the service if the service is provided for a fixed-term.',
      'Applies to every annual policy sold. No renewal reminder is sent today.',
      [['Define reminder timing', false], ['Automate renewal reminders', false]]),
    O('OB-034', 'Provide an easy way for clients to contact the company', 'Insurtech Rules Art. 9(12)', 'Client Rights', 'Application', 'Noura', '20 Dec 2026', ['D12'], 'Low', 'Compliant',
      A9 + '12. Provide a mechanism that enables Clients to communicate easily with the Insurtech Company.',
      'Applies to the platform. In-app chat, phone and email are all live.',
      [['In-app chat', true], ['Phone and email', true]]),

    // ---- Article 10: code of conduct
    O('OB-035', 'Act with honesty, transparency and fairness at every stage of the relationship', 'Insurtech Rules Art. 10(1) and (4)', 'Market Conduct', 'Ongoing', 'Rand', 'Continuous', ['D19'], 'Medium', 'Compliant',
      '1. The Insurtech Company shall observe honesty, transparency and fairness in conducting business, and shall fulfill all of its obligations to Clients in accordance with the previously established agreement between the Insurtech Company and the Client and as per relevant laws and Instructions. ... 4. The Insurtech Company shall deal fairly and honestly with Clients at all stages of relationship.',
      'Applies to all client dealings. The code of conduct is adopted and signed by all staff.',
      [['Adopt code of conduct', true], ['Staff attestations', true]], ANNUAL),
    O('OB-036', 'Maintain professional skills and train staff', 'Insurtech Rules Art. 10(2)', 'Market Conduct', 'Ongoing', 'Rand', '28 Feb 2027', [], 'Medium', 'Gap',
      '2. The Insurtech Company shall, within its field of specialty, use the necessary professional skills and due diligence in dealing with Clients. The Insurtech Company shall also promote professional competences through training and working with experts in the field.',
      'Applies to all staff. No training plan exists for 2027.',
      [['Training needs assessment', false], ['Annual training plan', false], ['Record attendance', false]], ANNUAL),
    O('OB-037', 'Do not discriminate between clients, and give reasons for any refusal or cancellation', 'Insurtech Rules Art. 10(3)', 'Client Rights', 'Ongoing', 'Omar', '31 Jan 2027', [], 'High', 'In progress',
      '3. The Insurtech Company shall not discriminate against (current or future) Clients based on race, gender, or other. The Insurtech Company shall also provide convincing reasons for refusing, canceling or discontinuing the providing of the service.',
      'Applies because the platform ranks and declines quotes automatically. Every automated refusal needs a recorded, explainable reason; the decline-reason log is in build.',
      [['Remove protected attributes from ranking inputs', true], ['Log a reason for every automated decline', false], ['Show the reason to the client', false]]),
    O('OB-038', 'Keep sufficient administrative, financial, operational and human resources', 'Insurtech Rules Art. 10(5)', 'Supervision', 'Ongoing', 'Sara', '31 Jan 2027', ['D08'], 'Medium', 'In progress',
      '5. The Insurtech Company shall ensure that sufficient administrative, financial, operational and human resources are maintained to carry out its business and serve its Clients.',
      'Applies throughout. The 2027 resourcing plan funds operations for 18 months; it awaits board approval.',
      [['Resourcing plan', true], ['Board approval', false]], ANNUAL),
    O('OB-039', 'Give clients timely, accurate and clear information', 'Insurtech Rules Art. 10(6)', 'Market Conduct', 'Ongoing', 'Noura', 'Continuous', ['D11'], 'Low', 'Compliant',
      '6. The Insurtech Company shall inform Clients of all relevant information in a timely manner so that Clients are able to make appropriate and informed decisions by taking necessary measures to ensure the accuracy and clarity of the information provided to Clients.',
      'Applies to all client communication. Product summaries are reviewed by compliance before publication.',
      [['Compliance review of product summaries', true]]),
    O('OB-040', 'Identify, manage and disclose conflicts of interest', 'Insurtech Rules Art. 10(7)', 'Market Conduct', 'Application', 'Rand', '31 Dec 2026', ['D19'], 'Medium', 'In progress',
      '7. The Insurtech Company shall take reasonable measures to identify and address any conflicts of interest in order to ensure fair dealing with all Clients. When a conflict of interest occurs, the Insurtech Company shall disclose such conflict to the Client and shall not unfairly prioritize its interests over those of the Client.',
      'Applies because commission rates differ between partner insurers, which can bias ranking. The policy exists; no conflicts register is kept.',
      [['Conflicts policy', true], ['Conflicts register', false], ['Ranking checked against commission bias', false]]),
    O('OB-041', 'Keep advertising free of false, misleading or negative claims about competitors', 'Insurtech Rules Art. 10(8)', 'Market Conduct', 'Ongoing', 'Noura', 'Before each campaign', [], 'Medium', 'In progress',
      '8. Advertisements of the Insurtech Company shall not contain any false, misleading or negative statements about any competitors in the Insurtech business.',
      'Applies to every campaign. A compliance review step is added to the campaign checklist; it has not yet been used.',
      [['Add compliance review to campaign checklist', true], ['First reviewed campaign', false]]),

    // ---- Article 11: client rights
    O('OB-042', 'Run a fair, transparent and accessible complaints process', 'Insurtech Rules Art. 11(1)', 'Client Rights', 'Application', 'Noura', '20 Dec 2026', ['D12'], 'High', 'Compliant',
      '1. The Insurtech Company shall put in place fair, transparent, and accessible Clients complaints handling process, and inform their Clients of the complaints filing and handling procedure in accordance with laws and Instructions.',
      'Applies to every client. The procedure is published in the app and complaints are logged with response times.',
      [['Complaints procedure', true], ['Publish to clients', true], ['Complaints log', true]]),
    O('OB-043', 'Agree a cancellation and withdrawal mechanism with electronic refunds', 'Insurtech Rules Art. 11(2)', 'Client Rights', 'Application', 'Sara', '31 Dec 2026', [], 'High', 'Gap',
      '2. The Insurtech Company shall set a clear mechanism for the cancellation or withdrawal from the service by the Client. Such mechanism shall be agreed upon by both parties before providing the service. The Insurtech Company shall also establish provisions for the Client on how to cancel or withdraw from the service, along with provisions for electronically repaying the Client.',
      'Applies before any service is sold. Clients can cancel only by phone and refunds are manual bank transfers.',
      [['Cancellation terms in client agreement', false], ['In-app cancellation', false], ['Electronic refund', false]]),

    // ---- Article 12: prior approval, reporting and supervision
    O('OB-044', 'Obtain approval before any material change to licence application data', 'Insurtech Rules Art. 12(1)', 'Licensing', 'Ongoing', 'Faisal', 'Before any change', ['D02'], 'High', 'Compliant',
      A12 + '1. Obtain SAMA\'s approval before making any material change to the documents or data that have been submitted when applying for a license, for example: capital, partners\' information, activity.',
      'Applies to capital, shareholders and activities. The change-control procedure is in the compliance manual; no change is pending.',
      [['Change-control procedure', true], ['Board briefed', true]]),
    O('OB-045', 'Stay within the licensed activities unless approved', 'Insurtech Rules Art. 12(2)', 'Licensing', 'Ongoing', 'Faisal', 'Continuous', ['D02'], 'Medium', 'Compliant',
      A12 + '2. Not engage in any business or activities other than the licensed Insurtech business, except after obtaining SAMA\'s approval.',
      'Applies throughout. The product roadmap is checked against the licensed activity set before any feature ships.',
      [['Roadmap check against licensed activities', true]]),
    O('OB-046', 'Submit a quarterly activity report', 'Insurtech Rules Art. 12(3)', 'Supervision', 'Ongoing', 'Sara', '15 Jan 2027', [], 'High', 'In progress',
      A12 + '3. Provide SAMA with a quarterly report on activity developments, covering at least technical and security environment developments, volume of transactions, number of Clients and number of complaints.',
      'Applies every quarter. The Rules set the content and frequency, not a submission day; 15 January is an internal target pending confirmation.',
      [['Report template covering all four minimum items', true], ['Automate volume, client and complaint counts', false], ['File first quarterly report', false]]),
    O('OB-047', 'Follow internal policies, procedures and controls', 'Insurtech Rules Art. 12(4)', 'Supervision', 'Ongoing', 'Rand', '31 Mar 2027', ['D02'], 'Low', 'In progress',
      A12 + '4. Comply with the internal policies, procedures and controls in accordance with Instructions and any relevant laws or regulations.',
      'Applies throughout. A first compliance monitoring cycle is scheduled for Q1 2027.',
      [['Compliance manual', true], ['First monitoring cycle', false]], ANNUAL),
    O('OB-048', 'Apply Know Your Client procedures and document client identity', 'Insurtech Rules Art. 12(5)', 'Information Accuracy', 'Ongoing', 'Noura', 'Continuous', ['D10'], 'High', 'In progress',
      A12 + '5. Comply with Know Your Client (KYC) procedures, identify the Client, verify the Client\'s identity, through a reliable source, and document the Client\'s identity.',
      'Applies to every client. Verification is automated; monthly sampling of KYC files has not started.',
      [['Automated verification', true], ['Monthly KYC file sampling', false]]),
    O('OB-049', 'Obtain approval before outsourcing and bind providers to these Rules', 'Insurtech Rules Art. 12(6)', 'Supervision', 'Application', 'Omar', '31 Dec 2026', ['D06'], 'High', 'In progress',
      A12 + '6. Set appropriate internal controls and procedures to ensure compliance with the requirements stipulated herein. In the event that the Insurtech Company outsources or contracts with other parties to provide services related to Insurtech business, the Insurtech Company shall obtain SAMA\'s approval on outsourcing or contracting, and shall ensure that all parties involved comply with these Rules and related Instructions.',
      'Applies because hosting and SMS delivery are outsourced. Approval has not been requested, and the SMS contract has no clause binding the provider to the Rules.',
      [['List outsourced services', true], ['Request approval', false], ['Add Rules-compliance clause to contracts', false]]),
    O('OB-050', 'Notify the regulator immediately of material changes or technology and financial risks', 'Insurtech Rules Art. 12(7)', 'Supervision', 'Ongoing', 'Rand', 'Event-driven', [], 'High', 'In progress',
      A12 + '7. Notify SAMA immediately of any material changes or technological or financial risks that the Insurtech Company may face.',
      'Applies on any trigger event. Triggers are listed; the escalation route to the regulator is not yet documented.',
      [['List trigger events', true], ['Document escalation route', false]]),
    O('OB-051', 'Provide requested information within the period specified', 'Insurtech Rules Art. 12(8)', 'Supervision', 'Ongoing', 'Rand', 'On request', [], 'Medium', 'Compliant',
      A12 + '8. Provide SAMA with any required information or documents within the period specified by SAMA.',
      'Applies to every request. Requests are logged with due dates in this register.',
      [['Request log', true]]),

    // ---- Article 13: non-compliance is a violation
    O('OB-052', 'Treat any breach of these Rules as a regulatory violation and escalate it', 'Insurtech Rules Art. 13(1)', 'Supervision', 'Ongoing', 'Rand', 'Continuous', [], 'Medium', 'In progress',
      '1. Non-compliance with the provisions hereof shall be deemed a violation of the Saudi Central Bank Law and the Cooperative Insurance Companies Control Law, and the violator shall be subject to regulatory penalties.',
      'Applies to every line of this register: an open gap is a potential violation, not an internal to-do. A breach log feeds the monthly risk report (OB-008).',
      [['Breach log', true], ['Link breach log to monthly risk report', false]]),
  ];

  // ---- New source added: the Implementing Regulations. Proposed, not yet in the register.
  const N = (id, title, ref, category, owner, deadline, risk, excerpt, why, procedure) =>
    ({ id, title, reg: 'IA', src: IMPL, ref, category, stage: 'Ongoing', owner, deadline, evidence: [], risk, status: 'Pending sign-off', excerpt, why, procedure, freq: 'Annually',
      log: [{ when: '02 Dec 2026', who: 'Hawkma', what: `Extracted from the Implementing Regulations (${ref.replace('Implementing Regs ', '')})` }, { when: '02 Dec 2026', who: 'Hawkma', what: `Proposed owner: ${users[owner].name}` }] });
  const BIND = 'Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. ';

  const extractedNew = [
    N('OB-053', 'Reach at least 30% Saudi employees by the end of the first year and raise it annually', 'Implementing Regs Art. 79', 'Licensing', 'Faisal', '31 Dec 2027', 'High',
      'The percentage of Saudi Employees shall not be less than 30% at the end of the first year, and this percentage shall increase annually according to a Saudization plan submitted to SAMA.',
      BIND + 'Nuqta Insurtech has 9 employees, 3 of them Saudi (33%). The Saudization plan submitted to the regulator must show the annual increase.',
      [['Confirm current Saudi headcount', false], ['Set annual targets in business plan', false]]),
    N('OB-054', 'Do not end activity, fully or in any class, without prior written approval', 'Implementing Regs Art. 75', 'Licensing', 'Faisal', 'Before any exit', 'Medium',
      'Article 75(1): The Company and the Insurance and Reinsurance Services Provider shall submit in writing to SAMA its intentions to cease its insurance activities in any one class or classes of insurance in the Kingdom accompanied the following particulars: a. Reasons for such cessation b. Evidence that they have fully discharged their obligation toward their clients and policyholders, they have set aside adequate reserves to meet their obligations, and they have transferred all policies in force to another Company or Insurance and Reinsurance Services Provider. c. The wording of the cessation notice before publishing in two of the local newspapers ... (2) SAMA’s written approval shall be obtained before cessation of operations.',
      BIND + 'Relevant to any decision to withdraw a product line from the platform.',
      [['Add exit approval step to product governance', false]]),
    N('OB-055', 'Make sure every submission to the regulator is accurate', 'Implementing Regs Art. 76(1)(c)', 'Information Accuracy', 'Rand', 'Continuous', 'High',
      'SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases: ... c. Providing SAMA with false information in its licensing application.',
      BIND + 'False information in the licensing application is a ground for licence withdrawal (the Arabic text specifies deliberate). Every figure in the licence application and periodic reports needs a named preparer and a reviewer.',
      [['Four-eyes review on every submission', false], ['Keep source evidence for each submitted figure', false]]),
    N('OB-056', 'Pay amounts due to beneficiaries without unjustified refusal or delay', 'Implementing Regs Art. 76(1)(i)', 'Client Rights', 'Sara', 'Continuous', 'High',
      'SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases: ... i. Refusal or delay of payments due to beneficiaries without just cause.',
      BIND + 'Relevant because the platform collects premiums and passes refunds and claim payments through to clients for partner insurers.',
      [['Track every payment due to a client with a due date', false], ['Escalate any payment past due', false]]),
    N('OB-057', 'Give inspection teams full access to records', 'Implementing Regs Art. 76(1)(j)', 'Supervision', 'Rand', 'On inspection', 'High',
      'SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases: ... j. Refusal to be examined or to produce its accounts, records, or files for examination by SAMA.',
      BIND + 'Obstructing an inspection is a ground for licence withdrawal. The inspection pack export in this register is the first response.',
      [['Name an inspection liaison', false], ['Rehearse inspection pack export', false]]),
    N('OB-058', 'Comply with final judgments in insurance disputes', 'Implementing Regs Art. 76(1)(k)', 'Supervision', 'Sara', 'On judgment', 'Medium',
      'SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases: ... k. Failure to pay a final judgment against it related to its insurance operation.',
      BIND + 'No dispute is open. A judgment register makes the obligation testable.',
      [['Judgment register', false]]),
  ];

  // ---- Existing obligations the new source strengthens
  const extractedChanges = [
    { id: 'OB-005', field: 'Continuity of activity',
      before: [{ t: 'Commence the licensed Insurtech Activities ' }, { t: 'within the period and according to the conditions specified by SAMA', c: true }, { t: '.' }],
      after: [{ t: 'Commence the licensed Insurtech Activities ' }, { t: 'within the period specified, and keep them active: no business activity for six months from the licence issue date is a ground for licence withdrawal (Implementing Regulations Art. 76(1)(a))', c: true }, { t: '.' }],
      newTitle: 'Commence licensed activities on time and keep them active; six months dormant is a withdrawal ground',
      newExcerpt: 'Insurtech Rules Art. 5(4)(a): Upon obtaining the initial license, the Insurtech Company shall commence the licensed Insurtech Activities within the period and according to the conditions specified by SAMA. Implementing Regulations Art. 76(1)(a): SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases: a. No business activities for a period of six months from the issuance date of the license.',
      effect: 'Effect on register: a dormancy monitor is added to the procedure; owner Faisal; no deadline change.' },
    { id: 'OB-036', field: 'Scope of training',
      before: [{ t: 'promote professional competences ' }, { t: 'through training and working with experts in the field', c: true }, { t: '.' }],
      after: [{ t: 'promote professional competences ' }, { t: 'through training and working with experts in the field, and qualify employees to undertake duties related to insurance work (Implementing Regulations Art. 77)', c: true }, { t: '.' }],
      newTitle: 'Maintain professional skills and train staff, including in insurance business',
      newExcerpt: 'Insurtech Rules Art. 10(2): The Insurtech Company shall, within its field of specialty, use the necessary professional skills and due diligence in dealing with Clients, and shall promote professional competences through training and working with experts in the field. Implementing Regulations Art. 77: The Company and Insurance and Reinsurance Services Provider shall qualify their employees to undertake duties related to insurance work.',
      effect: 'Effect on register: the training plan must cover insurance business, not only technology; owner Rand; deadline unchanged.' },
  ];

  // Provisions of the Implementing Regulations that govern insurers' and reinsurers' own operations
  const notApplicable = [
    'Insurers: minimum paid-up capital', 'Insurers: statutory deposit', 'Insurers: solvency margin', 'Insurers: technical provisions',
    'Insurers: investment of assets', 'Insurers: distribution of surplus to policyholders', 'Insurers: reinsurance arrangements', 'Insurers: appointed actuary',
    'Insurers: audited financial statements within 90 days', 'Insurers: management letter before publication', 'Brokers and agents: semi-annual statements of business placed', 'Brokers and agents: semi-annual statements of commissions',
    'Service providers: qualification exam for free professions', 'Termination: newspaper notice of cessation',
  ];

  const documents = [
    { id: 'D01', name: 'Data Protection and Confidentiality Policy v2.pdf', type: 'Policy', by: 'Rand', date: '04 Nov 2026', status: 'Current' },
    { id: 'D02', name: 'Compliance Manual 2026.pdf', type: 'Policy', by: 'Rand', date: '20 Oct 2026', status: 'Current' },
    { id: 'D03', name: 'Board Minutes, business plan first reading.pdf', type: 'Board minute', by: 'Faisal', date: '18 Nov 2026', status: 'Current' },
    { id: 'D04', name: 'Monthly Operations Summary Nov 2026.xlsx', type: 'Report', by: 'Sara', date: '01 Dec 2026', status: 'Current' },
    { id: 'D05', name: 'Business Continuity Plan.pdf', type: 'Procedure', by: 'Omar', date: '12 Dec 2025', status: 'Expiring' },
    { id: 'D06', name: 'Outsourcing Agreement (cloud hosting).pdf', type: 'Contract', by: 'Omar', date: '05 Feb 2026', status: 'Current' },
    { id: 'D07', name: 'Licence Application Pack (draft).pdf', type: 'Report', by: 'Faisal', date: '25 Nov 2026', status: 'Current' },
    { id: 'D08', name: 'Resourcing Plan 2027.xlsx', type: 'Report', by: 'Sara', date: '15 Nov 2026', status: 'Current' },
    { id: 'D09', name: 'Commercial Registration Certificate.pdf', type: 'Certificate', by: 'Faisal', date: '10 Mar 2026', status: 'Current' },
    { id: 'D10', name: 'Client Identity Verification Procedure v2.pdf', type: 'Procedure', by: 'Noura', date: '28 Oct 2026', status: 'Current' },
    { id: 'D11', name: 'Platform Terms of Use and Client Acknowledgements.pdf', type: 'Policy', by: 'Noura', date: '03 Nov 2026', status: 'Current' },
    { id: 'D12', name: 'Complaints Handling Procedure.pdf', type: 'Procedure', by: 'Noura', date: '22 Oct 2026', status: 'Current' },
    { id: 'D13', name: 'Data Residency Attestation, cloud provider.pdf', type: 'Certificate', by: 'Omar', date: '14 Aug 2026', status: 'Current' },
    { id: 'D14', name: 'Cyber Incident Reporting Procedure.pdf', type: 'Procedure', by: 'Omar', date: '19 Nov 2026', status: 'Current' },
    { id: 'D15', name: 'Management CVs and Qualifications (4 of 5).pdf', type: 'Certificate', by: 'Faisal', date: '25 Nov 2026', status: 'Current' },
    { id: 'D16', name: 'Penetration Test Report 2026.pdf', type: 'Report', by: 'Omar', date: '30 Sep 2026', status: 'Current' },
    { id: 'D17', name: 'Information Security Policy v2.pdf', type: 'Policy', by: 'Omar', date: '30 Jun 2026', status: 'Current' },
    { id: 'D18', name: 'Professional Indemnity Insurance Certificate 2025.pdf', type: 'Certificate', by: 'Sara', date: '01 Sep 2025', status: 'Expired' },
    { id: 'D19', name: 'Code of Conduct and Conflicts of Interest Policy.pdf', type: 'Policy', by: 'Rand', date: '10 Oct 2026', status: 'Current' },
    { id: 'D20', name: 'Organisational Chart Nov 2026.pdf', type: 'Report', by: 'Faisal', date: '01 Nov 2026', status: 'Current' },
    { id: 'D21', name: 'Platform Release Notes v2.4.pdf', type: 'Report', by: 'Omar', date: '27 Nov 2026', status: 'Current' },
  ];

  const updates = [
    { id: 'U1', name: 'Implementing Regulations of the Cooperative Insurance Companies Control Law', file: 'Implementing_Regulations_Cooperative_Insurance_Control_Law.pdf', reg: 'IA', type: 'Implementing regulation', received: '02 Dec 2026', status: 'Extracted, pending review', found: 8 },
    { id: 'U2', name: 'Insurtech Rules · قواعد التقنية المالية التأمينية', file: 'Insurtech_Rules_AR_EN.pdf', reg: 'IA', type: 'Rules', received: '14 Oct 2026', status: 'Reviewed', found: obligations.length,
      note: 'Baseline source. All obligations from these Rules are in the register.' },
    { id: 'U3', name: 'Unified Insurer–Provider Contract (public consultation)', file: 'istitlaa.scbc.gov.sa', reg: 'IA', type: 'Consultation draft', received: '01 Dec 2026', status: 'Tracked, not binding', found: 0,
      note: 'Consultation draft. Tracked for changes, never mapped as binding until the final version is issued.' },
  ];

  // ---- Derived figures. Everything on the dashboard is computed from the register rows.
  const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  const parse = (s) => { const m = /^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(s || ''); return m ? Date.UTC(+m[3], MON[m[2]], +m[1]) : null; };
  const T0 = parse(TODAY); const DAY = 86400000;
  const CATEGORIES = ['Licensing', 'Technology Environment', 'Information Accuracy', 'Confidentiality', 'Market Conduct', 'Client Rights', 'Supervision'];

  function summarise(obs) {
    const n = (f) => obs.filter(f).length;
    const open = (o) => o.status !== 'Compliant';
    const app = obs.filter(o => o.stage === 'Application'); const ong = obs.filter(o => o.stage === 'Ongoing');
    const dated = obs.filter(open).map(o => ({ o, t: parse(o.deadline) })).filter(x => x.t !== null && x.t >= T0).sort((a, b) => a.t - b.t);
    const in30 = dated.filter(x => x.t - T0 <= 30 * DAY);
    const pct = (arr) => arr.length ? Math.round(arr.filter(o => o.status === 'Compliant').length / arr.length * 100) : 0;
    return {
      total: obs.length, compliant: n(o => o.status === 'Compliant'), inProgress: n(o => o.status === 'In progress'), gaps: n(o => o.status === 'Gap'), pending: n(o => o.status === 'Pending sign-off'),
      deadlines30: in30.length, dl30High: in30.filter(x => x.o.risk === 'High').length, dl30Med: in30.filter(x => x.o.risk === 'Medium').length,
      rules: n(o => o.src === RULES), impl: n(o => o.src === IMPL),
      readiness: pct(app), ongoingPct: pct(ong),
      heatmap: CATEGORIES.map(c => [c, n(o => o.category === c && o.risk === 'High'), n(o => o.category === c && o.risk === 'Medium'), n(o => o.category === c && o.risk === 'Low')]),
      upcoming: dated.slice(0, 5).map(x => ({ id: x.o.id, title: x.o.title, owner: x.o.owner, days: Math.round((x.t - T0) / DAY), risk: x.o.risk })),
    };
  }

  const groupBy = (stage) => CATEGORIES.map(c => [c, obligations.filter(o => o.stage === stage && o.category === c).map(o => o.id)]).filter(g => g[1].length);
  const readiness = {
    application: groupBy('Application'),
    ongoing: groupBy('Ongoing'),
    topGaps: ['OB-023', 'OB-043', 'OB-030', 'OB-006', 'OB-004'],
    ongoingGaps: ['OB-008', 'OB-017', 'OB-013', 'OB-033', 'OB-036'],
  };

  const audit = [
    { when: '02 Dec 2026 09:12', who: 'Hawkma', what: 'Extracted 6 new and 2 changed obligations from the Implementing Regulations', ob: 'U1', source: 'Extraction' },
    { when: '02 Dec 2026 08:40', who: 'Rand Al-Kharashi', what: 'Added source: Implementing Regulations of the Cooperative Insurance Companies Control Law', ob: 'U1', source: 'Manual' },
    { when: '01 Dec 2026 16:05', who: 'System', what: 'Consultation detected on Istitlaa: Unified Insurer–Provider Contract. Tracked, not mapped.', ob: 'U3', source: 'System' },
    { when: '01 Dec 2026 11:05', who: 'Sara', what: 'Evidence linked: Monthly Operations Summary Nov 2026.xlsx', ob: 'OB-007', source: 'Manual' },
    { when: '27 Nov 2026 14:20', who: 'Omar', what: 'Evidence linked: Platform Release Notes v2.4.pdf', ob: 'OB-028', source: 'Manual' },
    { when: '25 Nov 2026 09:30', who: 'Faisal', what: 'Evidence linked: Management CVs and Qualifications (4 of 5).pdf', ob: 'OB-004', source: 'Manual' },
    { when: '22 Nov 2026 14:10', who: 'Rand Al-Kharashi', what: 'Deadline changed: 31 Dec 2026 → 10 Jan 2027', ob: 'OB-023', source: 'Manual' },
    { when: '19 Nov 2026 12:45', who: 'Omar', what: 'Evidence linked: Cyber Incident Reporting Procedure.pdf', ob: 'OB-009', source: 'Manual' },
    { when: '18 Nov 2026 17:30', who: 'Faisal', what: 'Evidence linked: Board Minutes, business plan first reading.pdf', ob: 'OB-023', source: 'Manual' },
    { when: '10 Nov 2026 16:00', who: 'Rand Al-Kharashi', what: 'Status changed: In progress → Compliant', ob: 'OB-035', source: 'Manual' },
    { when: '04 Nov 2026 11:30', who: 'Rand Al-Kharashi', what: 'Evidence linked: Data Protection and Confidentiality Policy v2.pdf', ob: 'OB-020', source: 'Manual' },
    { when: '28 Oct 2026 10:05', who: 'Rand Al-Kharashi', what: 'Owner changed: Rand Al-Kharashi → Omar', ob: 'OB-037', source: 'Manual' },
    { when: '17 Oct 2026 15:20', who: 'Rand Al-Kharashi', what: `Approved ${obligations.length} baseline obligations after review`, ob: 'Register', source: 'Manual' },
    { when: '14 Oct 2026 08:55', who: 'Hawkma', what: 'Extracted baseline register from the Insurtech Rules, Articles 1 to 13', ob: 'Register', source: 'Extraction' },
  ];

  const base = summarise(obligations);
  window.HAWKMA_DATA = { today: TODAY, users, obligations, extractedNew, extractedChanges, notApplicable, documents, updates, readiness, audit, summarise,
    stats: base, heatmap: base.heatmap, upcoming: base.upcoming };
})();

// ---- Licensed market register (Job 2). REAL regulator data, not mock.
// Source: Insurance Authority, "Licensed Companies" register PDF, 19 November 2026 edition:
//   https://www.ia.gov.sa/Licenses/Licensed%20Companies%2019November.pdf
// Values are as printed. Where the PDF table text was merged or misaligned, the row carries a 'flag'.
// Expiry status is computed against TODAY; dates are not corrected.
(function () {
  const D = window.HAWKMA_DATA;
  const entities = [{"id":"E001","sector":"Insurance and reinsurance","type":"Insurer","name":"Tawuniya","legal":"The Company for Cooperative Insurance","activity":"General, Health, Protection and savings, Reinsurance","crn":"7000911508","licence":"200412/1","expiry":"12/04/2028","flag":""},{"id":"E002","sector":"Insurance and reinsurance","type":"Insurer","name":"Malath","legal":"Malath Cooperative Insurance Co.","activity":"General, Health","crn":"7001519912","licence":"20079/2","expiry":"25/02/2028","flag":""},{"id":"E003","sector":"Insurance and reinsurance","type":"Insurer","name":"MEDGULF","legal":"The Mediterranean and Gulf Cooperative Insurance and Reinsurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001548317","licence":"20079/3","expiry":"25/02/2028","flag":""},{"id":"E004","sector":"Insurance and reinsurance","type":"Insurer","name":"Salama","legal":"Salama Cooperative Insurance Co.","activity":"General, Health","crn":"7001523724","licence":"20079/4","expiry":"25/02/2028","flag":""},{"id":"E005","sector":"Insurance and reinsurance","type":"Insurer","name":"Arabian Shield","legal":"Arabian Shield Cooperative Insurance Company","activity":"General, Health, Protection and savings","crn":"7001527816","licence":"20079/6","expiry":"22/11/2028","flag":""},{"id":"E006","sector":"Insurance and reinsurance","type":"Insurer","name":"SAICO","legal":"Saudi Arabian Cooperative Insurance Company","activity":"General, Health, Protection and savings","crn":"7001539720","licence":"20079/8","expiry":"24/02/2028","flag":""},{"id":"E007","sector":"Insurance and reinsurance","type":"Insurer","name":"Gulf Union Al Ahlia","legal":"Gulf Union Al Ahlia Cooperative Insurance Co.","activity":"General, Health, Protection and savings","crn":"7001532279","licence":"20079/9","expiry":"24/02/2028","flag":""},{"id":"E008","sector":"Insurance and reinsurance","type":"Insurer","name":"Mutakamela","legal":"Mutakamela Insurance Company","activity":"General, Health, Protection and savings","crn":"7001537161","licence":"20083/11","expiry":"21/08/2028","flag":""},{"id":"E009","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Etihad","legal":"Al-Etihad Cooperative Insurance Co.","activity":"General, Health","crn":"7001549059","licence":"20083/12","expiry":"10/09/2028","flag":""},{"id":"E010","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Sagr","legal":"Al Sagr Cooperative Insurance Company","activity":"General, Health","crn":"7001544472","licence":"20083/13","expiry":"11/09/2028","flag":""},{"id":"E011","sector":"Insurance and reinsurance","type":"Insurer","name":"Wafa","legal":"Saudi Indian Company for Cooperative Insurance","activity":"General, Health, Protection and savings","crn":"7001534630","licence":"20086/14","expiry":"03/06/1441","flag":""},{"id":"E012","sector":"Insurance and reinsurance","type":"Insurer","name":"Arabia Insurance","legal":"Arabia Insurance Cooperative Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001527667","licence":"20086/15","expiry":"01/12/2028","flag":""},{"id":"E013","sector":"Insurance and reinsurance","type":"Insurer","name":"Walaa","legal":"Walaa Cooperative Insurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001526578","licence":"20087/16","expiry":"15/12/2028","flag":""},{"id":"E014","sector":"Insurance and reinsurance","type":"Reinsurer","name":"Saudi Re","legal":"Saudi Reinsurance Company","activity":"Reinsurance","crn":"7001556021","licence":"20087/17","expiry":"03/01/2029","flag":""},{"id":"E015","sector":"Insurance and reinsurance","type":"Insurer","name":"Bupa Arabia","legal":"Bupa Arabia for Cooperative Insurance Company","activity":"General, Health","crn":"7001571327","licence":"20088/18","expiry":"24/01/2029","flag":""},{"id":"E016","sector":"Insurance and reinsurance","type":"Insurer","name":"UCA","legal":"United Cooperative Assurance","activity":"General, Health","crn":"7001559389","licence":"200812/19","expiry":"05/07/2027","flag":""},{"id":"E017","sector":"Insurance and reinsurance","type":"Insurer","name":"ACIG","legal":"Allied Cooperative Insurance Group","activity":"General, Health","crn":"7001535694","licence":"20095/21","expiry":"26/11/2027","flag":"Row misaligned in the PDF text; matched to the register CSV by expiry date"},{"id":"E018","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Rajhi Takaful","legal":"Al Rajhi Takaful","activity":"General, Health, Protection and savings","crn":"7001593321","licence":"200911/22","expiry":"03/06/2027","flag":"Row misaligned in the PDF text; matched to the register CSV by expiry date"},{"id":"E019","sector":"Insurance and reinsurance","type":"Insurer","name":"Chubb Arabia","legal":"Chubb Arabia Cooperative Insurance Company","activity":"General, Protection and savings","crn":"7001632319","licence":"200912/23","expiry":"23/06/2027","flag":"Row misaligned in the PDF text; matched to the register CSV by expiry date"},{"id":"E020","sector":"Insurance and reinsurance","type":"Insurer","name":"LIVA","legal":"LIVA Insurance Co.","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001609481","licence":"200912/24","expiry":"30/06/2027","flag":""},{"id":"E021","sector":"Insurance and reinsurance","type":"Insurer","name":"GIG","legal":"Gulf Insurance Group Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001607683","licence":"20101/25","expiry":"13/08/2027","flag":""},{"id":"E022","sector":"Insurance and reinsurance","type":"Insurer","name":"Gulf General","legal":"Gulf General Cooperative Insurance Company","activity":"General, Health","crn":"7001641419","licence":"20103/26","expiry":"20/09/2027","flag":""},{"id":"E023","sector":"Insurance and reinsurance","type":"Insurer","name":"Wataniya","legal":"Wataniya Insurance Company","activity":"General, Protection and savings","crn":"7001629364","licence":"20106/29","expiry":"02/01/2028","flag":""},{"id":"E024","sector":"Insurance and reinsurance","type":"Insurer","name":"Amana","legal":"Amana Cooperative Insurance","activity":"General, Health","crn":"7001626717","licence":"20107/30","expiry":"22/01/2028","flag":""},{"id":"E025","sector":"Insurance and reinsurance","type":"Insurer","name":"Saudi Enaya","legal":"Saudi Enaya Cooperative Insurance Company","activity":"Health","crn":"7001703672","licence":"20128/32","expiry":"24/10/1448","flag":""},{"id":"E026","sector":"Insurance and reinsurance","type":"Insurer","name":"Aljazira Takaful","legal":"Aljazira Takaful Taawuni Co.","activity":"General, Health, Protection and savings","crn":"7001791990","licence":"201312/34","expiry":"08/08/2028","flag":""},{"id":"E027","sector":"Insurance and reinsurance","type":"Insurer","name":"Dhamanat","legal":"Saudi Mortgage Guarantee Services Company","activity":"General, Protection and savings","crn":"7033024162","licence":"","expiry":"03/06/2029","flag":"Licence number not legible in the PDF text; expiry from the register CSV"},{"id":"E028","sector":"Insurance and reinsurance","type":"Reinsurer","name":"Riyadh Re","legal":"Riyadh Reinsurance Company","activity":"Reinsurance","crn":"","licence":"","expiry":"08/11/2028","flag":"Newer entry; ID and licence not legible in the PDF text; expiry from the register CSV"},{"id":"E029","sector":"Foreign branch","type":"Foreign branch","name":"Cigna Worldwide (Saudi branch)","legal":"Branch of Cigna Worldwide Insurance Company","activity":"Health","crn":"7030409622","licence":"202301/36","expiry":"08/12/2028","flag":""},{"id":"E030","sector":"Foreign branch","type":"Foreign branch","name":"Orient (Saudi branch)","legal":"Branch of Orient Insurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7041839510","licence":"202412/38","expiry":"21/12/2027","flag":""},{"id":"E031","sector":"Insurance services provider","type":"Broker","name":"Alwatania","legal":"","activity":"Insurance broker, aggregator","crn":"7001599450","licence":"20082/1","expiry":"06/09/2028","flag":""},{"id":"E032","sector":"Insurance services provider","type":"Broker","name":"Wajeef","legal":"","activity":"Insurance broker","crn":"7001523138","licence":"20082/2","expiry":"18/01/2027","flag":""},{"id":"E033","sector":"Insurance services provider","type":"Broker","name":"Hulul","legal":"","activity":"Insurance broker","crn":"7001548002","licence":"20082/3","expiry":"28/06/2029","flag":""},{"id":"E034","sector":"Insurance services provider","type":"Broker","name":"Bayt Altaamin","legal":"","activity":"Insurance broker","crn":"7001525034","licence":"20083/4","expiry":"30/08/2028","flag":""},{"id":"E035","sector":"Insurance services provider","type":"Broker","name":"Alealamia Almutahida","legal":"","activity":"Insurance broker","crn":"7001561955","licence":"20083/5","expiry":"31/08/2028","flag":""},{"id":"E036","sector":"Insurance services provider","type":"Broker","name":"Ace Gallagher","legal":"","activity":"Insurance broker, aggregator","crn":"7001547657","licence":"20083/6","expiry":"26/02/2029","flag":""},{"id":"E037","sector":"Insurance services provider","type":"Broker","name":"Alderaa Alakhdar","legal":"","activity":"Insurance broker","crn":"7001538391","licence":"20083/7","expiry":"16/08/2027","flag":""},{"id":"E038","sector":"Insurance services provider","type":"Broker","name":"Al-Uwlaa","legal":"","activity":"Insurance broker","crn":"7001544589","licence":"20083/9","expiry":"13/09/2028","flag":""},{"id":"E039","sector":"Insurance services provider","type":"Broker","name":"Al-Thaneyan","legal":"","activity":"Insurance broker","crn":"7001484562","licence":"20084/10","expiry":"05/10/2027","flag":""},{"id":"E040","sector":"Insurance services provider","type":"Broker","name":"Saudi Brokers","legal":"","activity":"Insurance broker","crn":"7000698063","licence":"20084/11","expiry":"19/11/2028","flag":""},{"id":"E041","sector":"Insurance services provider","type":"Broker","name":"Aon Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001589873","licence":"20084/16","expiry":"26/09/2028","flag":""},{"id":"E042","sector":"Insurance services provider","type":"Broker","name":"Al Mostashar","legal":"","activity":"Insurance broker","crn":"7001530398","licence":"20084/17","expiry":"06/10/2028","flag":""},{"id":"E043","sector":"Insurance services provider","type":"Broker","name":"Marsh Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001557284","licence":"20085/18","expiry":"08/11/2028","flag":""},{"id":"E044","sector":"Insurance services provider","type":"Broker","name":"Dar Alwisata Liltaamin","legal":"","activity":"Insurance broker","crn":"7001531891","licence":"20085/19","expiry":"06/08/2029","flag":""},{"id":"E045","sector":"Insurance services provider","type":"Broker","name":"Altheqa","legal":"","activity":"Insurance broker","crn":"7001558845","licence":"20086/20","expiry":"01/01/2029","flag":"Shares a merged row with Daman in the PDF text"},{"id":"E046","sector":"Insurance services provider","type":"Broker","name":"Daman","legal":"","activity":"Insurance broker","crn":"","licence":"","expiry":"","flag":"Shares a merged row with Altheqa; ID, licence and expiry not legible"},{"id":"E047","sector":"Insurance services provider","type":"Broker","name":"Ittihad Wusata Altaamin","legal":"","activity":"Insurance broker","crn":"7001533061","licence":"20087/23","expiry":"16/02/2028","flag":""},{"id":"E048","sector":"Insurance services provider","type":"Broker","name":"Almamoon","legal":"","activity":"Insurance broker","crn":"7001558696","licence":"20088/25","expiry":"15/02/2029","flag":""},{"id":"E049","sector":"Insurance services provider","type":"Broker","name":"Elite","legal":"","activity":"Insurance broker, aggregator","crn":"7001564819","licence":"200810/28","expiry":"06/08/2029","flag":"Row lists two licence numbers (28, 29) in the PDF text"},{"id":"E050","sector":"Insurance services provider","type":"Broker","name":"Nasco Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001564249","licence":"200812/31","expiry":"27/04/2029","flag":""},{"id":"E051","sector":"Insurance services provider","type":"Broker","name":"Unnamed broker (ID 7001557896)","legal":"","activity":"Insurance broker","crn":"7001557896","licence":"","expiry":"14/06/2029","flag":"Company name and licence number not legible in the PDF text"},{"id":"E052","sector":"Insurance services provider","type":"Broker","name":"Safqat Alwathayiq","legal":"","activity":"Insurance broker","crn":"7001578876","licence":"20091/33","expiry":"18/07/2029","flag":""},{"id":"E053","sector":"Insurance services provider","type":"Broker","name":"Alkhalij","legal":"","activity":"Insurance broker","crn":"7001587471","licence":"20091/34","expiry":"22/06/2029","flag":""},{"id":"E054","sector":"Insurance services provider","type":"Broker","name":"Al Yamama","legal":"","activity":"Insurance broker","crn":"7001564272","licence":"20094/36","expiry":"03/01/2027","flag":"Row lists two licence numbers (36, 37) in the PDF text"},{"id":"E055","sector":"Insurance services provider","type":"Broker","name":"Wasitaa Altheqa","legal":"","activity":"Insurance broker","crn":"7001576904","licence":"20097/38","expiry":"21/04/2027","flag":""},{"id":"E056","sector":"Insurance services provider","type":"Broker","name":"Al-Ahdaf Alkhalijia","legal":"","activity":"Insurance broker","crn":"7001580674","licence":"20102/42","expiry":"10/02/2027","flag":"Row lists two expiry dates (10/02/2027, 06/12/2027) in the PDF text"},{"id":"E057","sector":"Insurance services provider","type":"Broker","name":"Almustaqila","legal":"","activity":"Insurance broker","crn":"7013002311","licence":"","expiry":"","flag":"Shares a merged row with Waseet Alsahab; licence and expiry not legible"},{"id":"E058","sector":"Insurance services provider","type":"Broker","name":"Waseet Alsahab","legal":"","activity":"Insurance broker","crn":"7001640379","licence":"20104/44","expiry":"08/02/2028","flag":"Shares a merged row with Almustaqila"},{"id":"E059","sector":"Insurance services provider","type":"Broker","name":"Masarat Altaamin","legal":"","activity":"Insurance broker","crn":"7001616908","licence":"20106/47","expiry":"01/01/2028","flag":""},{"id":"E060","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Almuetamada","legal":"","activity":"Insurance broker, aggregator","crn":"7001617740","licence":"20111/50","expiry":"10/10/2028","flag":""},{"id":"E061","sector":"Insurance services provider","type":"Broker","name":"Alaimtiaz","legal":"","activity":"Insurance broker","crn":"7001657696","licence":"20114/54","expiry":"16/04/2027","flag":""},{"id":"E062","sector":"Insurance services provider","type":"Broker","name":"Taghtiat Alkhalij","legal":"","activity":"Insurance broker","crn":"7015089530","licence":"20115/55","expiry":"11/02/2029","flag":""},{"id":"E063","sector":"Insurance services provider","type":"Broker","name":"Yaseer Mohammed Ahmad Bugshan","legal":"","activity":"Insurance broker","crn":"7001718365","licence":"20116/57","expiry":"18/09/2029","flag":""},{"id":"E064","sector":"Insurance services provider","type":"Broker","name":"Marina","legal":"","activity":"Insurance broker","crn":"7001664817","licence":"20117/58","expiry":"20/10/2026","flag":"Row split across two lines in the PDF text"},{"id":"E065","sector":"Insurance services provider","type":"Broker","name":"Saudi International","legal":"","activity":"Insurance broker","crn":"7001692172","licence":"20119/59","expiry":"29/05/2027","flag":""},{"id":"E066","sector":"Insurance services provider","type":"Broker","name":"Deraya","legal":"","activity":"Insurance broker","crn":"7001713440","licence":"201112/60","expiry":"07/07/2029","flag":""},{"id":"E067","sector":"Insurance services provider","type":"Broker","name":"Arkan","legal":"","activity":"Insurance broker","crn":"7001704340","licence":"201112/61","expiry":"15/07/2029","flag":""},{"id":"E068","sector":"Insurance services provider","type":"Broker","name":"Guardian Brokers","legal":"","activity":"Insurance broker","crn":"7001708093","licence":"201201/62","expiry":"29/08/2027","flag":""},{"id":"E069","sector":"Insurance services provider","type":"Broker","name":"Esnad","legal":"","activity":"Insurance broker","crn":"7001692180","licence":"20121/63","expiry":"18/08/2029","flag":""},{"id":"E070","sector":"Insurance services provider","type":"Broker","name":"Izar","legal":"","activity":"Insurance broker","crn":"7001774525","licence":"20135/66","expiry":"01/03/2027","flag":""},{"id":"E071","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Alshamila","legal":"","activity":"Insurance broker","crn":"7001793301","licence":"20136/67","expiry":"12/02/2028","flag":""},{"id":"E072","sector":"Insurance services provider","type":"Broker","name":"Wasitaa Almamlaka","legal":"","activity":"Insurance broker","crn":"7001768618","licence":"20137/68","expiry":"19/05/2028","flag":""},{"id":"E073","sector":"Insurance services provider","type":"Broker","name":"Chedid & Associates Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001862403","licence":"201310/69","expiry":"12/06/2028","flag":""},{"id":"E074","sector":"Insurance services provider","type":"Broker","name":"Daam","legal":"","activity":"Insurance broker","crn":"7001816631","licence":"201312/72","expiry":"27/07/2029","flag":""},{"id":"E075","sector":"Insurance services provider","type":"Broker","name":"Val","legal":"","activity":"Insurance broker","crn":"7001807200","licence":"20141/73","expiry":"21/08/2028","flag":""},{"id":"E076","sector":"Insurance services provider","type":"Broker","name":"Madarat Altaamin","legal":"","activity":"Insurance broker","crn":"7001824130","licence":"20142/75","expiry":"30/01/2027","flag":""},{"id":"E077","sector":"Insurance services provider","type":"Broker","name":"Nouran Aldhahbia","legal":"","activity":"Insurance broker","crn":"7001832919","licence":"20143/76","expiry":"30/07/1447","flag":""},{"id":"E078","sector":"Insurance services provider","type":"Broker","name":"Almakhatir Alrayiysia","legal":"","activity":"Insurance broker","crn":"7001815054","licence":"20144/77","expiry":"25/12/2028","flag":""},{"id":"E079","sector":"Insurance services provider","type":"Broker","name":"Yaqeen United","legal":"","activity":"Insurance broker","crn":"7001888424","licence":"20149/79","expiry":"29/09/2029","flag":""},{"id":"E080","sector":"Insurance services provider","type":"Broker","name":"Inaya Alwasit","legal":"","activity":"Insurance broker, aggregator","crn":"7001903785","licence":"20152/80","expiry":"30/09/2027","flag":""},{"id":"E081","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Almasia","legal":"","activity":"Insurance broker, aggregator","crn":"7009167235","licence":"20158/82","expiry":"24/04/2030","flag":""},{"id":"E082","sector":"Insurance services provider","type":"Broker","name":"Namar","legal":"","activity":"Insurance broker","crn":"7009398889","licence":"20163/86","expiry":"26/04/2027","flag":""},{"id":"E083","sector":"Insurance services provider","type":"Broker","name":"Alwasit Aldhahabi","legal":"","activity":"Insurance broker","crn":"7009408449","licence":"20165/89","expiry":"16/02/2028","flag":""},{"id":"E084","sector":"Insurance services provider","type":"Broker","name":"Tawafoq Alwustaa","legal":"","activity":"Insurance broker, aggregator","crn":"7009443180","licence":"20168/90","expiry":"17/08/2028","flag":""},{"id":"E085","sector":"Insurance services provider","type":"Broker","name":"Alafdal","legal":"","activity":"Insurance broker","crn":"7009437315","licence":"20169/91","expiry":"13/06/2028","flag":""},{"id":"E086","sector":"Insurance services provider","type":"Broker","name":"Ofoq","legal":"","activity":"Insurance broker","crn":"7025553616","licence":"20172/93","expiry":"17/12/2028","flag":""},{"id":"E087","sector":"Insurance services provider","type":"Broker","name":"Artkom International","legal":"","activity":"Insurance broker","crn":"7010467475","licence":"20172/95","expiry":"26/12/2027","flag":""},{"id":"E088","sector":"Insurance services provider","type":"Broker","name":"Abdul Latif Jameel","legal":"","activity":"Insurance broker, aggregator","crn":"7003756769","licence":"201708/96","expiry":"19/06/2029","flag":""},{"id":"E089","sector":"Insurance services provider","type":"Broker","name":"Mediator","legal":"","activity":"Insurance broker","crn":"7009436184","licence":"201802/98","expiry":"14/11/2029","flag":""},{"id":"E090","sector":"Insurance services provider","type":"Broker","name":"Althaluf AlSaudi","legal":"","activity":"Insurance broker","crn":"7002603210","licence":"201804/99","expiry":"10/01/2023","flag":""},{"id":"E091","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa","legal":"","activity":"Insurance broker","crn":"7002845266","licence":"201805/100","expiry":"12/03/2027","flag":""},{"id":"E092","sector":"Insurance services provider","type":"Broker","name":"Damlin","legal":"","activity":"Insurance broker, aggregator","crn":"700414136","licence":"201807/101","expiry":"18/05/2027","flag":"ID has 9 digits, not 10"},{"id":"E093","sector":"Insurance services provider","type":"Broker","name":"Jadara Alalamia","legal":"","activity":"Insurance broker","crn":"7004540139","licence":"201812/102","expiry":"22/10/2027","flag":""},{"id":"E094","sector":"Insurance services provider","type":"Broker","name":"Kayan Alsharq Alawsat","legal":"","activity":"Insurance broker","crn":"7009147062","licence":"202011/103","expiry":"207/11/2027","flag":""},{"id":"E095","sector":"Insurance services provider","type":"Broker","name":"Yader","legal":"","activity":"Insurance broker","crn":"7009429973","licence":"202105/106","expiry":"26/04/2027","flag":""},{"id":"E096","sector":"Insurance services provider","type":"Broker","name":"Alasalah","legal":"","activity":"Insurance broker","crn":"7025855367","licence":"202021/02/2022","expiry":"29/01/2028","flag":"Licence number printed as a date"},{"id":"E097","sector":"Insurance services provider","type":"Broker","name":"Wathiat Aman","legal":"","activity":"Insurance broker","crn":"7001600548","licence":"202302/113","expiry":"14/07/2027","flag":""},{"id":"E098","sector":"Insurance services provider","type":"Broker","name":"First Lighthouse","legal":"","activity":"Insurance broker","crn":"7032067014","licence":"202303/114","expiry":"27/01/2027","flag":""},{"id":"E099","sector":"Insurance services provider","type":"Broker","name":"Twaik","legal":"","activity":"Insurance broker","crn":"7026691910","licence":"202309/116","expiry":"23/08/2029","flag":""},{"id":"E100","sector":"Insurance services provider","type":"Broker","name":"Hassana","legal":"","activity":"Insurance broker","crn":"7034293477","licence":"202312/117","expiry":"13/12/2029","flag":""},{"id":"E101","sector":"Insurance services provider","type":"Broker","name":"WTW Insurance Broker","legal":"","activity":"Insurance broker","crn":"703851692","licence":"202406/118","expiry":"24/06/2027","flag":"ID has 9 digits, not 10"},{"id":"E102","sector":"Insurance services provider","type":"Broker","name":"Wethaq","legal":"","activity":"Insurance broker","crn":"7029244188","licence":"202412/119","expiry":"18/12/2027","flag":""},{"id":"E103","sector":"Insurance services provider","type":"Broker","name":"SABA Alwataniya","legal":"","activity":"Insurance broker","crn":"7042189824","licence":"202502/121","expiry":"10/02/2028","flag":""},{"id":"E104","sector":"Insurance services provider","type":"Broker","name":"Lockton Insurance Brokers","legal":"","activity":"Insurance broker","crn":"7050657795","licence":"202511/123","expiry":"12/01/2028","flag":""},{"id":"E105","sector":"Insurance services provider","type":"Broker","name":"Shory United","legal":"","activity":"Insurance broker, aggregator","crn":"7049238822","licence":"202511/124","expiry":"103/11/2028","flag":""},{"id":"E106","sector":"Insurance services provider","type":"Broker","name":"Tadamon Takaful","legal":"","activity":"Insurance broker","crn":"7049547545","licence":"202511/125","expiry":"19/11/2028","flag":""},{"id":"E107","sector":"Insurance services provider","type":"Broker","name":"Securine","legal":"","activity":"Insurance broker","crn":"7054888362","licence":"202610/126","expiry":"21/10/2029","flag":"Licence number 126 also printed against Lockton MENA"},{"id":"E108","sector":"Insurance services provider","type":"Reinsurance broker","name":"UIB Saudi","legal":"","activity":"Reinsurance broker","crn":"7001571707","licence":"20091/32","expiry":"22/06/2029","flag":""},{"id":"E109","sector":"Insurance services provider","type":"Reinsurance broker","name":"Chedid Re","legal":"","activity":"Reinsurance broker","crn":"7001606370","licence":"20102/43","expiry":"13/09/2027","flag":""},{"id":"E110","sector":"Insurance services provider","type":"Reinsurance broker","name":"RFIB Saudi Arabia","legal":"","activity":"Reinsurance broker","crn":"7001644678","licence":"20115/56","expiry":"25/12/2028","flag":""},{"id":"E111","sector":"Insurance services provider","type":"Reinsurance broker","name":"Afaq","legal":"","activity":"Reinsurance broker","crn":"7001791495","licence":"201311/70","expiry":"20/07/2028","flag":""},{"id":"E112","sector":"Insurance services provider","type":"Reinsurance broker","name":"Marsh Guy Carpenter Saudi Arabia","legal":"","activity":"Reinsurance broker","crn":"7021315846","licence":"202103/104","expiry":"10/02/2027","flag":""},{"id":"E113","sector":"Insurance services provider","type":"Reinsurance broker","name":"Nasco Arabia","legal":"","activity":"Reinsurance broker","crn":"7021457986","licence":"202105/105","expiry":"26/04/2027","flag":""},{"id":"E114","sector":"Insurance services provider","type":"Reinsurance broker","name":"Gallagher Reinsurance Brokers","legal":"","activity":"Reinsurance broker","crn":"7023547347","licence":"202106/107","expiry":"11/05/2027","flag":"Shares a merged row with Comooya in the PDF text"},{"id":"E115","sector":"Insurance services provider","type":"Reinsurance broker","name":"Comooya","legal":"","activity":"Reinsurance broker","crn":"","licence":"","expiry":"","flag":"Shares a merged row with Gallagher Re; ID, licence and expiry not legible"},{"id":"E116","sector":"Insurance services provider","type":"Reinsurance broker","name":"Aon Saudi Arabia (Reinsurance)","legal":"","activity":"Reinsurance broker","crn":"7025668901","licence":"202110/108","expiry":"31/08/2027","flag":""},{"id":"E117","sector":"Insurance services provider","type":"Reinsurance broker","name":"Wasattat Almamlaka","legal":"","activity":"Reinsurance broker","crn":"7025724845","licence":"202110/109","expiry":"06/09/2027","flag":""},{"id":"E118","sector":"Insurance services provider","type":"Reinsurance broker","name":"Fenchurch Faris","legal":"","activity":"Reinsurance broker","crn":"7030761709","licence":"202212/112","expiry":"08/11/2028","flag":""},{"id":"E119","sector":"Insurance services provider","type":"Reinsurance broker","name":"Re-Tech","legal":"","activity":"Reinsurance broker","crn":"7032017811","licence":"202309/115","expiry":"03/08/2029","flag":""},{"id":"E120","sector":"Insurance services provider","type":"Reinsurance broker","name":"WTW Reinsurance Broker","legal":"","activity":"Reinsurance broker","crn":"7039103473","licence":"202501/120","expiry":"01/01/2028","flag":""},{"id":"E121","sector":"Insurance services provider","type":"Reinsurance broker","name":"Howden Reinsurance Brokers","legal":"","activity":"Reinsurance broker","crn":"7043582563","licence":"202506/122","expiry":"16/06/2028","flag":""},{"id":"E122","sector":"Insurance services provider","type":"Reinsurance broker","name":"Lockton MENA Reinsurance Brokers","legal":"","activity":"Reinsurance broker","crn":"7052970626","licence":"202604/126","expiry":"13/04/2029","flag":"Licence number 126 also printed against Securine"},{"id":"E123","sector":"Insurance services provider","type":"Digital broker","name":"Tameeni","legal":"","activity":"Insurance aggregator","crn":"7031640381","licence":"202305/1","expiry":"30/03/2027","flag":""},{"id":"E124","sector":"Insurance services provider","type":"Digital broker","name":"Elyzam","legal":"","activity":"Insurance aggregator","crn":"7009410726","licence":"202306/2","expiry":"27/05/2029","flag":""},{"id":"E125","sector":"Insurance services provider","type":"Digital broker","name":"Wazen","legal":"","activity":"Insurance aggregator","crn":"7023666907","licence":"202410/3","expiry":"31/10/2027","flag":""},{"id":"E126","sector":"Insurance services provider","type":"Digital broker","name":"Offer","legal":"","activity":"Insurance aggregator","crn":"7025523544","licence":"202505/4","expiry":"17/05/2028","flag":""},{"id":"E127","sector":"Insurance services provider","type":"Digital broker","name":"Lead Insure","legal":"","activity":"Insurance aggregator","crn":"7009807459","licence":"202507/5","expiry":"10/01/2028","flag":""},{"id":"E128","sector":"Insurance services provider","type":"Digital broker","name":"Ananas Alkhadra","legal":"","activity":"Insurance aggregator","crn":"7050032221","licence":"202507/6","expiry":"19/07/2029","flag":""},{"id":"E129","sector":"Insurance services provider","type":"Digital broker","name":"Quick Policy","legal":"","activity":"Insurance aggregator","crn":"7039008045","licence":"202610/7","expiry":"21/10/2027","flag":""},{"id":"E130","sector":"Insurance services provider","type":"Digital broker","name":"Shahin Digital","legal":"","activity":"Insurance aggregator","crn":"7026765284","licence":"2026/8","expiry":"9/11/2029","flag":""},{"id":"E131","sector":"Insurance services provider","type":"Agency","name":"Almuhit Alhadith","legal":"","activity":"Insurance agent","crn":"7001547970","licence":"20084/4","expiry":"13/01/2048","flag":""},{"id":"E132","sector":"Insurance services provider","type":"Agency","name":"Waad","legal":"","activity":"Insurance agent","crn":"7001699334","licence":"20101/15","expiry":"14/08/2027","flag":""},{"id":"E133","sector":"Insurance services provider","type":"Agency","name":"Alaried","legal":"","activity":"Insurance agent","crn":"7001601934","licence":"20105/20","expiry":"و ل","flag":""},{"id":"E134","sector":"Insurance services provider","type":"Agency","name":"Rand Insurance Agent","legal":"","activity":"Insurance agent","crn":"7001685754","licence":"20109/23","expiry":"و ل","flag":""},{"id":"E135","sector":"Insurance services provider","type":"Agency","name":"Albabtain","legal":"","activity":"Insurance agent","crn":"7001776454","licence":"20112/26","expiry":"و ل","flag":""},{"id":"E136","sector":"Insurance services provider","type":"Agency","name":"Fajr","legal":"","activity":"Insurance agent","crn":"7001787444","licence":"201112/36","expiry":"و ل","flag":""},{"id":"E137","sector":"Insurance services provider","type":"Agency","name":"Wattad Alwatania","legal":"","activity":"Insurance agent","crn":"7001692495","licence":"201112/37","expiry":"و ل","flag":""},{"id":"E138","sector":"Insurance services provider","type":"Agency","name":"Amaliat Altaamin","legal":"","activity":"Insurance agent","crn":"7001738066","licence":"20123/46","expiry":"و ل","flag":""},{"id":"E139","sector":"Insurance services provider","type":"Agency","name":"Altawun Almutahida","legal":"","activity":"Insurance agent","crn":"7001756464","licence":"20124/47","expiry":"و ل","flag":""},{"id":"E140","sector":"Insurance services provider","type":"Agency","name":"Madad Alaman","legal":"","activity":"Insurance agent","crn":"7001744916","licence":"201204/49","expiry":"و ل","flag":""},{"id":"E141","sector":"Insurance services provider","type":"Agency","name":"Toba","legal":"","activity":"Insurance agent","crn":"7001725030","licence":"20124/52","expiry":"و ل","flag":""},{"id":"E142","sector":"Insurance services provider","type":"Agency","name":"Alhada","legal":"","activity":"Insurance agent","crn":"7001700322","licence":"201205/56","expiry":"و ل","flag":""},{"id":"E143","sector":"Insurance services provider","type":"Agency","name":"Tamayouz Altaamin","legal":"","activity":"Insurance agent","crn":"7001817837","licence":"20127/61","expiry":"و ل","flag":""},{"id":"E144","sector":"Insurance services provider","type":"Agency","name":"Osous","legal":"","activity":"Insurance agent","crn":"7001725014","licence":"20129/67","expiry":"و ل","flag":""},{"id":"E145","sector":"Insurance services provider","type":"Agency","name":"Almuetameda","legal":"","activity":"Insurance agent","crn":"7001691059","licence":"201210/70","expiry":"و ل","flag":""},{"id":"E146","sector":"Insurance services provider","type":"Agency","name":"Aluwla","legal":"","activity":"Insurance agent","crn":"7001741656","licence":"20131/73","expiry":"و ل","flag":""},{"id":"E147","sector":"Insurance services provider","type":"Agency","name":"Majal Alwefaq","legal":"","activity":"Insurance agent","crn":"7001844351","licence":"20142/78","expiry":"و ل","flag":""},{"id":"E148","sector":"Insurance services provider","type":"Agency","name":"Kafalah","legal":"","activity":"Insurance agent","crn":"7009280012","licence":"20155/89","expiry":"31/01/2027","flag":""},{"id":"E149","sector":"Insurance services provider","type":"Agency","name":"Alpha","legal":"","activity":"Insurance agent","crn":"7009393617","licence":"20166/94","expiry":"09/09/2028","flag":""},{"id":"E150","sector":"Insurance services provider","type":"Agency","name":"Tree Digital","legal":"","activity":"Insurance agent, third party administrator","crn":"7030142249","licence":"202211/100","expiry":"28/10/2028","flag":""},{"id":"E151","sector":"Insurance services provider","type":"Agency","name":"Manafith","legal":"","activity":"Insurance agent","crn":"7031266419","licence":"202305/101","expiry":"26/04/2029","flag":""},{"id":"E152","sector":"Insurance services provider","type":"Agency","name":"Waad AlRaqmi","legal":"","activity":"Insurance agent, third party administrator","crn":"7036156854","licence":"202605/102","expiry":"13/05/2027","flag":""},{"id":"E153","sector":"Insurance services provider","type":"Consultancy","name":"ACE Gallagher Insurance Consulting","legal":"","activity":"Insurance consulting","crn":"7001548333","licence":"20083/1","expiry":"10/09/2028","flag":""},{"id":"E154","sector":"Insurance services provider","type":"Consultancy","name":"Altawuniya Insurance Consulting","legal":"","activity":"Insurance consulting","crn":"7001523989","licence":"20085/5","expiry":"05/01/2029","flag":""},{"id":"E155","sector":"Insurance services provider","type":"Consultancy","name":"Dar Altafakr","legal":"","activity":"Insurance consulting","crn":"7001817928","licence":"20142/8","expiry":"30/06/2027","flag":""},{"id":"E156","sector":"Insurance services provider","type":"Actuarial","name":"Nitaq","legal":"","activity":"Actuarial services","crn":"7001695472","licence":"20116/2","expiry":"06/09/2028","flag":""},{"id":"E157","sector":"Insurance services provider","type":"Actuarial","name":"Alkhwarizmi","legal":"","activity":"Actuarial services","crn":"7010464449","licence":"20166/3","expiry":"09/03/2027","flag":""},{"id":"E158","sector":"Insurance services provider","type":"Actuarial","name":"Milliman Saudi Arabia","legal":"","activity":"Actuarial services","crn":"7005421552","licence":"201907/4","expiry":"11/07/2028","flag":""},{"id":"E159","sector":"Insurance services provider","type":"Actuarial","name":"CAIS","legal":"","activity":"Actuarial services","crn":"7004612730","licence":"20206/5","expiry":"25/04/2027","flag":""},{"id":"E160","sector":"Insurance services provider","type":"Actuarial","name":"Lux Actuaries Saudi","legal":"","activity":"Actuarial services","crn":"7023277812","licence":"202112/6","expiry":"17/12/2027","flag":""},{"id":"E161","sector":"Insurance services provider","type":"Actuarial","name":"Bdri","legal":"","activity":"Actuarial services","crn":"7027592141","licence":"202205/7","expiry":"29/04/2027","flag":""},{"id":"E162","sector":"Insurance services provider","type":"Actuarial","name":"SHMA Arabia","legal":"","activity":"Actuarial services","crn":"7028387657","licence":"202209/8","expiry":"02/08/2028","flag":""},{"id":"E163","sector":"Insurance services provider","type":"Actuarial","name":"PKF Actuarial","legal":"","activity":"Actuarial services","crn":"7026899034","licence":"202406/9","expiry":"25/06/2027","flag":""},{"id":"E164","sector":"Insurance services provider","type":"Actuarial","name":"Shielders Dar Mousa","legal":"","activity":"Actuarial services","crn":"7035184998","licence":"202411/10","expiry":"18/11/2027","flag":""},{"id":"E165","sector":"Insurance services provider","type":"Actuarial","name":"Deloitte Actuarial Services","legal":"","activity":"Actuarial services","crn":"7042284195","licence":"202504/11","expiry":"12/04/2028","flag":""},{"id":"E166","sector":"Insurance services provider","type":"Loss adjuster","name":"Najm for Insurance Services","legal":"","activity":"Assessor and loss adjuster, third party administrator","crn":"7001533442","licence":"2007/1","expiry":"12/05/2028","flag":""},{"id":"E167","sector":"Insurance services provider","type":"Loss adjuster","name":"Charles Taylor Adjusting Saudi Arabia","legal":"","activity":"Assessor and loss adjuster","crn":"7001522973","licence":"2008/2","expiry":"10/01/2027","flag":""},{"id":"E168","sector":"Insurance services provider","type":"Loss adjuster","name":"McLarens Young Saudi","legal":"","activity":"Assessor and loss adjuster","crn":"7001567812","licence":"20085/3","expiry":"19/01/2027","flag":""},{"id":"E169","sector":"Insurance services provider","type":"Loss adjuster","name":"Sedgwick Arabia","legal":"","activity":"Assessor and loss adjuster","crn":"7001584510","licence":"200812/5","expiry":"25/09/2027","flag":""},{"id":"E170","sector":"Insurance services provider","type":"Loss adjuster","name":"Ahmad Omar Mohamed Badahidouh","legal":"","activity":"Assessor and loss adjuster","crn":"7001403174","licence":"20091/6","expiry":"05/01/2028","flag":""},{"id":"E171","sector":"Insurance services provider","type":"Loss adjuster","name":"Naseem Almuhit","legal":"","activity":"Assessor and loss adjuster","crn":"7001675698","licence":"20107/8","expiry":"09/09/2028","flag":""},{"id":"E172","sector":"Insurance services provider","type":"Loss adjuster","name":"Albulur","legal":"","activity":"Assessor and loss adjuster","crn":"7001621262","licence":"20113/9","expiry":"30/11/2028","flag":""},{"id":"E173","sector":"Insurance services provider","type":"Loss adjuster","name":"Soulat","legal":"","activity":"Assessor and loss adjuster","crn":"7001733323","licence":"201209/10","expiry":"09/06/2027","flag":""},{"id":"E174","sector":"Insurance services provider","type":"Loss adjuster","name":"Matthews Daniel","legal":"","activity":"Assessor and loss adjuster","crn":"7001753925","licence":"201212/11","expiry":"12/08/2027","flag":""},{"id":"E175","sector":"Insurance services provider","type":"Loss adjuster","name":"Almueayinun Al-Arab","legal":"","activity":"Assessor and loss adjuster","crn":"7001703599","licence":"20132/12","expiry":"26/05/2027","flag":""},{"id":"E176","sector":"Insurance services provider","type":"Loss adjuster","name":"Alsharq Alawsat Alealamia","legal":"","activity":"Assessor and loss adjuster","crn":"7001773964","licence":"20133/13","expiry":"22/03/2027","flag":""},{"id":"E177","sector":"Insurance services provider","type":"Loss adjuster","name":"Alnobolaa","legal":"","activity":"Assessor and loss adjuster","crn":"7023416899","licence":"2021/17","expiry":"21/09/2027","flag":""},{"id":"E178","sector":"Insurance services provider","type":"Loss adjuster","name":"Risk Solutions","legal":"","activity":"Assessor and loss adjuster","crn":"7033706248","licence":"202407","expiry":"15/07/2027","flag":""},{"id":"E179","sector":"Insurance services provider","type":"Loss adjuster","name":"Maharat Al Taqdeer","legal":"","activity":"Assessor and loss adjuster","crn":"7038910100","licence":"202409","expiry":"23/09/2027","flag":""},{"id":"E180","sector":"Insurance services provider","type":"Loss adjuster","name":"Advanta","legal":"","activity":"Assessor and loss adjuster","crn":"7039758474","licence":"202511/20","expiry":"05/11/2028","flag":""},{"id":"E181","sector":"Insurance services provider","type":"Loss adjuster","name":"Falaat","legal":"","activity":"Assessor and loss adjuster","crn":"7053564675","licence":"202606/21","expiry":"08/06/2029","flag":""},{"id":"E182","sector":"Insurance services provider","type":"Claims administrator","name":"GlobeMed Saudi","legal":"","activity":"Third party administrator","crn":"7001463160","licence":"20083/1","expiry":"11/09/2028","flag":""},{"id":"E183","sector":"Insurance services provider","type":"Claims administrator","name":"Saudi NextCare","legal":"","activity":"Third party administrator","crn":"7001580856","licence":"20095/2","expiry":"2027/10/23","flag":""},{"id":"E184","sector":"Insurance services provider","type":"Claims administrator","name":"Aleinaya Alshamila","legal":"","activity":"Third party administrator","crn":"7001599658","licence":"20103/3","expiry":"22/09/2027","flag":""},{"id":"E185","sector":"Insurance services provider","type":"Claims administrator","name":"Gapcorp Saudi Arabia","legal":"","activity":"Third party administrator","crn":"7001629687","licence":"20111/7","expiry":"01/10/2028","flag":""},{"id":"E186","sector":"Insurance services provider","type":"Claims administrator","name":"Damanat Alkhalij","legal":"","activity":"Third party administrator","crn":"700182630","licence":"20163/13","expiry":"18/01/2028","flag":"ID has 9 digits, not 10"},{"id":"E187","sector":"Insurance services provider","type":"Claims administrator","name":"MERNI","legal":"","activity":"Third party administrator","crn":"7001893911","licence":"20161/14","expiry":"04/05/2027","flag":""},{"id":"E188","sector":"Insurance services provider","type":"Claims administrator","name":"Bupa Arabia TPA","legal":"","activity":"Third party administrator","crn":"7002570955","licence":"202204/17","expiry":"23/03/2028","flag":""},{"id":"E189","sector":"Insurance services provider","type":"Claims administrator","name":"Waypoint Systems Arabia","legal":"","activity":"Third party administrator","crn":"7042112396","licence":"202503/18","expiry":"16/03/2028","flag":""},{"id":"E190","sector":"Insurance services provider","type":"Claims administrator","name":"Al-Halloul Al-Muthal","legal":"","activity":"Third party administrator","crn":"7042366745","licence":"202503/19","expiry":"21/12/2027","flag":""},{"id":"E191","sector":"Insurance services provider","type":"Claims administrator","name":"Surety SA","legal":"","activity":"Third party administrator","crn":"7052981292","licence":"202602/20","expiry":"07/02/2029","flag":""}];
  const SOURCE = { title: 'Insurance Authority · Licensed Companies register', edition: '19 November 2026', url: 'https://www.ia.gov.sa/Licenses/Licensed%20Companies%2019November.pdf' };
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fmt = (dt) => String(dt.getUTCDate()).padStart(2, '0') + ' ' + MON[dt.getUTCMonth()] + ' ' + dt.getUTCFullYear();
  const parseToday = (s) => { const [d, m, y] = s.split(' '); return Date.UTC(+y, MON.indexOf(m), +d); };
  // Umm al-Qura Hijri to Gregorian, offline, using the browser's own calendar data.
  let hf = null; try { hf = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' }); } catch (e) {}
  const hParts = (t) => { const p = {}; hf.formatToParts(new Date(t)).forEach(x => { p[x.type] = parseInt(x.value, 10); }); return p; };
  const hijriToG = (d, m, y) => {
    if (!hf) return null;
    const est = Date.UTC(622, 6, 16) + Math.round(((y - 1) * 354.367 + (m - 1) * 29.53 + (d - 1)) * 86400000);
    for (let k = -45; k <= 45; k++) { const t = est + k * 86400000; const p = hParts(t); if (p.day === d && p.month === m && p.year === y) return t; }
    return null;
  };
  const gToHijri = (t) => { if (!hf) return ''; const p = hParts(t); return String(p.day).padStart(2, '0') + '/' + String(p.month).padStart(2, '0') + '/' + p.year + 'H'; };
  // Read one printed expiry. Returns { t, format, note }.
  const readExpiry = (raw) => {
    const s = (raw || '').trim();
    if (!s) return { t: null, format: 'Missing', note: 'No expiry in the source row' };
    let m = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
    if (m) return { t: Date.UTC(+m[1], +m[2] - 1, +m[3]), format: 'YYYY/MM/DD', note: 'Year-first format; the rest of the column is DD/MM/YYYY' };
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!m) return { t: null, format: 'Not legible', note: s === 'و ل' ? 'Expiry cell not legible in the PDF text' : 'Printed as "' + s + '", not a valid date' };
    const d = +m[1], mo = +m[2], y = +m[3];
    if (y < 1500) { const t = hijriToG(d, mo, y); return { t, format: 'Hijri', note: 'Hijri date in a Gregorian column' }; }
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return { t: null, format: 'Not legible', note: 'Printed as "' + s + '", not a valid date' };
    const t = Date.UTC(y, mo - 1, d);
    if (y > 2040) return { t, format: 'Gregorian', note: 'Implausible expiry year ' + y };
    return { t, format: 'Gregorian', note: '' };
  };
  const statusOf = (e, todayStr) => {
    const r = readExpiry(e.expiry); const now = parseToday(todayStr || D.today);
    let status;
    if (r.t == null) status = 'Date needs review';
    else if (r.t < now) status = 'Expired';
    else if (/Implausible/.test(r.note)) status = 'Date needs review';
    else if (r.t - now <= 90 * 86400000) status = 'Renewal due';
    else status = 'Active';
    return { status, format: r.format, note: r.note, greg: r.t != null ? fmt(new Date(r.t)) : '', hijri: r.t != null ? gToHijri(r.t) : '', days: r.t != null ? Math.round((r.t - now) / 86400000) : null };
  };
  const TYPES = ['Insurer', 'Reinsurer', 'Foreign branch', 'Broker', 'Reinsurance broker', 'Digital broker', 'Agency', 'Loss adjuster', 'Claims administrator', 'Actuarial', 'Consultancy'];
  D.market = { source: SOURCE, entities, types: TYPES, statusOf, readExpiry, hijriToG, gToHijri };
})();

// ---- Article 76 licence-withdrawal watch (Job 3).
// Ground text: Implementing Regulations of the Cooperative Insurance Companies Control Law, Art. 76(1)(a) to (k),
// official English and Arabic as printed in the bilingual edition. One Arabic word in (g) is not legible in the copy used; shown as "…".
// The monitors, thresholds and company figures below are MOCK and are Hawkma's design, not the regulation's.
(function () {
  const D = window.HAWKMA_DATA;
  const LEAD_EN = 'SAMA shall request the license withdrawal of the Company or the Insurance and Reinsurance Services Provider in the following cases:';
  const LEAD_AR = 'للمؤسسة طلب سحب ترخيص الشركة أو أي من أصحاب المهن الحرة في الحالات الآتية:';
  const G = (k, en, ar, title, owner, obs, monitor) => ({ k, en, ar, title, owner, obs, monitor });
  const grounds = [
    G('a', 'No business activities for a period of six months from the issuance date of the license.', 'إذا لم يمارس النشاط المرخص له خلال ستة أشهر.', 'Dormancy', 'Faisal', ['OB-005'], 'Days since the last policy was sold through the platform. Watch at 90 days, at risk at 150.'),
    G('b', 'None compliance with the Law and this Implementing Regulations.', 'إذا لم تف الشركة أو صاحب المهنة الحرة بمتطلبات النظام أو اللائحة.', 'Non-compliance with the Law or Regulations', 'Rand', [], 'Open gaps in the obligation register. Any high-risk gap is at risk; any other gap is watch.'),
    G('c', 'Providing SAMA with false information in its licensing application.', 'إذ تبين للمؤسسة أن مقدم الطلب قد تعمد تزويدها بمعلومات أو بيانات غير صحيحة.', 'False information to the regulator', 'Rand', ['OB-055'], 'Every submission to the regulator has a named preparer and a second reviewer before it is sent.'),
    G('d', 'Conducting its business and affairs in a manner that threatens to make it insolvent or that it is hazardous to its policyholders, stockholders, or the public.', 'إذا تبين للمؤسسة أن حقوق المؤمن لهم أو المستفيدين أو المساهمين معرضة للضياع نتيجة للطريقة التي يمارس بها النشاط.', 'Conduct hazardous to clients or shareholders', 'Rand', [], 'Open gaps in the Client Rights and Market Conduct categories of the register.'),
    G('e', 'Insolvency, or its assets are not sufficient for carrying on its business.', 'إذا أفلست الشركة أو أفلس صاحب المهنة الحرة مما يجعلهما غير قادرين على الوفاء بالتزاماتهما.', 'Insolvency', 'Sara', [], 'Cash runway in months against an internal floor of 12 months.'),
    G('f', 'The business is fraudulently conducted.', 'إذا مارست الشركة أو صاحب المهنة الحرة النشاط بأسلوب متعمد للنصب والاحتيال.', 'Fraudulent conduct', 'Rand', [], 'Open internal conduct investigations, from the compliance case log.'),
    G('g', 'The paid up capital falls below the prescribed minimum limit or failure to fulfill the provisions of Article 68.', 'إذا انخفض رأس المال عن الحد الأدنى المقرر أو لم … الشركة بما ورد في المادة (الثامنة والستون).', 'Capital below the prescribed minimum', 'Sara', [], 'Paid-up capital against the minimum the Authority sets for the licence.'),
    G('h', 'The business or volume of activities falls to a limit that SAMA finds unviable to operate under.', 'إذا انخفض النشاط التأميني في فروع التأمين إلى المستوى الذي ترى معه المؤسسة عدم فعالية أدائه.', 'Activity falls to an unviable level', 'Faisal', [], 'Policies sold per month. Watch if a month falls more than 25% below the previous one.'),
    G('i', 'Refusal or delay of payments due to beneficiaries without just cause.', 'إذا رفضت الشركة دفع المطالبات المستحقة للمستفيدين بدون وجه حق.', 'Delayed payments to beneficiaries', 'Sara', ['OB-056'], 'Refunds and claim pass-throughs owed to clients, against their due dates.'),
    G('j', 'Refusal to be examined or to produce its accounts, records, or files for examination by SAMA.', 'إذا منعت الشركة أو صاحب المهنة الحرة فريق التفتيش المكلف من قبل المؤسسة عن أداء مهمته في فحص السجلات.', 'Refusing examination', 'Rand', ['OB-057'], 'A named inspection liaison, and the inspection pack has been exported at least once.'),
    G('k', 'Failure to pay a final judgment against it related to its insurance operation.', 'إذا امتنعت الشركة أو صاحب المهنة الحرة عن تنفيذ حكم نهائي صادر في أي من المنازعات التأمينية.', 'Unpaid final judgment', 'Sara', ['OB-058'], 'Final judgments in insurance disputes and whether each has been executed.'),
  ];
  // MOCK company signals
  const signals = {
    lastPolicySold: '02 Dec 2026',
    cashRunwayMonths: 14, runwayFloor: 12,
    openConductCases: 0,
    paidUpCapital: 'SAR 10,000,000 (mock)', capitalMinimum: null,
    monthlyPolicies: [['Sep 2026', 412], ['Oct 2026', 455], ['Nov 2026', 498]],
    inspectionLiaison: 'Rand Al-Kharashi',
    judgments: [],
  };
  const submissions = [
    { id: 'S1', name: 'Licence application draft v3', to: 'Insurance Authority', due: '10 Jan 2027', preparer: 'Sara', reviewer: 'Rand' },
    { id: 'S2', name: 'Sandbox monthly report, November 2026', to: 'Insurance Authority sandbox team', due: '07 Dec 2026', preparer: 'Noura', reviewer: null },
  ];
  const payments = [
    { id: 'P1', what: 'Premium refund, cancelled motor policy (client C-1042)', amount: 'SAR 1,240', due: '29 Nov 2026', paid: null },
    { id: 'P2', what: 'Claim pass-through from partner insurer (client C-0981)', amount: 'SAR 6,800', due: '06 Dec 2026', paid: null },
    { id: 'P3', what: 'Premium refund, duplicate payment (client C-1107)', amount: 'SAR 315', due: '25 Nov 2026', paid: '24 Nov 2026' },
  ];
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const t = (s) => { const [d, m, y] = s.split(' '); return Date.UTC(+y, MON.indexOf(m), +d); };
  const days = (a, b) => Math.round((t(b) - t(a)) / 86400000);
  // ctx: { obligations, audit, payments, submissions, today }
  const evaluate = (ctx) => {
    const obs = ctx.obligations; const today = ctx.today || D.today;
    const has = (id) => obs.find(o => o.id === id);
    const gaps = obs.filter(o => o.status === 'Gap');
    const out = {};
    const set = (k, status, signal, detail) => { out[k] = { status, signal, detail: detail || [] }; };
    { const n = days(signals.lastPolicySold, today); set('a', n >= 150 ? 'At risk' : n >= 90 ? 'Watch' : 'Clear', n + (n === 1 ? ' day' : ' days') + ' since the last policy sold (' + signals.lastPolicySold + ')', ['The six-month clock runs from the licence issue date. Sandbox activity is tracked now so the record starts clean.']); }
    { const hi = gaps.filter(o => o.risk === 'High'); set('b', hi.length ? 'At risk' : gaps.length ? 'Watch' : 'Clear', gaps.length + ' open gaps in the register, ' + hi.length + ' high risk', hi.slice(0, 4).map(o => o.id + ' · ' + o.title)); }
    { const un = ctx.submissions.filter(s => !s.reviewer); set('c', un.length ? 'Watch' : 'Clear', (ctx.submissions.length - un.length) + ' of ' + ctx.submissions.length + ' submissions have a second reviewer', un.map(s => s.name + ' · due ' + s.due + ' · no reviewer yet')); }
    { const g = gaps.filter(o => o.category === 'Client Rights' || o.category === 'Market Conduct'); const hi = g.filter(o => o.risk === 'High'); set('d', hi.length ? 'At risk' : g.length ? 'Watch' : 'Clear', g.length + ' open Client Rights and Market Conduct gaps', g.slice(0, 4).map(o => o.id + ' · ' + o.title)); }
    set('e', signals.cashRunwayMonths < signals.runwayFloor ? 'At risk' : 'Clear', signals.cashRunwayMonths + ' months of cash runway (internal floor ' + signals.runwayFloor + ')');
    set('f', signals.openConductCases ? 'At risk' : 'Clear', signals.openConductCases + ' open conduct investigations');
    set('g', signals.capitalMinimum == null ? 'Needs input' : 'Clear', 'Paid-up capital ' + signals.paidUpCapital + '; prescribed minimum not yet entered', ['Enter the minimum the Authority sets for the Insurtech Company licence. Hawkma does not assume a figure.']);
    { const m = signals.monthlyPolicies; const last = m[m.length - 1][1], prev = m[m.length - 2][1]; const drop = (prev - last) / prev; set('h', drop > 0.25 ? 'Watch' : 'Clear', last + ' policies in ' + m[m.length - 1][0] + ' (' + (last >= prev ? '+' : '') + Math.round((last - prev) / prev * 100) + '% on the month)', ['Viability is the Authority\'s judgment; this tracks the trend only.']); }
    { const open = ctx.payments.filter(p => !p.paid); const late = open.filter(p => t(p.due) < t(today)); set('i', late.length ? 'At risk' : open.length ? 'Watch' : 'Clear', late.length ? late.length + ' payment overdue to a client' + (late.length > 1 ? 's' : '') : open.length + ' payment due, none overdue', open.map(p => p.what + ' · ' + p.amount + ' · due ' + p.due + (t(p.due) < t(today) ? ' · ' + days(p.due, today) + ' days late' : ''))); }
    { const ex = ctx.audit.find(a => /Exported inspection pack/.test(a.what)); set('j', ex ? 'Clear' : 'Watch', 'Liaison: ' + signals.inspectionLiaison + '; inspection pack ' + (ex ? 'last exported ' + ex.when : 'never exported'), ex ? [] : ['Export the inspection pack from the obligation register once to rehearse.']); }
    set('k', signals.judgments.some(j => !j.executed) ? 'At risk' : 'Clear', signals.judgments.length + ' final judgments on record');
    grounds.forEach(g => { out[g.k].linked = g.obs.map(id => ({ id, inRegister: !!has(id), status: has(id) ? has(id).status : null })); });
    return out;
  };
  D.art76 = { leadEn: LEAD_EN, leadAr: LEAD_AR, ref: 'Implementing Regulations, Art. 76(1)', grounds, signals, submissions, payments, evaluate };
})();

// ---- Role-based profiles and register reconciliation (Job 4).
// Profiles and credentials are DEMO values for the prototype; no real accounts.
// The reconciliation reads the REAL register (D.market) and reports defects as found in the printed file.
(function () {
  const D = window.HAWKMA_DATA;
  D.profiles = [
    { key: 'insurer', role: 'Insurer', tag: 'Insurer profile', roleAr: 'شركة تأمين', org: 'Nuqta Insurtech', orgAr: 'نقطة للتقنية التأمينية', orgNote: 'Insurance Authority sandbox participant · applying for an Insurtech Company licence',
      mark: 'N', user: 'Rand Al-Kharashi', userRole: 'Head of Compliance', initials: 'RA', email: 'rand@nuqtainsurtech.sa', home: 'dashboard',
      nav: [['dashboard', 'Dashboard'], ['register', 'Obligation Register'], ['market', 'Licensed Market'], ['art76', 'Article 76 Watch'], ['readiness', 'Licensing Readiness'], ['updates', 'Regulatory Updates'], ['vault', 'Evidence Vault'], ['audit', 'Audit Trail'], ['settings', 'Settings']],
      blurb: 'Obligation register, Article 76 watch, licensing readiness and evidence.' },
    { key: 'reinsurer', role: 'Reinsurer', tag: 'Reinsurer profile', roleAr: 'شركة إعادة تأمين', org: 'Thabat Re', orgAr: 'ثبات لإعادة التأمين', orgNote: 'Fictional reinsurer for the demo · counterparty checks against the IA register',
      mark: 'T', user: 'Compliance officer', userRole: 'Thabat Re (fictional)', initials: 'CO', email: 'compliance@thabat-re.demo', home: 'counterparty',
      nav: [['counterparty', 'Counterparty Check'], ['market', 'Licensed Market'], ['audit', 'Audit Trail']],
      blurb: 'Check that every cedant, retrocessionaire and reinsurance broker is licensed and in date before binding.' },
    { key: 'authority', role: 'Insurance Authority', tag: 'Regulator profile', roleAr: 'هيئة التأمين', org: 'Insurance Authority', orgAr: 'هيئة التأمين', orgNote: 'Supervision view (demo) · all licensed entities and the register file',
      mark: 'IA', user: 'Supervision analyst', userRole: 'Demo profile', initials: 'SA', email: 'supervision@ia-demo.test', home: 'recon',
      nav: [['recon', 'Register Reconciliation'], ['market', 'Licensed Market'], ['audit', 'Audit Trail']],
      blurb: 'All 191 licensed entities and the defects in the published register file.' },
  ];

  const isMergedFlag = (f) => /merged|misaligned|split across|two licence|two expiry|not legible/i.test(f);
  // Returns the defect classes found in the printed register, computed from the rows.
  D.reconcile = (today) => {
    const M = D.market;
    const rows = M.entities.map(e => Object.assign({}, e, M.statusOf(e, today || D.today)));
    const pick = (fn, reading) => rows.filter(fn).map(e => ({ id: e.id, name: e.name, type: e.type, printed: e.expiry || '(blank)', licence: e.licence || '(blank)', crn: e.crn || '(blank)', reading: reading(e) }));
    const C = (key, title, titleAr, severity, what, fix, list) => ({ key, title, titleAr, severity, what, fix, n: list.length, list });
    const classes = [
      C('noStatus', 'No licence status column', 'لا يوجد عمود لحالة الترخيص', 'High',
        'The register lists every entity with an expiry date but says nothing about whether the licence is active, due for renewal, expired or suspended. A reader has to work it out row by row.',
        'Add a status column computed from the expiry date, and a suspension flag the Authority sets. Proposed values for today are shown below.',
        []),
      C('expired', 'Expired licence still listed', 'ترخيص منتهٍ ما زال مدرجاً', 'High',
        'The printed expiry is before today, but the entity is still in the published list of licensed companies.',
        'Confirm renewal and print the new expiry, or remove the entity from the licensed list.',
        pick(e => e.status === 'Expired', e => 'Expired ' + e.greg + ' (' + e.hijri + ')' + (e.format === 'Hijri' ? ', printed in Hijri' : ''))),
      C('hijri', 'Hijri date in a Gregorian column', 'تاريخ هجري في عمود ميلادي', 'Medium',
        'The expiry column is Gregorian (DD/MM/YYYY), but these cells hold Hijri dates. Read as Gregorian they are years 1441 to 1448.',
        'Store the calendar explicitly, or convert to Gregorian on the Umm al-Qura calendar before publishing. Conversions are shown.',
        pick(e => e.format === 'Hijri', e => '= ' + e.greg + ' Gregorian')),
      C('unreadable', 'Expiry cell not machine-readable', 'خانة انتهاء غير مقروءة', 'Medium',
        'The expiry cell extracts from the PDF as two Arabic letters, not a date. These may be Hijri dates set in an Arabic font; the published file does not let a machine tell.',
        'Publish the register as data (CSV or XLSX) alongside the PDF, with dates as text in one calendar.',
        pick(e => e.expiry === 'و ل', e => 'Unknown')),
      C('malformed', 'Malformed or implausible date', 'تاريخ غير صالح', 'Medium',
        'The printed value is not a valid date, or the year is implausibly far ahead.',
        'Correct the date against the licence certificate.',
        pick(e => (e.format === 'Not legible' && e.expiry !== 'و ل') || /Implausible/.test(e.note), e => e.note)),
      C('ymd', 'Year-first date format', 'صيغة تاريخ تبدأ بالسنة', 'Low',
        'The column is DD/MM/YYYY, but this row is printed YYYY/MM/DD. A parser reading the column format would fail or misread it.',
        'Use one date format for the whole column.',
        pick(e => e.format === 'YYYY/MM/DD', e => '= ' + e.greg)),
      C('blank', 'Expiry missing', 'تاريخ الانتهاء مفقود', 'Medium',
        'No expiry could be read for the row, usually because the row is merged with its neighbour in the PDF table.',
        'Print one entity per row with its own expiry.',
        pick(e => e.format === 'Missing', e => e.flag || 'No expiry printed')),
      C('id9', 'National ID with 9 digits', 'رقم موحد من 9 خانات', 'Low',
        'The unified national number is 10 digits. These rows print 9, so a lookup against the commercial register would fail.',
        'Check the ID against the commercial register and correct the missing digit.',
        pick(e => /^\d{9}$/.test(e.crn || ''), e => e.crn + ' (9 digits)')),
      C('licence', 'Licence number defects', 'أخطاء في رقم الترخيص', 'Medium',
        'One licence number is printed against two different companies, and one is printed as a date.',
        'Confirm each licence number against the licence certificate; licence numbers should be unique.',
        pick(e => /also printed against|printed as a date/.test(e.flag || ''), e => e.flag)),
      C('merged', 'Merged or misaligned table rows', 'صفوف مدمجة أو غير متطابقة', 'Low',
        'The PDF table text merges two entities into one row, splits one across two, or prints two values in one cell.',
        'Publish one entity per row; avoid merged cells in the source table.',
        pick(e => isMergedFlag(e.flag || ''), e => e.flag)),
    ];
    const statusDist = ['Active', 'Renewal due', 'Expired', 'Date needs review'].map(s => ({ s, n: rows.filter(e => e.status === s).length }));
    const affected = new Set(); classes.forEach(c => c.list.forEach(r => affected.add(r.id)));
    return { rows, classes, statusDist, affected: affected.size, total: rows.length };
  };
})();
