// Hawkmatech prototype data, Insurance Authority edition. The app reads window.HAWKMA_DATA once at load.
// Company, people, statuses, documents and dates are MOCK. Rule excerpts are the official English text of:
//   Insurtech Rules (قواعد التقنية المالية التأمينية), issued by SAMA Governor's decision 1/S/445 dated 08/01/1445H, published on ia.gov.sa
//   Implementing Regulations of the Cooperative Insurance Companies Control Law, Minister of Finance resolution 1/596 dated 01/03/1425H
// "SAMA" appears in excerpts because it is the issuer named in the source text.
(function () {
  // Today's date in Riyadh, from the device clock, as 'DD Mon YYYY'. Falls back to the device's own date.
  const TODAY = (() => {
    const M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    let d = new Date(), day = d.getDate(), mon = d.getMonth(), yr = d.getFullYear();
    try { const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Riyadh', day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d).forEach(x => { p[x.type] = +x.value; }); if (p.day && p.month && p.year) { day = p.day; mon = p.month - 1; yr = p.year; } } catch (e) {}
    return String(day).padStart(2, '0') + ' ' + M[mon] + ' ' + yr;
  })();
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
        { when: '14 Oct 2026', who: 'Hawkmatech', what: `Extracted from ${srcOf(ref)} baseline (${ref})` },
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
      log: [{ when: '02 Dec 2026', who: 'Hawkmatech', what: `Extracted from the Implementing Regulations (${ref.replace('Implementing Regs ', '')})` }, { when: '02 Dec 2026', who: 'Hawkmatech', what: `Proposed owner: ${users[owner].name}` }] });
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
    { id: 'U3', name: 'Unified Insurer–Provider Contract (public consultation)', file: 'istitlaa.scbc.gov.sa', reg: 'IA', type: 'Consultation draft', received: '01 Dec 2026', status: 'Tracked, not binding', found: 0, closes: '22 Dec 2026',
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
    { when: '02 Dec 2026 09:12', who: 'Hawkmatech', what: 'Extracted 6 new and 2 changed obligations from the Implementing Regulations', ob: 'U1', source: 'Extraction' },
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
    { when: '14 Oct 2026 08:55', who: 'Hawkmatech', what: 'Extracted baseline register from the Insurtech Rules, Articles 1 to 13', ob: 'Register', source: 'Extraction' },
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
  const entities = [{"id":"E001","sector":"Insurance and reinsurance","type":"Insurer","name":"Tawuniya","legal":"The Company for Cooperative Insurance","activity":"General, Health, Protection and savings, Reinsurance","crn":"7000911508","licence":"200412/1","expiry":"12/04/2028","flag":""},{"id":"E002","sector":"Insurance and reinsurance","type":"Insurer","name":"Malath","legal":"Malath Cooperative Insurance Co.","activity":"General, Health","crn":"7001519912","licence":"20079/2","expiry":"25/02/2028","flag":""},{"id":"E003","sector":"Insurance and reinsurance","type":"Insurer","name":"MEDGULF","legal":"The Mediterranean and Gulf Cooperative Insurance and Reinsurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001548317","licence":"20079/3","expiry":"25/02/2028","flag":""},{"id":"E004","sector":"Insurance and reinsurance","type":"Insurer","name":"Salama","legal":"Salama Cooperative Insurance Co.","activity":"General, Health","crn":"7001523724","licence":"20079/4","expiry":"25/02/2028","flag":""},{"id":"E005","sector":"Insurance and reinsurance","type":"Insurer","name":"Arabian Shield","legal":"Arabian Shield Cooperative Insurance Company","activity":"General, Health, Protection and savings","crn":"7001527816","licence":"20079/6","expiry":"22/11/2028","flag":""},{"id":"E006","sector":"Insurance and reinsurance","type":"Insurer","name":"SAICO","legal":"Saudi Arabian Cooperative Insurance Company","activity":"General, Health, Protection and savings","crn":"7001539720","licence":"20079/8","expiry":"24/02/2028","flag":""},{"id":"E007","sector":"Insurance and reinsurance","type":"Insurer","name":"Gulf Union Al Ahlia","legal":"Gulf Union Al Ahlia Cooperative Insurance Co.","activity":"General, Health, Protection and savings","crn":"7001532279","licence":"20079/9","expiry":"24/02/2028","flag":""},{"id":"E008","sector":"Insurance and reinsurance","type":"Insurer","name":"Mutakamela","legal":"Mutakamela Insurance Company","activity":"General, Health, Protection and savings","crn":"7001537161","licence":"20083/11","expiry":"21/08/2028","flag":""},{"id":"E009","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Etihad","legal":"Al-Etihad Cooperative Insurance Co.","activity":"General, Health","crn":"7001549059","licence":"20083/12","expiry":"10/09/2028","flag":""},{"id":"E010","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Sagr","legal":"Al Sagr Cooperative Insurance Company","activity":"General, Health","crn":"7001544472","licence":"20083/13","expiry":"11/09/2028","flag":""},{"id":"E011","sector":"Insurance and reinsurance","type":"Insurer","name":"Wafa","legal":"Saudi Indian Company for Cooperative Insurance","activity":"General, Health, Protection and savings","crn":"7001534630","licence":"20086/14","expiry":"03/06/1441","flag":""},{"id":"E012","sector":"Insurance and reinsurance","type":"Insurer","name":"Arabia Insurance","legal":"Arabia Insurance Cooperative Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001527667","licence":"20086/15","expiry":"01/12/2028","flag":""},{"id":"E013","sector":"Insurance and reinsurance","type":"Insurer","name":"Walaa","legal":"Walaa Cooperative Insurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001526578","licence":"20087/16","expiry":"15/12/2028","flag":""},{"id":"E014","sector":"Insurance and reinsurance","type":"Reinsurer","name":"Saudi Re","legal":"Saudi Reinsurance Company","activity":"Reinsurance","crn":"7001556021","licence":"20087/17","expiry":"03/01/2029","flag":""},{"id":"E015","sector":"Insurance and reinsurance","type":"Insurer","name":"Bupa Arabia","legal":"Bupa Arabia for Cooperative Insurance Company","activity":"General, Health","crn":"7001571327","licence":"20088/18","expiry":"24/01/2029","flag":""},{"id":"E016","sector":"Insurance and reinsurance","type":"Insurer","name":"UCA","legal":"United Cooperative Assurance","activity":"General, Health","crn":"7001559389","licence":"200812/19","expiry":"05/07/2027","flag":""},{"id":"E017","sector":"Insurance and reinsurance","type":"Insurer","name":"ACIG","legal":"Allied Cooperative Insurance Group","activity":"General, Health","crn":"7001535694","licence":"20095/21","expiry":"26/11/2027","flag":""},{"id":"E018","sector":"Insurance and reinsurance","type":"Insurer","name":"Al Rajhi Takaful","legal":"Al Rajhi Takaful","activity":"General, Health, Protection and savings","crn":"7001593321","licence":"200911/22","expiry":"03/06/2027","flag":""},{"id":"E019","sector":"Insurance and reinsurance","type":"Insurer","name":"Chubb Arabia","legal":"Chubb Arabia Cooperative Insurance Company","activity":"General, Protection and savings","crn":"7001632319","licence":"200912/23","expiry":"23/06/2027","flag":""},{"id":"E020","sector":"Insurance and reinsurance","type":"Insurer","name":"LIVA","legal":"LIVA Insurance Co.","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001609481","licence":"200912/24","expiry":"30/06/2027","flag":""},{"id":"E021","sector":"Insurance and reinsurance","type":"Insurer","name":"GIG","legal":"Gulf Insurance Group Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7001607683","licence":"20101/25","expiry":"13/08/2027","flag":""},{"id":"E022","sector":"Insurance and reinsurance","type":"Insurer","name":"Gulf General","legal":"Gulf General Cooperative Insurance Company","activity":"General, Health","crn":"7001641419","licence":"20103/26","expiry":"20/09/2027","flag":""},{"id":"E023","sector":"Insurance and reinsurance","type":"Insurer","name":"Wataniya","legal":"Wataniya Insurance Company","activity":"General, Protection and savings","crn":"7001629364","licence":"20106/29","expiry":"02/01/2028","flag":""},{"id":"E024","sector":"Insurance and reinsurance","type":"Insurer","name":"Amana","legal":"Amana Cooperative Insurance","activity":"General, Health","crn":"7001626717","licence":"20107/30","expiry":"22/01/2028","flag":""},{"id":"E025","sector":"Insurance and reinsurance","type":"Insurer","name":"Saudi Enaya","legal":"Saudi Enaya Cooperative Insurance Company","activity":"Health","crn":"7001703672","licence":"20128/32","expiry":"24/10/1448","flag":""},{"id":"E026","sector":"Insurance and reinsurance","type":"Insurer","name":"Aljazira Takaful","legal":"Aljazira Takaful Taawuni Co.","activity":"General, Health, Protection and savings","crn":"7001791990","licence":"201312/34","expiry":"08/08/2028","flag":""},{"id":"E027","sector":"Insurance and reinsurance","type":"Insurer","name":"Dhamanat","legal":"Saudi Mortgage Guarantee Services Company","activity":"General, Protection and savings","crn":"7033024162","licence":"202307/37","expiry":"03/06/2029","flag":""},{"id":"E028","sector":"Insurance and reinsurance","type":"Reinsurer","name":"Riyadh Re","legal":"Riyadh Reinsurance Company","activity":"Reinsurance","crn":"7052384265","licence":"202511/39","expiry":"08/11/2028","flag":""},{"id":"E029","sector":"Foreign branch","type":"Foreign branch","name":"Cigna Worldwide (Saudi branch)","legal":"Branch of Cigna Worldwide Insurance Company","activity":"Health","crn":"7030409622","licence":"202301/36","expiry":"08/12/2028","flag":""},{"id":"E030","sector":"Foreign branch","type":"Foreign branch","name":"Orient (Saudi branch)","legal":"Branch of Orient Insurance Company","activity":"General, Health, Protection and savings, Reinsurance","crn":"7041839510","licence":"202412/38","expiry":"21/12/2027","flag":""},{"id":"E031","sector":"Insurance services provider","type":"Broker","name":"Alwatania","legal":"","activity":"Insurance broker, aggregator","crn":"7001599450","licence":"20082/1","expiry":"06/09/2028","flag":""},{"id":"E032","sector":"Insurance services provider","type":"Broker","name":"Wajeef","legal":"","activity":"Insurance broker","crn":"7001523138","licence":"20082/2","expiry":"18/01/2027","flag":""},{"id":"E033","sector":"Insurance services provider","type":"Broker","name":"Hulul","legal":"","activity":"Insurance broker","crn":"7001548002","licence":"20082/3","expiry":"28/06/2029","flag":""},{"id":"E034","sector":"Insurance services provider","type":"Broker","name":"Bayt Altaamin","legal":"","activity":"Insurance broker","crn":"7001525034","licence":"20083/4","expiry":"30/08/2028","flag":""},{"id":"E035","sector":"Insurance services provider","type":"Broker","name":"Alealamia Almutahida","legal":"","activity":"Insurance broker","crn":"7001561955","licence":"20083/5","expiry":"31/08/2028","flag":""},{"id":"E036","sector":"Insurance services provider","type":"Broker","name":"Ace Gallagher","legal":"","activity":"Insurance broker, aggregator","crn":"7001547657","licence":"20083/6","expiry":"26/02/2029","flag":""},{"id":"E037","sector":"Insurance services provider","type":"Broker","name":"Alderaa Alakhdar","legal":"","activity":"Insurance broker","crn":"7001538391","licence":"20083/7","expiry":"16/08/2027","flag":""},{"id":"E038","sector":"Insurance services provider","type":"Broker","name":"Al-Uwlaa","legal":"","activity":"Insurance broker","crn":"7001544589","licence":"20083/9","expiry":"13/09/2028","flag":""},{"id":"E039","sector":"Insurance services provider","type":"Broker","name":"Al-Thaneyan","legal":"","activity":"Insurance broker","crn":"7001484562","licence":"20084/10","expiry":"05/10/2027","flag":""},{"id":"E040","sector":"Insurance services provider","type":"Broker","name":"Saudi Brokers","legal":"","activity":"Insurance broker","crn":"7000698063","licence":"20084/11","expiry":"19/11/2028","flag":""},{"id":"E041","sector":"Insurance services provider","type":"Broker","name":"Aon Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001589873","licence":"20084/16","expiry":"26/09/2028","flag":""},{"id":"E042","sector":"Insurance services provider","type":"Broker","name":"Al Mostashar","legal":"","activity":"Insurance broker","crn":"7001530398","licence":"20084/17","expiry":"06/10/2028","flag":""},{"id":"E043","sector":"Insurance services provider","type":"Broker","name":"Marsh Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001557284","licence":"20085/18","expiry":"08/11/2028","flag":""},{"id":"E044","sector":"Insurance services provider","type":"Broker","name":"Dar Alwisata Liltaamin","legal":"","activity":"Insurance broker","crn":"7001531891","licence":"20085/19","expiry":"06/08/2029","flag":""},{"id":"E045","sector":"Insurance services provider","type":"Broker","name":"Altheqa","legal":"","activity":"Insurance broker","crn":"7001558845","licence":"20086/20","expiry":"01/01/2029","flag":""},{"id":"E046","sector":"Insurance services provider","type":"Broker","name":"Daman","legal":"","activity":"Insurance broker","crn":"7001533061","licence":"20087/23","expiry":"16/02/2028","flag":""},{"id":"E047","sector":"Insurance services provider","type":"Broker","name":"Ittihad Wusata Altaamin","legal":"","activity":"Insurance broker","crn":"7001558696","licence":"20088/25","expiry":"15/02/2029","flag":""},{"id":"E048","sector":"Insurance services provider","type":"Broker","name":"Almamoon","legal":"","activity":"Insurance broker","crn":"7001564819","licence":"200810/28","expiry":"06/08/2029","flag":""},{"id":"E049","sector":"Insurance services provider","type":"Broker","name":"Elite","legal":"","activity":"Insurance broker, aggregator","crn":"7001564249","licence":"200811/29","expiry":"27/04/2029","flag":""},{"id":"E050","sector":"Insurance services provider","type":"Broker","name":"Nasco Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001557896","licence":"200812/31","expiry":"14/06/2029","flag":""},{"id":"E052","sector":"Insurance services provider","type":"Broker","name":"Safqat Alwathayiq","legal":"","activity":"Insurance broker","crn":"7001578876","licence":"20091/33","expiry":"18/07/2029","flag":""},{"id":"E053","sector":"Insurance services provider","type":"Broker","name":"Alkhalij","legal":"","activity":"Insurance broker","crn":"7001587471","licence":"20091/34","expiry":"22/06/2029","flag":""},{"id":"E054","sector":"Insurance services provider","type":"Broker","name":"Al Yamama","legal":"","activity":"Insurance broker","crn":"7001564272","licence":"20094/36","expiry":"03/01/2027","flag":""},{"id":"E055","sector":"Insurance services provider","type":"Broker","name":"Wasitaa Altheqa","legal":"","activity":"Insurance broker","crn":"7001576904","licence":"20096/37","expiry":"21/04/2027","flag":""},{"id":"E056","sector":"Insurance services provider","type":"Broker","name":"Al-Ahdaf Alkhalijia","legal":"","activity":"Insurance broker","crn":"7001580674","licence":"20097/38","expiry":"10/02/2027","flag":""},{"id":"E057","sector":"Insurance services provider","type":"Broker","name":"Almustaqila","legal":"","activity":"Insurance broker","crn":"7013002311","licence":"20102/42","expiry":"06/12/2027","flag":""},{"id":"E058","sector":"Insurance services provider","type":"Broker","name":"Waseet Alsahab","legal":"","activity":"Insurance broker","crn":"7001640379","licence":"20104/44","expiry":"08/02/2028","flag":""},{"id":"E059","sector":"Insurance services provider","type":"Broker","name":"Masarat Altaamin","legal":"","activity":"Insurance broker","crn":"7001616908","licence":"20106/47","expiry":"01/01/2028","flag":""},{"id":"E060","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Almuetamada","legal":"","activity":"Insurance broker, aggregator","crn":"7001617740","licence":"20111/50","expiry":"10/10/2028","flag":""},{"id":"E051","sector":"Insurance services provider","type":"Broker","name":"Fenchurch Faris","legal":"","activity":"Insurance broker","crn":"7001656664","licence":"20113/53","expiry":"14/10/2028","flag":""},{"id":"E061","sector":"Insurance services provider","type":"Broker","name":"Alaimtiaz","legal":"","activity":"Insurance broker","crn":"7001657696","licence":"20114/54","expiry":"16/04/2027","flag":""},{"id":"E062","sector":"Insurance services provider","type":"Broker","name":"Taghtiat Alkhalij","legal":"","activity":"Insurance broker","crn":"7015089530","licence":"20115/55","expiry":"11/02/2029","flag":""},{"id":"E063","sector":"Insurance services provider","type":"Broker","name":"Yaseer Mohammed Ahmad Bugshan","legal":"","activity":"Insurance broker","crn":"7001718365","licence":"20116/57","expiry":"18/09/2029","flag":""},{"id":"E064","sector":"Insurance services provider","type":"Broker","name":"Marina","legal":"","activity":"Insurance broker","crn":"7001664817","licence":"20117/58","expiry":"20/10/2026","flag":""},{"id":"E065","sector":"Insurance services provider","type":"Broker","name":"Saudi International","legal":"","activity":"Insurance broker","crn":"7001692172","licence":"20119/59","expiry":"29/05/2027","flag":""},{"id":"E066","sector":"Insurance services provider","type":"Broker","name":"Deraya","legal":"","activity":"Insurance broker","crn":"7001713440","licence":"201112/60","expiry":"07/07/2029","flag":""},{"id":"E067","sector":"Insurance services provider","type":"Broker","name":"Arkan","legal":"","activity":"Insurance broker","crn":"7001704340","licence":"201112/61","expiry":"15/07/2029","flag":""},{"id":"E068","sector":"Insurance services provider","type":"Broker","name":"Guardian Brokers","legal":"","activity":"Insurance broker","crn":"7001708093","licence":"201201/62","expiry":"29/08/2027","flag":""},{"id":"E069","sector":"Insurance services provider","type":"Broker","name":"Esnad","legal":"","activity":"Insurance broker","crn":"7001692180","licence":"20121/63","expiry":"18/08/2029","flag":""},{"id":"E070","sector":"Insurance services provider","type":"Broker","name":"Izar","legal":"","activity":"Insurance broker","crn":"7001774525","licence":"20135/66","expiry":"01/03/2027","flag":""},{"id":"E071","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Alshamila","legal":"","activity":"Insurance broker","crn":"7001793301","licence":"20136/67","expiry":"12/02/2028","flag":""},{"id":"E072","sector":"Insurance services provider","type":"Broker","name":"Wasitaa Almamlaka","legal":"","activity":"Insurance broker","crn":"7001768618","licence":"20137/68","expiry":"19/05/2028","flag":""},{"id":"E073","sector":"Insurance services provider","type":"Broker","name":"Chedid & Associates Saudi Arabia","legal":"","activity":"Insurance broker","crn":"7001862403","licence":"201310/69","expiry":"12/06/2028","flag":""},{"id":"E074","sector":"Insurance services provider","type":"Broker","name":"Daam","legal":"","activity":"Insurance broker","crn":"7001816631","licence":"201312/72","expiry":"27/07/2029","flag":""},{"id":"E075","sector":"Insurance services provider","type":"Broker","name":"Val","legal":"","activity":"Insurance broker","crn":"7001807200","licence":"20141/73","expiry":"21/08/2028","flag":""},{"id":"E076","sector":"Insurance services provider","type":"Broker","name":"Madarat Altaamin","legal":"","activity":"Insurance broker","crn":"7001824130","licence":"20142/75","expiry":"30/01/2027","flag":""},{"id":"E077","sector":"Insurance services provider","type":"Broker","name":"Nouran Aldhahbia","legal":"","activity":"Insurance broker","crn":"7001832919","licence":"20143/76","expiry":"30/07/1447","flag":""},{"id":"E078","sector":"Insurance services provider","type":"Broker","name":"Almakhatir Alrayiysia","legal":"","activity":"Insurance broker","crn":"7001815054","licence":"20144/77","expiry":"25/12/2028","flag":""},{"id":"E079","sector":"Insurance services provider","type":"Broker","name":"Yaqeen United","legal":"","activity":"Insurance broker","crn":"7001888424","licence":"20149/79","expiry":"29/09/2029","flag":""},{"id":"E080","sector":"Insurance services provider","type":"Broker","name":"Inaya Alwasit","legal":"","activity":"Insurance broker, aggregator","crn":"7001903785","licence":"20152/80","expiry":"30/09/2027","flag":""},{"id":"E081","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa Almasia","legal":"","activity":"Insurance broker, aggregator","crn":"7009167235","licence":"20158/82","expiry":"24/04/2030","flag":""},{"id":"E082","sector":"Insurance services provider","type":"Broker","name":"Namar","legal":"","activity":"Insurance broker","crn":"7009398889","licence":"20163/86","expiry":"26/04/2027","flag":""},{"id":"E083","sector":"Insurance services provider","type":"Broker","name":"Alwasit Aldhahabi","legal":"","activity":"Insurance broker","crn":"7009408449","licence":"20165/89","expiry":"16/02/2028","flag":""},{"id":"E084","sector":"Insurance services provider","type":"Broker","name":"Tawafoq Alwustaa","legal":"","activity":"Insurance broker, aggregator","crn":"7009443180","licence":"20168/90","expiry":"17/08/2028","flag":""},{"id":"E085","sector":"Insurance services provider","type":"Broker","name":"Alafdal","legal":"","activity":"Insurance broker","crn":"7009437315","licence":"20169/91","expiry":"13/06/2028","flag":""},{"id":"E086","sector":"Insurance services provider","type":"Broker","name":"Ofoq","legal":"","activity":"Insurance broker","crn":"7025553616","licence":"20172/93","expiry":"17/12/2028","flag":""},{"id":"E087","sector":"Insurance services provider","type":"Broker","name":"Artkom International","legal":"","activity":"Insurance broker","crn":"7010467475","licence":"20172/95","expiry":"26/12/2027","flag":""},{"id":"E088","sector":"Insurance services provider","type":"Broker","name":"Abdul Latif Jameel","legal":"","activity":"Insurance broker, aggregator","crn":"7003756769","licence":"201708/96","expiry":"19/06/2029","flag":""},{"id":"E115","sector":"Insurance services provider","type":"Broker","name":"Amin","legal":"","activity":"Insurance broker","crn":"7009770558","licence":"201711/97","expiry":"05/09/2029","flag":""},{"id":"E089","sector":"Insurance services provider","type":"Broker","name":"Mediator","legal":"","activity":"Insurance broker","crn":"7009436184","licence":"201802/98","expiry":"14/11/2029","flag":""},{"id":"E090","sector":"Insurance services provider","type":"Broker","name":"Altahaluf AlSaudi","legal":"","activity":"Insurance broker","crn":"7002603210","licence":"201804/99","expiry":"01/02/2030","flag":""},{"id":"E091","sector":"Insurance services provider","type":"Broker","name":"Alwathiqa","legal":"","activity":"Insurance broker","crn":"7002845266","licence":"201805/100","expiry":"12/03/2027","flag":""},{"id":"E092","sector":"Insurance services provider","type":"Broker","name":"Damln","legal":"","activity":"Insurance broker, aggregator","crn":"7004141136","licence":"201807/101","expiry":"18/05/2027","flag":""},{"id":"E093","sector":"Insurance services provider","type":"Broker","name":"Jadara Alalamia","legal":"","activity":"Insurance broker","crn":"7004540139","licence":"201812/102","expiry":"22/10/2027","flag":""},{"id":"E094","sector":"Insurance services provider","type":"Broker","name":"Kayan Alshaq Alawsat","legal":"","activity":"Insurance broker","crn":"7009147062","licence":"202011/103","expiry":"07/11/2027","flag":""},{"id":"E095","sector":"Insurance services provider","type":"Broker","name":"Yader","legal":"","activity":"Insurance broker","crn":"7009429973","licence":"202105/106","expiry":"26/04/2027","flag":""},{"id":"E096","sector":"Insurance services provider","type":"Broker","name":"Alasalah","legal":"","activity":"Insurance broker","crn":"7025855367","licence":"202203/110","expiry":"29/01/2028","flag":""},{"id":"E097","sector":"Insurance services provider","type":"Broker","name":"Wathiat Aman","legal":"","activity":"Insurance broker","crn":"7001600548","licence":"202302/113","expiry":"14/07/2027","flag":""},{"id":"E098","sector":"Insurance services provider","type":"Broker","name":"First Lighthouse","legal":"","activity":"Insurance broker","crn":"7032067014","licence":"202303/114","expiry":"27/01/2027","flag":""},{"id":"E099","sector":"Insurance services provider","type":"Broker","name":"Twaik","legal":"","activity":"Insurance broker","crn":"7026691910","licence":"202309/116","expiry":"23/08/2029","flag":""},{"id":"E100","sector":"Insurance services provider","type":"Broker","name":"Hassana","legal":"","activity":"Insurance broker","crn":"7034293477","licence":"202312/117","expiry":"13/12/2029","flag":""},{"id":"E101","sector":"Insurance services provider","type":"Broker","name":"WTW Insurance Broker","legal":"","activity":"Insurance broker","crn":"7038511692","licence":"202406/118","expiry":"24/06/2027","flag":""},{"id":"E102","sector":"Insurance services provider","type":"Broker","name":"Wethaq","legal":"","activity":"Insurance broker","crn":"7029244188","licence":"202412/119","expiry":"18/12/2027","flag":""},{"id":"E103","sector":"Insurance services provider","type":"Broker","name":"SABA Alwataniya","legal":"","activity":"Insurance broker","crn":"7042189824","licence":"202502/121","expiry":"10/02/2028","flag":""},{"id":"E104","sector":"Insurance services provider","type":"Broker","name":"Lockton Insurance Brokers","legal":"","activity":"Insurance broker","crn":"7050657795","licence":"202511/123","expiry":"02/11/2028","flag":""},{"id":"E105","sector":"Insurance services provider","type":"Broker","name":"Shory United","legal":"","activity":"Insurance broker, aggregator","crn":"7049238822","licence":"202511/124","expiry":"03/11/2028","flag":""},{"id":"E106","sector":"Insurance services provider","type":"Broker","name":"Tadamon Takaful","legal":"","activity":"Insurance broker","crn":"7049547545","licence":"202511/125","expiry":"19/11/2028","flag":""},{"id":"E107","sector":"Insurance services provider","type":"Broker","name":"Secureline","legal":"","activity":"Insurance broker","crn":"7054888362","licence":"202610/126","expiry":"21/10/2029","flag":"Licence serial 126 also printed against Lockton MENA Reinsurance Brokers (202604/126)"},{"id":"E108","sector":"Insurance services provider","type":"Reinsurance broker","name":"UIB Saudi","legal":"","activity":"Reinsurance broker","crn":"7001571707","licence":"20091/32","expiry":"22/06/2029","flag":""},{"id":"E109","sector":"Insurance services provider","type":"Reinsurance broker","name":"Chedid Re","legal":"","activity":"Reinsurance broker","crn":"7001606370","licence":"20102/43","expiry":"13/09/2027","flag":""},{"id":"E110","sector":"Insurance services provider","type":"Reinsurance broker","name":"RFIB Saudi Arabia","legal":"","activity":"Reinsurance broker","crn":"7001644678","licence":"20115/56","expiry":"25/12/2028","flag":""},{"id":"E111","sector":"Insurance services provider","type":"Reinsurance broker","name":"Afaq","legal":"","activity":"Reinsurance broker","crn":"7001791495","licence":"201311/70","expiry":"20/07/2028","flag":""},{"id":"E112","sector":"Insurance services provider","type":"Reinsurance broker","name":"Marsh Guy Carpenter Saudi Arabia","legal":"","activity":"Reinsurance broker","crn":"7021315846","licence":"202103/104","expiry":"10/02/2027","flag":""},{"id":"E113","sector":"Insurance services provider","type":"Reinsurance broker","name":"Nasco Arabia","legal":"","activity":"Reinsurance broker","crn":"7021457986","licence":"202105/105","expiry":"26/04/2027","flag":""},{"id":"E114","sector":"Insurance services provider","type":"Reinsurance broker","name":"Gallagher Reinsurance Brokers Limited Comoany","legal":"","activity":"Reinsurance broker","crn":"7023547347","licence":"202106/107","expiry":"11/05/2027","flag":""},{"id":"E116","sector":"Insurance services provider","type":"Reinsurance broker","name":"Aon Saudi Arabia (Reinsurance)","legal":"","activity":"Reinsurance broker","crn":"7025668901","licence":"202110/108","expiry":"31/08/2027","flag":""},{"id":"E117","sector":"Insurance services provider","type":"Reinsurance broker","name":"Wasattat Almamlaka","legal":"","activity":"Reinsurance broker","crn":"7025724845","licence":"202110/109","expiry":"06/09/2027","flag":""},{"id":"E118","sector":"Insurance services provider","type":"Reinsurance broker","name":"Fenchurch Faris","legal":"","activity":"Reinsurance broker","crn":"7030761709","licence":"202212/112","expiry":"08/11/2028","flag":""},{"id":"E119","sector":"Insurance services provider","type":"Reinsurance broker","name":"Re-Tech","legal":"","activity":"Reinsurance broker","crn":"7032017811","licence":"202309/115","expiry":"03/08/2029","flag":""},{"id":"E120","sector":"Insurance services provider","type":"Reinsurance broker","name":"WTW Reinsurance Broker","legal":"","activity":"Reinsurance broker","crn":"7039103473","licence":"202501/120","expiry":"01/01/2028","flag":""},{"id":"E121","sector":"Insurance services provider","type":"Reinsurance broker","name":"Howden Reinsurance Brokers","legal":"","activity":"Reinsurance broker","crn":"7043582563","licence":"202506/122","expiry":"16/06/2028","flag":""},{"id":"E122","sector":"Insurance services provider","type":"Reinsurance broker","name":"Lockton MENA Reinsurance Brokers","legal":"","activity":"Reinsurance broker","crn":"7052970626","licence":"202604/126","expiry":"13/04/2029","flag":"Licence serial 126 also printed against Secureline (202610/126)"},{"id":"E123","sector":"Insurance services provider","type":"Digital broker","name":"Tameeni","legal":"","activity":"Insurance aggregator","crn":"7031640381","licence":"202305/1","expiry":"30/03/2027","flag":""},{"id":"E124","sector":"Insurance services provider","type":"Digital broker","name":"Eltyzam","legal":"","activity":"Insurance aggregator","crn":"7009410726","licence":"202306/2","expiry":"27/05/2029","flag":""},{"id":"E125","sector":"Insurance services provider","type":"Digital broker","name":"Wazen","legal":"","activity":"Insurance aggregator","crn":"7023666907","licence":"202410/3","expiry":"31/10/2027","flag":""},{"id":"E126","sector":"Insurance services provider","type":"Digital broker","name":"Offer","legal":"","activity":"Insurance aggregator","crn":"7025523544","licence":"202505/4","expiry":"17/05/2028","flag":""},{"id":"E127","sector":"Insurance services provider","type":"Digital broker","name":"Lead Insure","legal":"","activity":"Insurance aggregator","crn":"7009807459","licence":"202507/5","expiry":"01/07/2028","flag":""},{"id":"E128","sector":"Insurance services provider","type":"Digital broker","name":"Ananas Alkhadra","legal":"","activity":"Insurance aggregator","crn":"7050032221","licence":"202507/6","expiry":"19/07/2029","flag":""},{"id":"E129","sector":"Insurance services provider","type":"Digital broker","name":"Quick Policy","legal":"","activity":"Insurance aggregator","crn":"7039008045","licence":"202610/7","expiry":"21/10/2027","flag":""},{"id":"E130","sector":"Insurance services provider","type":"Digital broker","name":"Shahin Digital","legal":"","activity":"Insurance aggregator","crn":"7026765284","licence":"202611/8","expiry":"9/11/2029","flag":""},{"id":"E131","sector":"Insurance services provider","type":"Agency","name":"Almuhit Alhadith","legal":"","activity":"Insurance agent","crn":"7001547970","licence":"20084/4","expiry":"13/01/1448","flag":""},{"id":"E132","sector":"Insurance services provider","type":"Agency","name":"Waad","legal":"","activity":"Insurance agent","crn":"7001699334","licence":"20101/15","expiry":"14/08/2027","flag":""},{"id":"E133","sector":"Insurance services provider","type":"Agency","name":"Alaried","legal":"","activity":"Insurance agent","crn":"7001601934","licence":"20105/20","expiry":"04/05/2027","flag":""},{"id":"E134","sector":"Insurance services provider","type":"Agency","name":"Rand Insurance Agent","legal":"","activity":"Insurance agent","crn":"7001685754","licence":"20109/23","expiry":"17/11/2025","flag":""},{"id":"E135","sector":"Insurance services provider","type":"Agency","name":"Albabtain","legal":"","activity":"Insurance agent","crn":"7001776454","licence":"20112/26","expiry":"01/01/2029","flag":""},{"id":"E136","sector":"Insurance services provider","type":"Agency","name":"Fajr","legal":"","activity":"Insurance agent","crn":"7001787444","licence":"201112/36","expiry":"23/02/1448","flag":""},{"id":"E137","sector":"Insurance services provider","type":"Agency","name":"Wattad Alwatania","legal":"","activity":"Insurance agent","crn":"7001692495","licence":"201112/37","expiry":"07/07/1445","flag":""},{"id":"E138","sector":"Insurance services provider","type":"Agency","name":"Amaliat Altaamin","legal":"","activity":"Insurance agent","crn":"7001738066","licence":"20123/46","expiry":"03/05/1445","flag":""},{"id":"E139","sector":"Insurance services provider","type":"Agency","name":"Altawun Almutahida","legal":"","activity":"Insurance agent","crn":"7001756464","licence":"20124/47","expiry":"20/05/1445","flag":""},{"id":"E140","sector":"Insurance services provider","type":"Agency","name":"Madad Alaman","legal":"","activity":"Insurance agent","crn":"7001744916","licence":"201204/49","expiry":"10/02/2028","flag":""},{"id":"E141","sector":"Insurance services provider","type":"Agency","name":"Toba","legal":"","activity":"Insurance agent","crn":"7001725030","licence":"20124/52","expiry":"07/01/2030","flag":""},{"id":"E142","sector":"Insurance services provider","type":"Agency","name":"Alhada","legal":"","activity":"Insurance agent","crn":"7001700322","licence":"201205/56","expiry":"09/12/2029","flag":""},{"id":"E143","sector":"Insurance services provider","type":"Agency","name":"Tamayouz Altaamin","legal":"","activity":"Insurance agent","crn":"7001817837","licence":"20127/61","expiry":"01/03/2030","flag":""},{"id":"E144","sector":"Insurance services provider","type":"Agency","name":"Osous","legal":"","activity":"Insurance agent","crn":"7001725014","licence":"20129/67","expiry":"11/05/2027","flag":""},{"id":"E145","sector":"Insurance services provider","type":"Agency","name":"Almuetameda","legal":"","activity":"Insurance agent","crn":"7001691059","licence":"201210/70","expiry":"21/06/2027","flag":""},{"id":"E146","sector":"Insurance services provider","type":"Agency","name":"Aluwla","legal":"","activity":"Insurance agent","crn":"7001741656","licence":"20131/73","expiry":"05/09/2027","flag":""},{"id":"E147","sector":"Insurance services provider","type":"Agency","name":"Majal Alwefaq","legal":"","activity":"Insurance agent","crn":"7001844351","licence":"20142/78","expiry":"20/05/1447","flag":""},{"id":"E148","sector":"Insurance services provider","type":"Agency","name":"Kafalah","legal":"","activity":"Insurance agent","crn":"7009280012","licence":"20155/89","expiry":"31/01/2027","flag":""},{"id":"E149","sector":"Insurance services provider","type":"Agency","name":"Alpha","legal":"","activity":"Insurance agent","crn":"7009393617","licence":"20166/94","expiry":"09/09/2028","flag":""},{"id":"E150","sector":"Insurance services provider","type":"Agency","name":"Tree Digital","legal":"","activity":"Insurance agent, third party administrator","crn":"7030142249","licence":"202211/100","expiry":"28/10/2028","flag":""},{"id":"E151","sector":"Insurance services provider","type":"Agency","name":"Manafith","legal":"","activity":"Insurance agent","crn":"7031266419","licence":"202305/101","expiry":"26/04/2029","flag":""},{"id":"E152","sector":"Insurance services provider","type":"Agency","name":"Waad AlRaqmi","legal":"","activity":"Insurance agent, third party administrator","crn":"7036156854","licence":"202605/102","expiry":"13/05/2027","flag":""},{"id":"E153","sector":"Insurance services provider","type":"Consultancy","name":"ACE Gallagher Insurance Consulting","legal":"","activity":"Insurance consulting","crn":"7001548333","licence":"20083/1","expiry":"10/09/2028","flag":""},{"id":"E154","sector":"Insurance services provider","type":"Consultancy","name":"Altawuniya Insurance Consulting","legal":"","activity":"Insurance consulting","crn":"7001523989","licence":"20085/5","expiry":"05/01/2029","flag":""},{"id":"E155","sector":"Insurance services provider","type":"Consultancy","name":"Dar Altafakr","legal":"","activity":"Insurance consulting","crn":"7001817928","licence":"20142/8","expiry":"30/06/2027","flag":""},{"id":"E156","sector":"Insurance services provider","type":"Actuarial","name":"Nitaq","legal":"","activity":"Actuarial services","crn":"7001695472","licence":"20116/2","expiry":"06/09/2028","flag":""},{"id":"E157","sector":"Insurance services provider","type":"Actuarial","name":"Alkhwarizmi","legal":"","activity":"Actuarial services","crn":"7010464449","licence":"20166/3","expiry":"09/03/2027","flag":""},{"id":"E158","sector":"Insurance services provider","type":"Actuarial","name":"Milliman Saudi Arabia","legal":"","activity":"Actuarial services","crn":"7005421552","licence":"201907/4","expiry":"11/07/2028","flag":""},{"id":"E159","sector":"Insurance services provider","type":"Actuarial","name":"CAIS","legal":"","activity":"Actuarial services","crn":"7004612730","licence":"20206/5","expiry":"25/04/2027","flag":""},{"id":"E160","sector":"Insurance services provider","type":"Actuarial","name":"Lux Actuaries Saudi","legal":"","activity":"Actuarial services","crn":"7023277812","licence":"202112/6","expiry":"17/12/2027","flag":""},{"id":"E161","sector":"Insurance services provider","type":"Actuarial","name":"Bdri","legal":"","activity":"Actuarial services","crn":"7027592141","licence":"202205/7","expiry":"29/04/2027","flag":""},{"id":"E162","sector":"Insurance services provider","type":"Actuarial","name":"SHMA Arabia","legal":"","activity":"Actuarial services","crn":"7028387657","licence":"202209/8","expiry":"02/08/2028","flag":""},{"id":"E163","sector":"Insurance services provider","type":"Actuarial","name":"PKF Actuarial","legal":"","activity":"Actuarial services","crn":"7026899034","licence":"202406/9","expiry":"25/06/2027","flag":""},{"id":"E164","sector":"Insurance services provider","type":"Actuarial","name":"Shielders Dar Mousa","legal":"","activity":"Actuarial services","crn":"7035184998","licence":"202411/10","expiry":"18/11/2027","flag":""},{"id":"E165","sector":"Insurance services provider","type":"Actuarial","name":"Deloitte Actuarial Services","legal":"","activity":"Actuarial services","crn":"7042284195","licence":"202504/11","expiry":"12/04/2028","flag":""},{"id":"E166","sector":"Insurance services provider","type":"Loss adjuster","name":"Najm for Insurance Services","legal":"","activity":"Assessor and loss adjuster, third party administrator","crn":"7001533442","licence":"2007/1","expiry":"12/05/2028","flag":""},{"id":"E167","sector":"Insurance services provider","type":"Loss adjuster","name":"Charles Taylor Adjusting Saudi Arabia","legal":"","activity":"Assessor and loss adjuster","crn":"7001522973","licence":"2008/2","expiry":"10/01/2027","flag":""},{"id":"E168","sector":"Insurance services provider","type":"Loss adjuster","name":"McLarens Young Saudi","legal":"","activity":"Assessor and loss adjuster","crn":"7001567812","licence":"20085/3","expiry":"19/01/2027","flag":""},{"id":"E169","sector":"Insurance services provider","type":"Loss adjuster","name":"Sedgwick Arabia","legal":"","activity":"Assessor and loss adjuster","crn":"7001584510","licence":"200812/5","expiry":"25/09/2027","flag":""},{"id":"E170","sector":"Insurance services provider","type":"Loss adjuster","name":"Ahmad Omar Mohamed Badahidouh","legal":"","activity":"Assessor and loss adjuster","crn":"7001403174","licence":"20091/6","expiry":"05/01/2028","flag":""},{"id":"E171","sector":"Insurance services provider","type":"Loss adjuster","name":"Naseem Almuhit","legal":"","activity":"Assessor and loss adjuster","crn":"7001675698","licence":"20107/8","expiry":"09/09/2028","flag":""},{"id":"E172","sector":"Insurance services provider","type":"Loss adjuster","name":"Albulur","legal":"","activity":"Assessor and loss adjuster","crn":"7001621262","licence":"20113/9","expiry":"30/11/2028","flag":""},{"id":"E173","sector":"Insurance services provider","type":"Loss adjuster","name":"Soulat","legal":"","activity":"Assessor and loss adjuster","crn":"7001733323","licence":"201209/10","expiry":"09/06/2027","flag":""},{"id":"E174","sector":"Insurance services provider","type":"Loss adjuster","name":"Matthews Daniel","legal":"","activity":"Assessor and loss adjuster","crn":"7001753925","licence":"201212/11","expiry":"12/08/2027","flag":""},{"id":"E175","sector":"Insurance services provider","type":"Loss adjuster","name":"Almueayinun Al-Arab","legal":"","activity":"Assessor and loss adjuster","crn":"7001703599","licence":"20132/12","expiry":"26/05/2027","flag":""},{"id":"E176","sector":"Insurance services provider","type":"Loss adjuster","name":"Alsharq Alawsat Alealamia","legal":"","activity":"Assessor and loss adjuster","crn":"7001773964","licence":"20133/13","expiry":"22/03/2027","flag":""},{"id":"E177","sector":"Insurance services provider","type":"Loss adjuster","name":"Alnobolaa","legal":"","activity":"Assessor and loss adjuster","crn":"7023416899","licence":"2021/17","expiry":"21/09/2027","flag":""},{"id":"E178","sector":"Insurance services provider","type":"Loss adjuster","name":"Risk Solutions","legal":"","activity":"Assessor and loss adjuster","crn":"7033706248","licence":"202407","expiry":"15/07/2027","flag":""},{"id":"E179","sector":"Insurance services provider","type":"Loss adjuster","name":"Maharat Al Taqdeer","legal":"","activity":"Assessor and loss adjuster","crn":"7038910100","licence":"202409","expiry":"23/09/2027","flag":""},{"id":"E180","sector":"Insurance services provider","type":"Loss adjuster","name":"Advanta","legal":"","activity":"Assessor and loss adjuster","crn":"7039758474","licence":"202511/20","expiry":"05/11/2028","flag":""},{"id":"E181","sector":"Insurance services provider","type":"Loss adjuster","name":"Falaat","legal":"","activity":"Assessor and loss adjuster","crn":"7053564675","licence":"202606/21","expiry":"08/06/2029","flag":""},{"id":"E182","sector":"Insurance services provider","type":"Claims administrator","name":"GlobeMed Saudi","legal":"","activity":"Third party administrator","crn":"7001463160","licence":"20083/1","expiry":"11/09/2028","flag":""},{"id":"E183","sector":"Insurance services provider","type":"Claims administrator","name":"Saudi NextCare","legal":"","activity":"Third party administrator","crn":"7001580856","licence":"20095/2","expiry":"2027/10/23","flag":""},{"id":"E184","sector":"Insurance services provider","type":"Claims administrator","name":"Aleinaya Alshamila","legal":"","activity":"Third party administrator","crn":"7001599658","licence":"20103/3","expiry":"22/09/2027","flag":""},{"id":"E185","sector":"Insurance services provider","type":"Claims administrator","name":"Gapcorp Saudi Arabia","legal":"","activity":"Third party administrator","crn":"7001629687","licence":"20111/7","expiry":"01/10/2028","flag":""},{"id":"E186","sector":"Insurance services provider","type":"Claims administrator","name":"Damanat Alkhalij","legal":"","activity":"Third party administrator","crn":"7009182630","licence":"20163/13","expiry":"18/01/2028","flag":""},{"id":"E187","sector":"Insurance services provider","type":"Claims administrator","name":"MERNI","legal":"","activity":"Third party administrator","crn":"7001893911","licence":"20161/14","expiry":"04/05/2027","flag":""},{"id":"E188","sector":"Insurance services provider","type":"Claims administrator","name":"Bupa Arabia TPA","legal":"","activity":"Third party administrator","crn":"7002570955","licence":"202204/17","expiry":"23/03/2028","flag":""},{"id":"E189","sector":"Insurance services provider","type":"Claims administrator","name":"Waypoint Systems Arabia","legal":"","activity":"Third party administrator","crn":"7042112396","licence":"202503/18","expiry":"16/03/2028","flag":""},{"id":"E190","sector":"Insurance services provider","type":"Claims administrator","name":"Al-Halloul Al-Muthal","legal":"","activity":"Third party administrator","crn":"7042366745","licence":"202503/19","expiry":"21/12/2027","flag":""},{"id":"E191","sector":"Insurance services provider","type":"Claims administrator","name":"Surety SA","legal":"","activity":"Third party administrator","crn":"7052981292","licence":"202602/20","expiry":"07/02/2029","flag":""}];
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
    if (y < 1500) { const t = hijriToG(d, mo, y); return { t, format: 'Hijri', note: 'Hijri date, marked هـ in the register' }; }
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
    else status = 'Expiry date in future';
    return { status, format: r.format, note: r.note, greg: r.t != null ? fmt(new Date(r.t)) : '', hijri: r.t != null ? gToHijri(r.t) : '', days: r.t != null ? Math.round((r.t - now) / 86400000) : null };
  };
  const TYPES = ['Insurer', 'Reinsurer', 'Foreign branch', 'Broker', 'Reinsurance broker', 'Digital broker', 'Agency', 'Loss adjuster', 'Claims administrator', 'Actuarial', 'Consultancy'];
  D.market = { source: SOURCE, entities, types: TYPES, statusOf, readExpiry, hijriToG, gToHijri };
})();

// ---- Article 76 licence-withdrawal watch (Job 3).
// Ground text: Implementing Regulations of the Cooperative Insurance Companies Control Law, Art. 76(1)(a) to (k),
// official English and Arabic as printed in the bilingual edition. One Arabic word in (g) is not legible in the copy used; shown as "…".
// The monitors, thresholds and company figures below are MOCK and are Hawkmatech's design, not the regulation's.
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
    const sg = ctx.signals || signals; const obs = ctx.obligations; const today = ctx.today || D.today;
    const has = (id) => obs.find(o => o.id === id);
    const gaps = obs.filter(o => o.status === 'Gap');
    const out = {};
    const set = (k, status, signal, detail) => { out[k] = { status, signal, detail: detail || [] }; };
    { const n = days(sg.lastPolicySold, today); set('a', n >= 150 ? 'At risk' : n >= 90 ? 'Watch' : 'Clear', n + (n === 1 ? ' day' : ' days') + ' since the last policy sold (' + sg.lastPolicySold + ')', [ctx.signals ? 'Six months without business activity is a ground for withdrawal. Policy sales are read from the core system feed (mock).' : 'The six-month clock runs from the licence issue date. Sandbox activity is tracked now so the record starts clean.']); }
    { const hi = gaps.filter(o => o.risk === 'High'); set('b', hi.length ? 'At risk' : gaps.length ? 'Watch' : 'Clear', gaps.length + ' open gaps in the register, ' + hi.length + ' high risk', hi.slice(0, 4).map(o => o.id + ' · ' + o.title)); }
    { const un = ctx.submissions.filter(s => !s.reviewer); set('c', un.length ? 'Watch' : 'Clear', (ctx.submissions.length - un.length) + ' of ' + ctx.submissions.length + ' submissions have a second reviewer', un.map(s => s.name + ' · due ' + s.due + ' · no reviewer yet')); }
    { const g = gaps.filter(o => o.category === 'Client Rights' || o.category === 'Market Conduct'); const hi = g.filter(o => o.risk === 'High'); set('d', hi.length ? 'At risk' : g.length ? 'Watch' : 'Clear', g.length + ' open Client Rights and Market Conduct gaps', g.slice(0, 4).map(o => o.id + ' · ' + o.title)); }
    set('e', sg.cashRunwayMonths < sg.runwayFloor ? 'At risk' : 'Clear', sg.cashRunwayMonths + ' months of cash runway (internal floor ' + sg.runwayFloor + ')');
    set('f', sg.openConductCases ? 'At risk' : 'Clear', sg.openConductCases + ' open conduct investigations');
    set('g', sg.capitalMinimum == null ? 'Needs input' : 'Clear', 'Paid-up capital ' + sg.paidUpCapital + '; prescribed minimum not yet entered', [ctx.signals ? 'Enter the prescribed minimum for this licence. Hawkmatech does not assume a figure.' : 'Enter the minimum the Authority sets for the Insurtech Company licence. Hawkmatech does not assume a figure.']);
    { const m = sg.monthlyPolicies; const last = m[m.length - 1][1], prev = m[m.length - 2][1]; const drop = (prev - last) / prev; set('h', drop > 0.25 ? 'Watch' : 'Clear', last + ' policies in ' + m[m.length - 1][0] + ' (' + (last >= prev ? '+' : '') + Math.round((last - prev) / prev * 100) + '% on the month)', ['Viability is the Authority\'s judgment; this tracks the trend only.']); }
    { const open = ctx.payments.filter(p => !p.paid); const late = open.filter(p => t(p.due) < t(today)); set('i', late.length ? 'At risk' : open.length ? 'Watch' : 'Clear', late.length ? late.length + ' payment overdue to a client' + (late.length > 1 ? 's' : '') : open.length + ' payment due, none overdue', open.map(p => p.what + ' · ' + p.amount + ' · due ' + p.due + (t(p.due) < t(today) ? ' · ' + days(p.due, today) + ' days late' : ''))); }
    { const ex = ctx.audit.find(a => /Exported inspection pack/.test(a.what)); set('j', ex ? 'Clear' : 'Watch', 'Liaison: ' + sg.inspectionLiaison + '; inspection pack ' + (ex ? 'last exported ' + ex.when : 'never exported'), ex ? [] : ['Export the inspection pack from the obligation register once to rehearse.']); }
    set('k', sg.judgments.some(j => !j.executed) ? 'At risk' : 'Clear', sg.judgments.length + ' final judgments on record');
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
      nav: [['onboard', 'Company Setup'], ['dashboard', 'Dashboard'], ['register', 'Obligation Register'], ['art76', 'Article 76 Watch'], ['aml', 'AML/CTF'], ['readiness', 'Licensing Readiness'], ['updates', 'Regulatory Updates'], ['library', 'Regulations Library'], ['vault', 'Evidence Vault'], ['audit', 'Audit Trail'], ['pricing', 'Pricing'], ['settings', 'Settings']],
      blurb: 'Obligation register, Article 76 watch, licensing readiness and evidence.' },
    { key: 'reinsurer', role: 'Reinsurer', tag: 'Reinsurer profile', roleAr: 'شركة إعادة تأمين', org: 'Thabat Re', orgAr: 'ثبات لإعادة التأمين', orgNote: 'Fictional reinsurer for the demo · counterparty checks against the IA register',
      mark: 'T', user: 'Compliance officer', userRole: 'Thabat Re (fictional)', initials: 'CO', email: 'compliance@thabat-re.demo', home: 'counterparty',
      nav: [['counterparty', 'Counterparty Check'], ['repo', 'Customer Repository'], ['library', 'Regulations Library'], ['audit', 'Audit Trail']],
      blurb: 'Check that every cedant, retrocessionaire and reinsurance broker is licensed and in date before binding.' },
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
      C('expired', 'Printed expiry date is before today', 'تاريخ الانتهاء المطبوع سابق لليوم', 'Medium',
        'The expiry date printed in the file is earlier than today, and the entity is still in the published list. The licence may have been renewed after the file was prepared; the file alone does not say.',
        'Confirm the current expiry with the Authority and print it in the next edition.',
        pick(e => e.status === 'Expired', e => 'Printed expiry ' + e.greg + ' (' + e.hijri + ')' + (e.format === 'Hijri' ? ', printed in Hijri' : ''))),
      C('hijri', 'Two calendars in one column', 'تقويمان في عمود واحد', 'Low',
        'Most expiry dates are Gregorian and marked م; these are Hijri and marked هـ. The marking is correct, but a reader or parser must check the suffix on every row before comparing dates.',
        'Publish one calendar per column, or add a separate calendar column. Umm al-Qura conversions are shown.',
        pick(e => e.format === 'Hijri', e => '= ' + e.greg + ' Gregorian')),
      C('ymd', 'Year-first date format', 'صيغة تاريخ تبدأ بالسنة', 'Low',
        'The column is DD/MM/YYYY, but this row is printed YYYY/MM/DD.',
        'Use one date format for the whole column.',
        pick(e => e.format === 'YYYY/MM/DD', e => '= ' + e.greg)),
      C('licence', 'Same licence serial on two companies', 'الرقم التسلسلي للترخيص نفسه لشركتين', 'Low',
        'Two companies carry licence serial 126 after the slash (202610/126 and 202604/126). The full numbers differ, so this may be by design; it is worth confirming.',
        'Confirm both licence numbers against the licence certificates.',
        pick(e => /also printed against/.test(e.flag || ''), e => e.flag)),
    ];
    const statusDist = ['Expiry date in future', 'Renewal due', 'Expired', 'Date needs review'].map(s => ({ s, n: rows.filter(e => e.status === s).length }));
    const affected = new Set(); classes.forEach(c => c.list.forEach(r => affected.add(r.id)));
    return { rows, classes, statusDist, affected: affected.size, total: rows.length };
  };
})();

// ---- Arabic-first interface (RTL). Template strings by key (en/ar), plus Arabic for generated labels.
(function () {
  const D = window.HAWKMA_DATA;
  D.i18n = { en: {"k001": "One register. Every rule traced to its source. A person signs off on every line.", "k002": "Licence application and ongoing compliance against Insurance Authority rules, from a single register.", "k003": "DESIGNED FOR IN-KINGDOM HOSTING", "k004": "ANALYSIS, NOT LEGAL ADVICE", "k005": "Sign in", "k006": "Choose a profile. Demo credentials are filled in; one click signs you in.", "k007": "· password ••••••••", "k008": "Demo profiles only. Nuqta Insurtech, Rawabi Health and Thabat Re are fictional. Hawkmatech is a tool for insurers and reinsurers; there is no regulator sign-in. Single sign-on and hardware keys are enforced for production tenants.", "k009": "SWITCH PROFILE", "k010": "Sign out", "k011": "Compliance posture", "k012": "Updated today, 09:40 AST", "k013": "Every figure below is traceable to a source rule and a named owner.", "k014": "NEW SOURCE ADDED · 02 DEC 2026", "k015": "Implementing Regulations, Cooperative Insurance Companies Control Law", "k016": "Hawkmatech has extracted 6 new obligations and 2 changes for review. Nothing enters the register until you approve it.", "k017": "Review extraction", "k018": "LICENSING READINESS", "k019": "Estimated 8 weeks to a complete application at current pace", "k020": "OBLIGATIONS", "k021": "compliant", "k022": "in progress", "k023": "gaps", "k024": "DEADLINES, NEXT 30 DAYS", "k025": "high risk ·", "k026": "medium risk", "k027": "REGULATORY UPDATES AWAITING REVIEW", "k028": "Open review", "k029": "OBLIGATIONS BY SOURCE · INSURANCE AUTHORITY", "k030": "Insurtech Rules", "k031": "Implementing Regs", "k032": "Awaiting sign-off", "k033": "RISK HEATMAP", "k034": "HIGH", "k035": "MED", "k036": "LOW", "k037": "UPCOMING DEADLINES", "k038": "Open register", "k039": "days left", "k040": "Obligation register", "k041": "Export inspection pack", "k042": "Source: All", "k043": "Implementing Regulations", "k044": "Stage: Both", "k045": "Licence application", "k046": "Ongoing compliance", "k047": "Status: All", "k048": "Compliant", "k049": "In progress", "k050": "Gap", "k051": "Pending sign-off", "k052": "Risk: All", "k053": "High", "k054": "Medium", "k055": "Low", "k056": "Owner: All", "k057": "Category: All", "k058": "Clear filters", "k059": "Showing", "k060": "rows", "k061": "ID", "k062": "OBLIGATION", "k063": "SOURCE", "k064": "CATEGORY", "k065": "STAGE", "k066": "OWNER", "k067": "DEADLINE", "k068": "EVIDENCE", "k069": "RISK", "k070": "STATUS", "k071": "NEW", "k072": "No obligations match these filters.", "k073": "Same register, both stages. Toggle to see obligations that continue after the licence is granted.", "k074": "of", "k075": "Regulatory updates", "k076": "Incoming circulars, rulebook amendments and guidance. Hawkmatech extracts and proposes; the compliance officer approves.", "k077": "Drop a circular or rulebook PDF here", "k078": "Up to 200 pages. Designed for in-Kingdom processing. Output is a proposal for your review, never a change to the register.", "k079": "Upload", "k080": "DOCUMENT", "k081": "REGULATOR", "k082": "TYPE", "k083": "RECEIVED", "k084": "OBLIGATIONS FOUND", "k085": "← Regulatory updates", "k086": "Extraction review · Implementing Regulations", "k087": "EXTRACTED 09:12 · ARABIC AND ENGLISH TEXT · NOTHING ADDED YET", "k088": "New (6)", "k089": "Changed (2)", "k090": "Not applicable (", "k091": "IA", "k092": "PROPOSED OWNER", "k093": "WHY THIS APPLIES · HAWKMATECH ANALYSIS", "k094": "Reject", "k095": "changed", "k096": "BEFORE ·", "k097": "AFTER · WITH IMPLEMENTING REGULATIONS", "k098": "provisions govern insurers', reinsurers' and intermediaries' own operations, not an Insurtech Company's licensed activities. They are retained for traceability and will surface automatically if the activity set in Settings changes.", "k099": "Approve selected", "k100": "Approve all and add to register", "k101": "IMPLEMENTING REGULATIONS · ART. 76(1)", "k102": "Licence withdrawal watch", "k103": "of 11 grounds", "k104": "Show all", "k105": "Owner:", "k106": "Hawkmatech monitor:", "k107": "Ground text is the official English and Arabic of Art. 76(1) of the Implementing Regulations of the Cooperative Insurance Companies Control Law. The monitors and thresholds are Hawkmatech's design and the company figures are illustrative. Status is an early-warning signal for the compliance officer, not a legal assessment; the decision to request withdrawal rests with the regulator.", "k108": "BEFORE BINDING · IA REGISTER", "k109": "Counterparty licence check", "k110": "Counterparty: All", "k111": "Cedants (insurers, foreign branches)", "k112": "Retrocessionaires (reinsurers)", "k113": "Reinsurance brokers", "k114": "COUNTERPARTY", "k115": "ROLE", "k116": "LICENCE NO.", "k117": "EXPIRY", "k118": "RESULT", "k119": "RECORD", "k120": "Checked", "k121": "Record check", "k122": "No counterparties match these filters.", "k123": "Licence data is the Insurance Authority register PDF (", "k124": "), as printed. The result labels (expiry date valid, expiry within 90 days, expiry not readable, verification required) only describe the printed expiry date; they are not advice on whether to bind and not an Authority rule. Thabat Re is fictional; no business relationship with any listed company is implied.", "k125": "PUBLISHED REGISTER ·", "k126": "Register reconciliation", "k127": "Export reconciled register (CSV)", "k128": "Suggested fix:", "k129": "Logged for correction", "k130": "Log for correction", "k131": "ENTITY", "k132": "LICENCE", "k133": "AS PRINTED", "k134": "READING", "k135": "Every anomaly is computed from the register as published (", "k136": "), and each flagged row was checked by eye against the PDF; nothing is corrected in place. Statuses are computed against", "k137": "and Hijri dates converted on the Umm al-Qura calendar. Severity and suggested fixes are Hawkmatech's view for discussion, not an Authority finding.", "k138": "Licensed market", "k139": "Source: IA register,", "k140": "Type: All", "k141": "Licence status: All", "k142": "Expiry date in future", "k143": "Renewal due (90 days)", "k144": "Expired", "k145": "Date needs review", "k146": "ACTIVITY", "k147": "ID NUMBER", "k148": "Printed:", "k149": "No entities match these filters.", "k150": "Values are as printed in the Insurance Authority register PDF (", "k151": "). Status is computed from the printed expiry against today (", "k152": "); Hijri dates are converted on the Umm al-Qura calendar. Values were checked by eye against the PDF.", "k153": "Evidence vault", "k154": "Upload document", "k155": "LINKED OBLIGATIONS", "k156": "UPLOADED BY", "k157": "DATE", "k158": "Audit trail", "k159": "Every extraction, approval, evidence link and change, in order, with who did it. Read-only.", "k160": "Export audit log", "k161": "TIMESTAMP", "k162": "WHO", "k163": "ACTION", "k164": "Company profile", "k165": "These fields drive which rules Hawkmatech maps to Nuqta Insurtech. Changing them re-runs the mapping and proposes changes for sign-off.", "k166": "LEGAL ENTITY NAME", "k167": "Nuqta Insurtech Company (fictional)", "k168": "COMMERCIAL REGISTRATION", "k169": "LICENCE STATUS", "k170": "Insurance Authority sandbox participant", "k171": "LICENCE TYPE APPLIED FOR", "k172": "Insurtech Company (Insurtech Rules, Art. 5)", "k173": "ACTIVITIES", "k174": "REGULATOR AND RULES IN SCOPE", "k175": "Insurance Authority · primary regulator ·", "k176": "obligations in the register", "k177": "ACTIVE", "k178": "RULES", "k179": "Insurtech Rules ·", "k180": "· Articles 1 to 13 ·", "k181": "obligations", "k182": "Issued by SAMA, Governor's decision 1/S/445 dated 08/01/1445H · published by the Insurance Authority on ia.gov.sa", "k183": "REGS", "k184": "Implementing Regulations, Cooperative Insurance Companies Control Law ·", "k185": "Minister of Finance resolution 1/596 dated 01/03/1425H · bound in by Insurtech Rules Art. 1", "k186": "Add rules", "k187": "Data residency.", "k188": "Designed for hosting in the Kingdom of Saudi Arabia, so that documents and extraction outputs stay in the tenant region. This demo runs on public web hosting.", "k189": "risk", "k190": "SOURCE RULE", "k191": "View in rulebook →", "k192": "WHY THIS APPLIES TO YOU", "k193": "HAWKMATECH ANALYSIS", "k194": "Analysis, not legal advice. Requires compliance officer sign-off.", "k195": "OWNERSHIP AND TIMING", "k196": "REVIEW FREQUENCY", "k197": "Once", "k198": "Monthly", "k199": "Quarterly", "k200": "Annually", "k201": "PROCEDURE ·", "k202": "OF", "k203": "COMPLETE", "k204": "Link evidence", "k205": "No evidence linked. This obligation will fail inspection.", "k206": "· uploaded by", "k207": "FROM EVIDENCE VAULT", "k208": "Cancel", "k209": "SIGN-OFF REQUIRED", "k210": "Hawkmatech extracted this obligation. It does not count toward compliance posture until a compliance officer approves it.", "k211": "Approve obligation", "k212": "Reject extraction", "k213": "All steps complete and evidence linked.", "k214": "Mark compliant", "k215": "ACTIVITY LOG", "k216": "Document preview", "k217": "LINKED OBLIGATIONS ·", "k218": "Not linked to any obligation yet.", "k219": "Implementing_Regulations_Cooperative_Insurance_Control_Law.pdf", "k220": "Arabic and English · Insurance Authority · added 02 Dec 2026", "k221": "Hawkmatech proposes. Nothing is added to the register until you approve it.", "k222": "Inspection pack", "k223": "Register with source references, evidence index and audit trail, as of today, in one HTML file. Synthetic demonstration data; not a submission to the Authority.", "k224": "Building file ·", "k225": "Download ready", "k226": "HTML file · unsigned demo export", "k227": "Close", "k228": "Download file", "k229": "Notifications", "k230": "Search", "k231": "Search name, ID or licence", "k232": "Note (optional): why you approved or rejected, for the audit trail", "k233": "Not surprised, always complied.", "k234": "Anomalies in the register file dated 19 November 2026. Not findings of non-compliance.", "k235": "Synthetic demonstration data", "k236": "Synthetic demonstration data. Seeded entries are invented for the demo; only entries you create in this session are real actions.", "k237": "Issued by SAMA, now supervised by the Insurance Authority."},
    ar: {"k001": "سجل واحد. كل قاعدة مرتبطة بمصدرها. ويعتمد شخص مسؤول كل بند.", "k002": "طلب الترخيص والالتزام المستمر بقواعد هيئة التأمين، من سجل واحد.", "k003": "مصمم للاستضافة داخل المملكة", "k004": "تحليل، وليس استشارة قانونية", "k005": "تسجيل الدخول", "k006": "اختر حسابًا. بيانات الدخول التجريبية معبأة مسبقًا، وتكفي نقرة واحدة للدخول.", "k007": "· كلمة المرور ••••••••", "k008": "حسابات تجريبية فقط. نقطة للتقنية التأمينية وروابي الصحية وثبات لإعادة التأمين شركات افتراضية. حوكمتك أداة لشركات التأمين وإعادة التأمين، ولا يوجد دخول للجهة الرقابية. يُفرض الدخول الموحد ومفاتيح الأمان المادية في بيئات الإنتاج.", "k009": "تبديل الحساب", "k010": "تسجيل الخروج", "k011": "وضع الالتزام", "k012": "حُدّث اليوم، 09:40 بتوقيت الرياض", "k013": "كل رقم أدناه يمكن تتبعه إلى قاعدة مصدرية ومسؤول محدد.", "k014": "مصدر جديد · 02 ديسمبر 2026", "k015": "اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني", "k016": "استخرجت حوكمتك 6 التزامات جديدة وتعديلين للمراجعة. لا يدخل شيء إلى السجل حتى تعتمده.", "k017": "مراجعة الاستخراج", "k018": "جاهزية الترخيص", "k019": "الوقت المقدر لاكتمال الطلب 8 أسابيع بالوتيرة الحالية", "k020": "الالتزامات", "k021": "مستوفى", "k022": "قيد التنفيذ", "k023": "فجوات", "k024": "المواعيد النهائية خلال 30 يومًا", "k025": "عالية المخاطر ·", "k026": "متوسطة المخاطر", "k027": "تحديثات تنظيمية بانتظار المراجعة", "k028": "فتح المراجعة", "k029": "الالتزامات حسب المصدر · هيئة التأمين", "k030": "قواعد التقنية المالية التأمينية", "k031": "اللائحة التنفيذية", "k032": "بانتظار الاعتماد", "k033": "خريطة المخاطر", "k034": "عالية", "k035": "متوسطة", "k036": "منخفضة", "k037": "المواعيد القادمة", "k038": "فتح السجل", "k039": "يومًا متبقيًا", "k040": "سجل الالتزامات", "k041": "تصدير حزمة التفتيش", "k042": "المصدر: الكل", "k043": "اللائحة التنفيذية", "k044": "المرحلة: كلاهما", "k045": "طلب الترخيص", "k046": "الالتزام المستمر", "k047": "الحالة: الكل", "k048": "مستوفى", "k049": "قيد التنفيذ", "k050": "فجوة", "k051": "بانتظار الاعتماد", "k052": "المخاطر: الكل", "k053": "عالية", "k054": "متوسطة", "k055": "منخفضة", "k056": "المسؤول: الكل", "k057": "الفئة: الكل", "k058": "مسح عوامل التصفية", "k059": "عرض", "k060": "صفًا", "k061": "الرقم", "k062": "الالتزام", "k063": "المصدر", "k064": "الفئة", "k065": "المرحلة", "k066": "المسؤول", "k067": "الموعد النهائي", "k068": "الأدلة", "k069": "المخاطر", "k070": "الحالة", "k071": "جديد", "k072": "لا توجد التزامات مطابقة لعوامل التصفية.", "k073": "سجل واحد بمرحلتين. بدّل لعرض الالتزامات المستمرة بعد منح الترخيص.", "k074": "من", "k075": "التحديثات التنظيمية", "k076": "التعاميم وتعديلات القواعد والإرشادات الواردة. تستخرج حوكمتك وتقترح، ويعتمد مسؤول الالتزام.", "k077": "أفلت هنا ملف PDF لتعميم أو قواعد", "k078": "حتى 200 صفحة. مصمم للمعالجة داخل المملكة. الناتج مقترح لمراجعتك، ولا يغيّر السجل أبدًا.", "k079": "رفع", "k080": "المستند", "k081": "الجهة الرقابية", "k082": "النوع", "k083": "تاريخ الورود", "k084": "الالتزامات المستخرجة", "k085": "→ التحديثات التنظيمية", "k086": "مراجعة الاستخراج · اللائحة التنفيذية", "k087": "استُخرج 09:12 · النص العربي والإنجليزي · لم يُضف شيء بعد", "k088": "جديد (6)", "k089": "معدّل (2)", "k090": "غير منطبق (", "k091": "الهيئة", "k092": "المسؤول المقترح", "k093": "سبب الانطباق · تحليل حوكمتك", "k094": "رفض", "k095": "تغيّر", "k096": "قبل ·", "k097": "بعد · مع اللائحة التنفيذية", "k098": "أحكام تنظم عمليات شركات التأمين وإعادة التأمين والوسطاء أنفسهم، لا الأنشطة المرخصة لشركة التقنية المالية التأمينية. تُحفظ لأغراض التتبع وتظهر تلقائيًا إذا تغيرت الأنشطة في الإعدادات.", "k099": "اعتماد المحدد", "k100": "اعتماد الكل وإضافته إلى السجل", "k101": "اللائحة التنفيذية · المادة 76(1)", "k102": "رصد أسباب سحب الترخيص", "k103": "من 11 سببًا", "k104": "عرض الكل", "k105": "المسؤول:", "k106": "مؤشر حوكمتك:", "k107": "نص الأسباب هو النص الرسمي العربي والإنجليزي للمادة 76(1) من اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني. المؤشرات والحدود من تصميم حوكمتك وأرقام الشركة توضيحية. الحالة إنذار مبكر لمسؤول الالتزام وليست تقييمًا قانونيًا؛ وقرار طلب السحب للجهة التنظيمية.", "k108": "قبل إبرام الاتفاقية · سجل الهيئة", "k109": "التحقق من ترخيص الطرف المقابل", "k110": "الطرف المقابل: الكل", "k111": "الشركات المُسنِدة (شركات التأمين والفروع الأجنبية)", "k112": "معيدو الإسناد (شركات إعادة التأمين)", "k113": "وسطاء إعادة التأمين", "k114": "الطرف المقابل", "k115": "الدور", "k116": "رقم الترخيص", "k117": "الانتهاء", "k118": "النتيجة", "k119": "التوثيق", "k120": "تم التحقق", "k121": "توثيق التحقق", "k122": "لا توجد أطراف مطابقة لعوامل التصفية.", "k123": "بيانات الترخيص من ملف PDF لسجل هيئة التأمين (", "k124": ") كما طُبعت. تصف تسميات النتيجة (تاريخ الانتهاء ساري، أو ينتهي خلال 90 يومًا، أو غير مقروء، أو يتطلب التحقق) تاريخ الانتهاء المطبوع فقط، وليست توصية بالتعاقد ولا قاعدة صادرة عن الهيئة. ثبات لإعادة التأمين شركة افتراضية، ولا يُقصد وجود أي علاقة تجارية مع الشركات المدرجة.", "k125": "السجل المنشور ·", "k126": "مطابقة السجل", "k127": "تصدير السجل المطابق (CSV)", "k128": "الإصلاح المقترح:", "k129": "سُجّل للتصحيح", "k130": "تسجيل للتصحيح", "k131": "الجهة", "k132": "الترخيص", "k133": "كما طُبع", "k134": "القراءة", "k135": "كل ملاحظة محسوبة من السجل كما نُشر (", "k136": ")، وكل صف عليه ملاحظة رُوجع بالعين مقابل ملف PDF؛ ولم يُصحَّح شيء في مكانه. الحالات محسوبة بتاريخ", "k137": "والتواريخ الهجرية محوّلة وفق تقويم أم القرى. درجة الخطورة والإصلاحات المقترحة رأي حوكمتك للنقاش، وليست نتيجة صادرة عن الهيئة.", "k138": "السوق المرخص", "k139": "المصدر: سجل الهيئة،", "k140": "النوع: الكل", "k141": "حالة الترخيص: الكل", "k142": "تاريخ الانتهاء في المستقبل", "k143": "مستحق التجديد (90 يومًا)", "k144": "منتهٍ", "k145": "تاريخ يحتاج مراجعة", "k146": "النشاط", "k147": "الرقم الموحد", "k148": "كما طُبع:", "k149": "لا توجد جهات مطابقة لعوامل التصفية.", "k150": "القيم كما طُبعت في ملف PDF لسجل هيئة التأمين (", "k151": "). الحالة محسوبة من تاريخ الانتهاء المطبوع مقارنة باليوم (", "k152": ")؛ والتواريخ الهجرية محوّلة وفق تقويم أم القرى. وقد رُوجعت القيم بالعين مقابل ملف PDF.", "k153": "خزانة الأدلة", "k154": "رفع مستند", "k155": "الالتزامات المرتبطة", "k156": "رفعه", "k157": "التاريخ", "k158": "سجل التدقيق", "k159": "كل استخراج واعتماد وربط دليل وتغيير، بالترتيب، مع من قام به. للقراءة فقط.", "k160": "تصدير سجل التدقيق", "k161": "الوقت", "k162": "المنفّذ", "k163": "الإجراء", "k164": "ملف الشركة", "k165": "تحدد هذه الحقول القواعد التي تربطها حوكمتك بنقطة للتقنية التأمينية. تغييرها يعيد الربط ويقترح تغييرات للاعتماد.", "k166": "الاسم النظامي", "k167": "شركة نقطة للتقنية التأمينية (افتراضية)", "k168": "السجل التجاري", "k169": "حالة الترخيص", "k170": "مشارك في البيئة التنظيمية التجريبية لهيئة التأمين", "k171": "نوع الترخيص المطلوب", "k172": "شركة تقنية تأمينية (قواعد التقنية المالية التأمينية، المادة 5)", "k173": "الأنشطة", "k174": "الجهة الرقابية والقواعد المشمولة", "k175": "هيئة التأمين · الجهة الرقابية الرئيسية ·", "k176": "التزامًا في السجل", "k177": "سارية", "k178": "القواعد", "k179": "قواعد التقنية المالية التأمينية ·", "k180": "· المواد 1 إلى 13 ·", "k181": "التزامًا", "k182": "صادرة عن البنك المركزي السعودي بقرار المحافظ 1/S/445 وتاريخ 08/01/1445هـ · منشورة لدى هيئة التأمين على ia.gov.sa", "k183": "اللائحة", "k184": "اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني ·", "k185": "قرار وزير المالية 1/596 وتاريخ 01/03/1425هـ · مُلزِمة بموجب المادة 1 من قواعد التقنية المالية التأمينية", "k186": "إضافة قواعد", "k187": "إقامة البيانات.", "k188": "مصمم للاستضافة داخل المملكة العربية السعودية بحيث تبقى المستندات ونواتج الاستخراج داخل نطاق المستأجر. يعمل هذا العرض التجريبي على استضافة ويب عامة.", "k189": "المخاطر", "k190": "القاعدة المصدرية", "k191": "عرض في القواعد ←", "k192": "سبب انطباقه عليك", "k193": "تحليل حوكمتك", "k194": "تحليل، وليس استشارة قانونية. يتطلب اعتماد مسؤول الالتزام.", "k195": "المسؤولية والتوقيت", "k196": "تكرار المراجعة", "k197": "مرة واحدة", "k198": "شهريًا", "k199": "ربع سنوي", "k200": "سنويًا", "k201": "الإجراء ·", "k202": "من", "k203": "مكتمل", "k204": "ربط دليل", "k205": "لا يوجد دليل مرتبط. سيفشل هذا الالتزام في التفتيش.", "k206": "· رفعه", "k207": "من خزانة الأدلة", "k208": "إلغاء", "k209": "الاعتماد مطلوب", "k210": "استخرجت حوكمتك هذا الالتزام. لا يُحتسب في وضع الالتزام حتى يعتمده مسؤول الالتزام.", "k211": "اعتماد الالتزام", "k212": "رفض الاستخراج", "k213": "اكتملت جميع الخطوات وارتبط الدليل.", "k214": "اعتماد كمستوفى", "k215": "سجل النشاط", "k216": "معاينة المستند", "k217": "الالتزامات المرتبطة ·", "k218": "غير مرتبط بأي التزام بعد.", "k219": "Implementing_Regulations_Cooperative_Insurance_Control_Law.pdf", "k220": "بالعربية والإنجليزية · هيئة التأمين · أضيف 02 ديسمبر 2026", "k221": "حوكمتك تقترح. لا يُضاف شيء إلى السجل حتى تعتمده.", "k222": "حزمة التفتيش", "k223": "السجل مع مراجع المصادر وفهرس الأدلة وسجل التدقيق، حتى تاريخ اليوم، في ملف HTML واحد. بيانات تجريبية؛ وليس تقديمًا إلى الهيئة.", "k224": "جارٍ إعداد الملف ·", "k225": "جاهز للتنزيل", "k226": "ملف HTML · تصدير عرض غير موقّع", "k227": "إغلاق", "k228": "تنزيل الملف", "k229": "الإشعارات", "k230": "بحث", "k231": "ابحث بالاسم أو الرقم أو الترخيص", "k232": "ملاحظة (اختياري): سبب الاعتماد أو الرفض، لسجل التدقيق", "k233": "بلا مفاجآت، التزام دائم.", "k234": "ملاحظات على ملف السجل المؤرخ 19 نوفمبر 2026. وليست نتائج بعدم الالتزام.", "k235": "بيانات تجريبية", "k236": "بيانات تجريبية. القيود المسبقة افتراضية لأغراض العرض؛ والقيود التي تنشئها في هذه الجلسة وحدها إجراءات فعلية.", "k237": "صادر عن البنك المركزي السعودي (ساما)، والإشراف الآن لهيئة التأمين."} };
  // Arabic for values the code generates (statuses, labels, navigation). Exact-match lookup on displayed text.
  D.tr = {
    'All': 'الكل', 'Compliant': 'مستوفى', 'In progress': 'قيد التنفيذ', 'Gap': 'فجوة', 'Pending sign-off': 'بانتظار الاعتماد',
    'High': 'عالية', 'Medium': 'متوسطة', 'Low': 'منخفضة', 'Licence application': 'طلب الترخيص', 'Ongoing compliance': 'الالتزام المستمر',
    'Expiry date in future': 'تاريخ الانتهاء في المستقبل', 'Renewal due': 'مستحق التجديد', 'Expired': 'منتهٍ', 'Date needs review': 'تاريخ يحتاج مراجعة',
    'Clear': 'سليم', 'Watch': 'تحت المراقبة', 'At risk': 'معرّض للخطر', 'Needs input': 'يحتاج مدخلات',
    'Expiry date valid in source register': 'تاريخ الانتهاء ساري في السجل المصدر', 'Expiry within 90 days': 'ينتهي خلال 90 يومًا', 'Expiry date not readable': 'تاريخ الانتهاء غير مقروء', 'Verification required': 'يتطلب التحقق', 'Printed expiry is after today': 'تاريخ الانتهاء المطبوع بعد اليوم', 'Printed expiry has passed': 'تاريخ الانتهاء المطبوع قد مضى', 'Expiry not readable': 'تاريخ الانتهاء غير مقروء', 'Expires within 90 days': 'ينتهي خلال 90 يومًا',
    'Cedant': 'شركة مُسنِدة', 'Retrocessionaire': 'معيد إسناد', 'Reinsurance broker': 'وسيط إعادة تأمين',
    'Insurer': 'شركة تأمين', 'Reinsurer': 'شركة إعادة تأمين', 'Rand Al-Kharashi': 'رند الخراشي', 'Rand': 'رند', 'Faisal': 'فيصل', 'Omar': 'عمر', 'Sara': 'سارة', 'Noura': 'نورة', 'Insurer, applying for a licence': 'شركة تأمين قبل الترخيص', 'Insurer, already licensed': 'شركة تأمين مرخّصة', 'Supervisory returns, Article 76 watch, data protection, AML and fraud checks.': 'التقارير الرقابية، ورصد المادة 76، وحماية البيانات، ومكافحة غسل الأموال، وفحص مؤشرات الاحتيال.', 'Foreign branch': 'فرع أجنبي', 'Broker': 'وسيط تأمين', 'Digital broker': 'وسيط تأمين رقمي',
    'Agency': 'وكالة تأمين', 'Loss adjuster': 'تسوية الخسائر', 'Claims administrator': 'إدارة المطالبات', 'Actuarial': 'خدمات اكتوارية', 'Consultancy': 'استشارات تأمينية',
    'Licensing': 'الترخيص', 'Market Conduct': 'السلوك في السوق', 'Supervision': 'الإشراف', 'Technology Environment': 'البيئة التقنية',
    'Information Accuracy': 'دقة المعلومات', 'Confidentiality': 'السرية', 'Client Rights': 'حقوق العملاء', 'Insurtech Rules': 'قواعد التقنية المالية التأمينية', 'IA': 'الهيئة',
    'Policy': 'سياسة', 'Board minute': 'محضر مجلس', 'Report': 'تقرير', 'Procedure': 'إجراء', 'Contract': 'عقد', 'Certificate': 'شهادة',
    'Current': 'ساري', 'Expiring': 'قارب الانتهاء', 'Unlinked': 'غير مرتبط', 'None': 'لا يوجد',
    'Implementing regulation': 'لائحة تنفيذية', 'Rules': 'قواعد', 'Consultation draft': 'مشروع مطروح لطلب المرئيات', 'Extracted, pending review': 'مستخرج، بانتظار المراجعة', 'Reviewed': 'تمت المراجعة', 'Tracked, not binding': 'متابَع، غير ملزم',
    'Manual': 'يدوي', 'System': 'النظام', 'Extraction': 'استخراج', 'Session': 'الجلسة', 'Register': 'السجل', 'Register file': 'ملف السجل', 'Audit': 'التدقيق',
    'Approve': 'اعتماد', 'Approved': 'معتمد', 'Rejected': 'مرفوض', 'Edit': 'تعديل', 'Done': 'تم',
    'Show source text': 'عرض النص المصدري', 'Hide source text': 'إخفاء النص المصدري', 'Hide rows': 'إخفاء الصفوف',
    'Export inspection pack': 'تصدير حزمة التفتيش', 'Enter prescribed minimum': 'إدخال الحد الأدنى المقرر', 'Assign Rand as reviewer': 'تعيين رند مراجعًا',
    'Human actions': 'إجراءات بشرية', 'Hawkmatech extraction': 'استخراج حوكمتك', 'Insurers and reinsurers': 'شركات التأمين وإعادة التأمين', 'All services providers': 'جميع مقدمي الخدمات',
    'Licence in date': 'الترخيص ساري', 'Licence expired': 'الترخيص منتهٍ', 'Expiry not readable': 'تاريخ الانتهاء غير مقروء', 'Expires within 90 days': 'ينتهي خلال 90 يومًا',
    'INSURERS AND REINSURERS': 'شركات التأمين وإعادة التأمين', 'FOREIGN BRANCHES': 'الفروع الأجنبية', 'SERVICES PROVIDERS': 'مقدمو الخدمات', 'LICENCE DATES TO CHECK': 'تواريخ ترخيص للتحقق',
    'ENTITIES IN THE REGISTER': 'الجهات في السجل', 'ROWS WITH AN ANOMALY': 'صفوف بها ملاحظة', 'PRINTED EXPIRY BEFORE TODAY': 'تاريخ الانتهاء المطبوع سابق لليوم', 'HIJRI EXPIRY DATES': 'تواريخ انتهاء هجرية', 'Renewal not shown in the file': 'التجديد غير ظاهر في الملف', 'Marked هـ; the rest are marked م': 'معلَّمة بـ (هـ)، والبقية معلَّمة بـ (م)', 'DATES TO CONFIRM': 'تواريخ للتأكيد',
    'Still published as licensed': 'ما زالت منشورة كجهات مرخصة', 'Unreadable, malformed, missing or implausible': 'غير مقروءة أو غير صالحة أو مفقودة أو غير معقولة',
    'READINESS TO SUBMIT': 'الجاهزية للتقديم', 'ONGOING COMPLIANCE COVERAGE': 'تغطية الالتزام المستمر', 'Licensing readiness': 'جاهزية الترخيص',
    'TOP 5 GAPS BLOCKING SUBMISSION': 'أهم 5 فجوات تعيق التقديم', 'TOP 5 OPEN ONGOING OBLIGATIONS': 'أهم 5 التزامات مستمرة مفتوحة',
    'Estimated 8 weeks to a complete application at current pace. The business plan cannot be board-approved until the regulator\'s non-objection is in hand.': 'الوقت المقدر لاكتمال الطلب 8 أسابيع بالوتيرة الحالية. لا يمكن لمجلس الإدارة اعتماد خطة العمل قبل الحصول على عدم ممانعة الجهة الرقابية.',
    'Ongoing obligations begin on licensing. The monthly risk report, record retention and the technology risk profile are the largest open items.': 'تبدأ الالتزامات المستمرة عند الترخيص. أكبر البنود المفتوحة: تقرير المخاطر الشهري، وحفظ السجلات، وملف المخاطر التقنية.',
    'Dashboard': 'لوحة المتابعة', 'Obligation Register': 'سجل الالتزامات', 'Licensed Market': 'السوق المرخص', 'Article 76 Watch': 'رصد المادة 76', 'Licensing Readiness': 'جاهزية الترخيص',
    'Regulatory Updates': 'التحديثات التنظيمية', 'Evidence Vault': 'خزانة الأدلة', 'Audit Trail': 'سجل التدقيق', 'Settings': 'الإعدادات', 'Counterparty Check': 'التحقق من الأطراف المقابلة', 'Register Reconciliation': 'مطابقة السجل',
    'Insurer profile': 'حساب شركة التأمين', 'Reinsurer profile': 'حساب شركة إعادة التأمين', 'Regulator profile': 'حساب الجهة الرقابية', 'Simulated regulator view': 'عرض تنظيمي محاكى', 'Simulated supervisory view. Not an official Insurance Authority system.': 'عرض إشرافي محاكى. ليس نظامًا رسميًا لهيئة التأمين.', 'Simulated supervisory view. Not an official Insurance Authority system. Reads the published register of 191 licensed entities.': 'عرض إشرافي محاكى. ليس نظامًا رسميًا لهيئة التأمين. يقرأ السجل المنشور لـ191 جهة مرخصة.',
    'Nuqta Insurtech': 'نقطة للتقنية التأمينية', 'Thabat Re': 'ثبات لإعادة التأمين', 'Insurance Authority': 'هيئة التأمين',
    'Insurance Authority sandbox participant · applying for an Insurtech Company licence': 'مشارك في البيئة التنظيمية التجريبية لهيئة التأمين · يتقدم بطلب ترخيص شركة تقنية تأمينية',
    'Fictional reinsurer for the demo · counterparty checks against the IA register': 'شركة إعادة تأمين افتراضية للعرض · التحقق من الأطراف المقابلة في سجل الهيئة',
    'Supervision view (demo) · all licensed entities and the register file': 'عرض إشرافي (تجريبي) · جميع الجهات المرخصة وملف السجل',
    'Obligation register, Article 76 watch, licensing readiness and evidence.': 'سجل الالتزامات، ورصد المادة 76، وجاهزية الترخيص، والأدلة.',
    'Check that every cedant, retrocessionaire and reinsurance broker is licensed and in date before binding.': 'التحقق من أن كل شركة مُسنِدة ومعيد إسناد ووسيط إعادة تأمين مرخص وساري الترخيص قبل إبرام الاتفاقية.',
    'All 191 licensed entities and the anomalies in the published register file.': 'جميع الجهات المرخصة الـ191 والخلل في ملف السجل المنشور.',
    'Compliance officer': 'مسؤول الالتزام', 'Supervision analyst': 'محلل إشرافي', 'Head of Compliance': 'رئيس الالتزام', 'Thabat Re (fictional)': 'ثبات لإعادة التأمين (افتراضية)', 'Demo profile': 'حساب تجريبي',
    'Search obligations, rules, evidence': 'ابحث في الالتزامات والقواعد والأدلة', 'Search licensed entities': 'ابحث في الجهات المرخصة', 'Search counterparties': 'ابحث في الأطراف المقابلة',
    'Online comparison and sale': 'المقارنة والبيع عبر الإنترنت', 'Embedded distribution': 'التوزيع المدمج', 'Claims digitisation': 'رقمنة المطالبات', 'Underwriting analytics': 'تحليلات الاكتتاب', 'Reinsurance placement': 'إسناد إعادة التأمين',
    // Article 76 ground titles (Hawkmatech's short labels; the official Arabic ground text is shown separately)
    'Dormancy': 'عدم ممارسة النشاط', 'Non-compliance with the Law or Regulations': 'عدم الالتزام بالنظام أو اللائحة', 'False information to the regulator': 'تقديم معلومات غير صحيحة للجهة التنظيمية',
    'Conduct hazardous to clients or shareholders': 'ممارسات تعرّض حقوق المؤمن لهم أو المساهمين للخطر', 'Insolvency': 'الإفلاس', 'Fraudulent conduct': 'النصب والاحتيال',
    'Capital below the prescribed minimum': 'انخفاض رأس المال عن الحد الأدنى', 'Activity falls to an unviable level': 'انخفاض النشاط إلى مستوى غير فعال',
    'Delayed payments to beneficiaries': 'التأخر في الدفع للمستفيدين', 'Refusing examination': 'رفض الفحص', 'Unpaid final judgment': 'عدم تنفيذ حكم نهائي',
  };
  // Arabic for the reconciliation explanations, by defect key: [what, suggested fix].
  D.reconAr = {
    noStatus: ['يدرج السجل كل جهة مع تاريخ انتهاء، لكنه لا يبيّن ما إذا كان الترخيص ساريًا أو مستحق التجديد أو منتهيًا أو معلقًا. على القارئ استنتاج ذلك صفًا صفًا.', 'إضافة عمود حالة محسوب من تاريخ الانتهاء، ومؤشر تعليق تحدده الهيئة. القيم المقترحة لليوم معروضة أدناه.'],
    expired: ['تاريخ الانتهاء المطبوع في الملف سابق لليوم، والجهة ما زالت ضمن القائمة المنشورة. ربما جُدِّد الترخيص بعد إعداد الملف؛ والملف وحده لا يبيّن ذلك.', 'تأكيد تاريخ الانتهاء الحالي مع الهيئة وطباعته في الإصدار التالي.'],
    hijri: ['معظم تواريخ الانتهاء ميلادية ومعلَّمة بـ (م)، وهذه هجرية ومعلَّمة بـ (هـ). التعليم صحيح، لكن على القارئ أو المحلل الآلي التحقق من اللاحقة في كل صف قبل مقارنة التواريخ.', 'نشر تقويم واحد لكل عمود، أو إضافة عمود مستقل للتقويم. التحويلات وفق تقويم أم القرى معروضة.'],
    ymd: ['العمود بصيغة يوم/شهر/سنة، لكن هذا الصف مطبوع بصيغة سنة/شهر/يوم.', 'استخدام صيغة تاريخ واحدة للعمود كله.'],
    licence: ['شركتان تحملان الرقم التسلسلي 126 بعد الشرطة (202610/126 و202604/126). الرقمان الكاملان مختلفان، فقد يكون ذلك مقصودًا؛ ويحسن التأكد منه.', 'تأكيد رقمي الترخيص وفق شهادتي الترخيص.'],
  };
})();

// ---- Arabic for data sentences and for sentences the app builds at run time (added 4 Dec 2026)
(function () {
  const D = window.HAWKMA_DATA; const T = D.tr;
  const ADD = {
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. False information in the licensing application is a ground for licence withdrawal (the Arabic text specifies deliberate). Every figure in the licence application and periodic reports needs a named preparer and a reviewer.": "تنطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية التي تُلزم الشركة باللائحة التنفيذية. وتُعد المعلومات غير الصحيحة في طلب الترخيص سببًا لسحب الترخيص (ويشترط النص العربي أن تكون متعمدة). ويلزم أن يكون لكل رقم في طلب الترخيص والتقارير الدورية مُعِدّ ومراجِع مسمّيان.",
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. Relevant because the platform collects premiums and passes refunds and claim payments through to clients for partner insurers.": "تنطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية التي تُلزم الشركة باللائحة التنفيذية. وهي ذات صلة لأن المنصة تحصّل الأقساط وتمرّر المبالغ المستردة ومدفوعات المطالبات إلى العملاء نيابة عن شركات التأمين الشريكة.",
"Applies because the platform ranks and declines quotes automatically. Every automated refusal needs a recorded, explainable reason; the decline-reason log is in build.": "تنطبق لأن المنصة ترتّب عروض الأسعار وترفضها آليًا. ويلزم لكل رفض آلي سبب مسجّل وقابل للتفسير؛ وسجل أسباب الرفض قيد التطوير.",
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. No dispute is open. A judgment register makes the obligation testable.": "تنطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية التي تُلزم الشركة باللائحة التنفيذية. ولا يوجد نزاع قائم. ويجعل سجل الأحكام هذا الالتزام قابلًا للاختبار.",
"Applies to the applicant entity. Nuqta Insurtech is incorporated with a commercial registration; no activity is carried out by individuals in their own name.": "تنطبق على الجهة مقدمة الطلب. نقطة للتقنية التأمينية مؤسسة بسجل تجاري؛ ولا يُمارس أي نشاط من قبل أفراد بأسمائهم الشخصية.",
"Applies to every line of this register: an open gap is a potential violation, not an internal to-do. A breach log feeds the monthly risk report (OB-008).": "تنطبق على كل بند في هذا السجل: الفجوة المفتوحة مخالفة محتملة وليست مهمة داخلية. ويغذّي سجل المخالفات تقرير المخاطر الشهري (OB-008).",
"Applies to the company risk profile. Technology risks sit in an engineering backlog, not in the risk profile, and no control review cycle is set.": "تنطبق على ملف مخاطر الشركة. مخاطر التقنية مدرجة في قائمة أعمال الفريق الهندسي لا في ملف المخاطر، ولم تُحدد دورة لمراجعة الضوابط.",
"Applies because commission rates differ between partner insurers, which can bias ranking. The policy exists; no conflicts register is kept.": "تنطبق لأن نسب العمولة تختلف بين شركات التأمين الشريكة، مما قد يؤدي إلى انحياز الترتيب. السياسة موجودة؛ لكن لا يُحتفظ بسجل لتعارض المصالح.",
"Applies to the platform. The continuity plan is due for its annual refresh and does not yet use the approved incident classification.": "تنطبق على المنصة. خطة استمرارية الأعمال مستحقة للتحديث السنوي ولا تعتمد بعد التصنيف المعتمد للحوادث.",
"Applies to the public platform. Terms and confidentiality are published; security instructions and payment methods are missing.": "تنطبق على المنصة العامة. الشروط والأحكام وإشعار السرية منشوران؛ أما تعليمات الأمان ووسائل الدفع فغير موجودة.",
"Applies because a launch campaign has been drafted. It has not been submitted for approval and must not run until it is.": "تنطبق لأنه تمت صياغة حملة إطلاق. ولم تُقدَّم للحصول على الموافقة، ويجب ألا تُطلق قبل ذلك.",
"Applies to every client onboarded. Identity is verified against a national digital identity source at onboarding.": "تنطبق على كل عميل يُسجَّل. يُتحقق من الهوية عبر مصدر وطني للهوية الرقمية عند التسجيل.",
"Applies because the platform connects to partner insurers for quotes. Two of four partner connections are live.": "تنطبق لأن المنصة ترتبط بشركات التأمين الشريكة للحصول على عروض الأسعار. اثنان من أربعة ارتباطات مع الشركاء مفعّلان.",
"Applies to every client. The procedure is published in the app and complaints are logged with response times.": "تنطبق على كل عميل. الإجراء منشور في التطبيق، وتُسجَّل الشكاوى مع أوقات الاستجابة.",
"Applies to the platform itself. The client-profile API is live; the insurer-facing interface is in build.": "تنطبق على المنصة ذاتها. واجهة الربط البرمجي لملف العميل مفعّلة؛ والواجهة الموجهة لشركات التأمين قيد التطوير.",
"Applies to all client communication. Product summaries are reviewed by compliance before publication.": "تنطبق على جميع المراسلات مع العملاء. يراجع فريق الالتزام ملخصات المنتجات قبل نشرها.",
"Effect on register: a dormancy monitor is added to the procedure; owner Faisal; no deadline change.": "الأثر على السجل: إضافة مراقبة للحسابات الخاملة إلى الإجراء؛ المسؤول فيصل؛ دون تغيير في الموعد النهائي.",
"Every submission to the regulator has a named preparer and a second reviewer before it is sent.": "لكل ما يُقدَّم إلى الجهة الرقابية مُعِدّ مسمّى ومراجِع ثانٍ قبل إرساله.",
"Open gaps in the obligation register. Any high-risk gap is at risk; any other gap is watch.": "الفجوات المفتوحة في سجل الالتزامات. أي فجوة عالية المخاطر تُصنف معرضة للخطر؛ وأي فجوة أخرى تُصنف تحت المراقبة.",
"Added source: Implementing Regulations of the Cooperative Insurance Companies Control Law": "إضافة مصدر: اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني",
"Notify the regulator immediately of material changes or technology and financial risks": "إشعار الجهة الرقابية فورًا بالتغييرات الجوهرية أو المخاطر التقنية والمالية",
"Policies sold per month. Watch if a month falls more than 25% below the previous one.": "عدد الوثائق المبيعة شهريًا. تحت المراقبة إذا انخفض شهر بأكثر من 25% عن الشهر السابق.",
"A named inspection liaison, and the inspection pack has been exported at least once.": "تسمية منسق للتفتيش، وتصدير حزمة التفتيش مرة واحدة على الأقل.",
"Applies to the client portal. Upload accepts JPEG, PNG, HEIC and PDF up to 20 MB.": "تنطبق على بوابة العملاء. يقبل الرفع ملفات JPEG وPNG وHEIC وPDF بحجم يصل إلى 20 ميجابايت.",
"Act with honesty, transparency and fairness at every stage of the relationship": "التصرف بأمانة وشفافية وعدالة في جميع مراحل العلاقة",
"Maintain professional skills and train staff, including in insurance business": "الحفاظ على المهارات المهنية وتدريب الموظفين، بما في ذلك في أعمال التأمين",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(1) and (4))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 10(1) و(4) من قواعد التقنية المالية التأمينية)",
"Keep sufficient administrative, financial, operational and human resources": "الاحتفاظ بموارد إدارية ومالية وتشغيلية وبشرية كافية",
"Obtain prior approval before marketing or advertising licensed activities": "الحصول على موافقة مسبقة قبل تسويق الأنشطة المرخصة أو الإعلان عنها",
"Refunds and claim pass-throughs owed to clients, against their due dates.": "المبالغ المستردة ومدفوعات المطالبات المستحقة للعملاء، مقابل تواريخ استحقاقها.",
"Obtain client approval before changing agreed disclosures and conditions": "الحصول على موافقة العميل قبل تغيير الإفصاحات والشروط المتفق عليها",
"Applies to every change in terms. Re-consent is designed but not built.": "تنطبق على كل تغيير في الشروط. تم تصميم إعادة الموافقة لكن لم يتم تطويرها.",
"Shares a merged row with Waseet Alsahab; licence and expiry not legible": "يشترك في صف مدمج مع Waseet Alsahab؛ الترخيص وتاريخ الانتهاء غير مقروءين",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(4)(c))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 5(4)(ج) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 7(3)(a))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 7(3)(أ) من قواعد التقنية المالية التأمينية)",
"Baseline source. All obligations from these Rules are in the register.": "المصدر المرجعي الأساسي. جميع الالتزامات الواردة في هذه القواعد مدرجة في السجل.",
"Evidence sufficient insurance and technology knowledge and experience": "إثبات المعرفة والخبرة الكافية في التأمين والتقنية",
"Pay amounts due to beneficiaries without unjustified refusal or delay": "دفع المبالغ المستحقة للمستفيدين دون رفض أو تأخير غير مبرر",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(12))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 9(12) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(5))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 10(5) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(8))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 10(8) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(1))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 12(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(4))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 12(4) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(6))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 12(6) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 13(1))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 13(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(2))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 5(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(2))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 6(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(5))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 6(5) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 7(1))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 7(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 8(2))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 8(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(2))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 9(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(5))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 9(5) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(8))": "مستخرج من الأساس المرجعي لقواعد التقنية المالية التأمينية (المادة 9(8) من قواعد التقنية المالية التأمينية)",
"within the period and according to the conditions specified by SAMA": "خلال المدة ووفقًا للشروط التي يحددها البنك المركزي السعودي",
"Evidence linked: Data Protection and Confidentiality Policy v2.pdf": "ربط دليل: Data Protection and Confidentiality Policy v2.pdf",
"Encrypt every electronic exchange with clients and third parties": "تشفير جميع التبادلات الإلكترونية مع العملاء والأطراف الثالثة",
"Evidence linked: Board Minutes, business plan first reading.pdf": "ربط دليل: Board Minutes, business plan first reading.pdf",
"Brokers and agents: semi-annual statements of business placed": "الوسطاء والوكلاء: بيانات نصف سنوية بالأعمال المسندة",
"Notify clients in good time before a fixed-term service ends": "إشعار العملاء في وقت مناسب قبل انتهاء الخدمة محددة المدة",
"Extracted from the Implementing Regulations (Art. 76(1)(j))": "مستخرج من اللائحة التنفيذية (المادة 76(1)(ي))",
"Report discovered, occurred and expected risks every month": "الإبلاغ شهريًا عن المخاطر المكتشفة والواقعة والمتوقعة",
"Run a fair, transparent and accessible complaints process": "تطبيق إجراء عادل وشفاف وميسّر لمعالجة الشكاوى",
"Brokers and agents: semi-annual statements of commissions": "الوسطاء والوكلاء: بيانات نصف سنوية بالعمولات",
"Disclose the commission or fee received for each service": "الإفصاح عن العمولة أو الرسوم المستلمة عن كل خدمة",
"Make sure every submission to the regulator is accurate": "التأكد من دقة كل ما يُقدَّم إلى الجهة الرقابية",
"Claim pass-through from partner insurer (client C-0981)": "تمرير مطالبة من شركة تأمين شريكة (العميل C-0981)",
"through training and working with experts in the field": "من خلال التدريب والعمل مع خبراء في المجال",
"Row lists two licence numbers (36, 37) in the PDF text": "يتضمن الصف رقمي ترخيص (36، 37) في نص ملف PDF",
"Let clients upload photos and files in common formats": "تمكين العملاء من رفع الصور والملفات بالصيغ الشائعة",
"Insurers: audited financial statements within 90 days": "شركات التأمين: القوائم المالية المدققة خلال 90 يومًا",
"Professional Indemnity Insurance Certificate 2025.pdf": "Professional Indemnity Insurance Certificate 2025.pdf",
"Code of Conduct and Conflicts of Interest Policy.pdf": "Code of Conduct and Conflicts of Interest Policy.pdf",
"Stay within the licensed activities unless approved": "الالتزام بالأنشطة المرخصة ما لم تتم الموافقة على غير ذلك",
"Add technology and security risks to risk profile": "إضافة المخاطر التقنية والأمنية إلى ملف المخاطر",
"Comply with final judgments in insurance disputes": "الالتزام بالأحكام النهائية في منازعات التأمين",
"Data Protection and Confidentiality Policy v2.pdf": "Data Protection and Confidentiality Policy v2.pdf",
"Evidence linked: Platform Release Notes v2.4.pdf": "ربط دليل: Platform Release Notes v2.4.pdf",
"Record the commencement period from the licence": "تسجيل مدة بدء النشاط الواردة في الترخيص",
"Keep source evidence for each submitted figure": "الاحتفاظ بالأدلة المصدرية لكل رقم مقدَّم",
"Board Minutes, business plan first reading.pdf": "Board Minutes, business plan first reading.pdf",
"Comply with information security requirements": "الالتزام بمتطلبات أمن المعلومات",
"Approved 52 baseline obligations after review": "اعتماد 52 التزامًا أساسيًا بعد المراجعة",
"Automate volume, client and complaint counts": "أتمتة أعداد الوثائق والعملاء والشكاوى",
"Compliance officer sign-off on the full map": "اعتماد مسؤول الالتزام للخريطة كاملة",
"Add compliance review to campaign checklist": "إضافة مراجعة الالتزام إلى قائمة تحقق الحملات",
"Minimise data shared with partner insurers": "تقليل البيانات المشاركة مع شركات التأمين الشريكة",
"Insurance agent, third party administrator": "وكيل تأمين، مدير مطالبات طرف ثالث",
"Outsourcing Agreement (cloud hosting).pdf": "Outsourcing Agreement (cloud hosting).pdf",
"Integrate national identity verification": "ربط التحقق من الهوية الوطنية",
"Monthly Operations Summary Nov 2026.xlsx": "Monthly Operations Summary Nov 2026.xlsx",
"Status changed: In progress → Compliant": "تغيير الحالة: قيد التنفيذ ← مستوفى",
"Obtain the prescribed application form": "الحصول على نموذج الطلب المعتمد",
"Compliance review of product summaries": "مراجعة الالتزام لملخصات المنتجات",
"Owner changed: Rand Al-Kharashi → Omar": "تغيير المسؤول: رند الخراشي ← عمر",
"Record encryption standard in policy": "توثيق معيار التشفير في السياسة",
"Licence Application Pack (draft).pdf": "Licence Application Pack (draft).pdf",
"Set annual targets in business plan": "تحديد المستهدفات السنوية في خطة العمل",
"Keep client information up to date": "تحديث بيانات العملاء باستمرار",
"Information Security Policy v2.pdf": "Information Security Policy v2.pdf",
"Insurers: minimum paid-up capital": "شركات التأمين: الحد الأدنى لرأس المال المدفوع",
"Map PDPL and AML/CTF obligations": "حصر التزامات نظام حماية البيانات الشخصية ومكافحة غسل الأموال وتمويل الإرهاب",
"Proposed owner: Rand Al-Kharashi": "المسؤول المقترح: رند الخراشي",
"Penetration Test Report 2026.pdf": "Penetration Test Report 2026.pdf",
"Document data flows per partner": "توثيق تدفقات البيانات لكل شريك",
"Confirm current Saudi headcount": "تأكيد العدد الحالي للموظفين السعوديين",
"Platform Release Notes v2.4.pdf": "Platform Release Notes v2.4.pdf",
"Publish confidentiality notice": "نشر إشعار السرية",
"Show the reason to the client": "عرض السبب على العميل",
"Enforce TLS on all endpoints": "فرض TLS على جميع نقاط الاتصال",
"Insurance broker, aggregator": "وسيط تأمين، منصة مقارنة",
"File first quarterly report": "تقديم أول تقرير ربع سنوي",
"File first monthly summary": "تقديم أول ملخص شهري",
"Name an inspection liaison": "تسمية منسق للتفتيش",
"Training needs assessment": "تقييم الاحتياجات التدريبية",
"Insurers: solvency margin": "شركات التأمين: هامش الملاءة",
"Insurer-facing interface": "الواجهة الموجهة لشركات التأمين",
"Service description page": "صفحة وصف الخدمة",
"List outsourced services": "حصر الخدمات المسندة لطرف خارجي",
"Interface documentation": "توثيق الواجهة",
"ID has 9 digits, not 10": "رقم الهوية مكون من 9 أرقام بدلًا من 10",
"Freeze launch campaign": "إيقاف حملة الإطلاق",
"Draft acknowledgements": "صياغة الإقرارات",
"First monitoring cycle": "دورة المراقبة الأولى",
"Continuity of activity": "استمرارية النشاط",
"Recorded restore test": "اختبار استعادة موثق",
"Build re-consent flow": "تطوير مسار إعادة الموافقة",
"Owner assigned: Omar": "تعيين المسؤول: عمر",
"Annual training plan": "خطة التدريب السنوية",
"Insurance aggregator": "منصة مقارنة تأمين",
"Evidence linked (1)": "ربط أدلة (1)",
"Close open findings": "إغلاق الملاحظات المفتوحة",
"List trigger events": "حصر الأحداث المحفزة",
"Phone verification": "التحقق عبر الهاتف",
"Staff attestations": "إقرارات الموظفين",
"Actuarial services": "الخدمات الاكتوارية",
"Activation notice": "إشعار التفعيل",
"Compliance manual": "دليل الالتزام",
"Penetration test": "اختبار الاختراق",
"Footer component": "مكوّن تذييل الصفحة",
"Request approval": "طلب الموافقة",
"General, Health": "عام، صحي",
"Upload feature": "خاصية الرفع",
"Daily backups": "نسخ احتياطي يومي",
"In-app chat": "محادثة داخل التطبيق",
"Breach log": "سجل المخالفات",
"Quarterly": "ربع سنوي",
"Once": "مرة واحدة",
"CEO": "الرئيس التنفيذي",
"Applies to every Insurtech Company. Article 1 pulls nine further instruments into scope. The Personal Data Protection Law and AML/CTF mappings are complete; the Electronic Transactions Law and Anti-Cyber Crime Law mappings are in draft.": "تنطبق على كل شركة تقنية مالية تأمينية. تُدخل المادة 1 تسعة صكوك نظامية أخرى ضمن النطاق. اكتملت مطابقة نظام حماية البيانات الشخصية ومتطلبات مكافحة غسل الأموال وتمويل الإرهاب، أما مطابقة نظام التعاملات الإلكترونية ونظام مكافحة الجرائم المعلوماتية فلا تزال مسودة.",
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. Obstructing an inspection is a ground for licence withdrawal. The inspection pack export in this register is the first response.": "تنطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية، التي تُلزم الشركة باللائحة التنفيذية. وتُعد عرقلة التفتيش سببًا لسحب الترخيص. ويمثل تصدير حزمة التفتيش في هذا السجل الاستجابة الأولى.",
"Applies to all client records. The retention period is set by the regulator and has not been confirmed; current configuration deletes chat transcripts after 12 months.": "تنطبق على جميع سجلات العملاء. تحدد الجهة الرقابية مدة الاحتفاظ ولم تُؤكَّد بعد؛ ويحذف الإعداد الحالي نصوص المحادثات بعد 12 شهرًا.",
"Applies because the regulator assesses the team before licensing. Four of five management CVs are collected; the insurance experience of the CTO is not yet evidenced.": "تنطبق لأن الجهة الرقابية تقيّم الفريق قبل الترخيص. جُمعت أربع من خمس سير ذاتية للإدارة؛ ولم تُقدَّم بعد أدلة على الخبرة التأمينية لدى الرئيس التنفيذي للتقنية.",
"Applies because hosting and SMS delivery are outsourced. Approval has not been requested, and the SMS contract has no clause binding the provider to the Rules.": "تنطبق لأن الاستضافة وإرسال الرسائل النصية مُسندة إلى جهات خارجية. لم يُطلب الحصول على الموافقة، ولا يتضمن عقد الرسائل النصية بندًا يُلزم المزوّد بالقواعد.",
"Applies from the day the initial licence is granted. The launch plan exists; the period itself is set by the regulator in the licence and is not yet known.": "تنطبق من تاريخ منح الترخيص المبدئي. خطة الإطلاق موجودة؛ أما المدة ذاتها فتحددها الجهة الرقابية في الترخيص ولم تُعرف بعد.",
"Applies before licensing and every year after. The board has a draft plan, but non-objection has not been requested, so the board cannot yet approve it.": "تنطبق قبل الترخيص وسنويًا بعده. لدى مجلس الإدارة مسودة خطة، لكن لم يُطلب خطاب عدم الممانعة، لذا لا يمكن لمجلس الإدارة اعتمادها بعد.",
"Applies to all client data. The policy is in place; partner insurers still receive full client profiles where a quote needs only part of them.": "تنطبق على جميع بيانات العملاء. السياسة قائمة؛ إلا أن شركات التأمين الشريكة لا تزال تتلقى ملفات العملاء كاملة حين لا يتطلب عرض السعر إلا جزءًا منها.",
"Applies to every channel. All client and partner traffic runs over TLS 1.3; the encryption standard is in the Information Security Policy.": "تنطبق على كل قناة. تمر جميع حركة بيانات العملاء والشركاء عبر TLS 1.3؛ ومعيار التشفير وارد في سياسة أمن المعلومات.",
"Applies because clients see quotes from several insurers. The platform does not yet say which party carries the risk on each product.": "تنطبق لأن العملاء يطّلعون على عروض أسعار من عدة شركات تأمين. ولا تبيّن المنصة بعد الطرف الذي يتحمل الخطر في كل منتج.",
"Applies to all client information. The cloud provider has attested to in-Kingdom hosting and the contract fixes the region.": "تنطبق على جميع معلومات العملاء. أقرّ مزوّد الخدمات السحابية بالاستضافة داخل المملكة، ويحدد العقد المنطقة.",
"Applies to every client record. Clients are prompted to confirm details at renewal; there is no check between renewals.": "تنطبق على كل سجل عميل. يُطلب من العملاء تأكيد بياناتهم عند التجديد؛ ولا يوجد تحقق بين التجديدات.",
"Applies to every client login. 2FA with SMS OTP is enforced; clients receive an electronic notice on activation.": "تنطبق على كل عملية دخول للعميل. يُفرض التحقق الثنائي برمز تحقق عبر رسالة نصية؛ ويتلقى العملاء إشعارًا إلكترونيًا عند التفعيل.",
"Applies on any trigger event. Triggers are listed; the escalation route to the regulator is not yet documented.": "تنطبق عند وقوع أي حدث مُحفِّز. المحفزات مُدرجة؛ ولم يُوثَّق بعد مسار التصعيد إلى الجهة الرقابية.",
"Applies before any service is sold. Clients can cancel only by phone and refunds are manual bank transfers.": "تنطبق قبل بيع أي خدمة. لا يستطيع العملاء الإلغاء إلا عبر الهاتف، وتُرد المبالغ بتحويلات بنكية يدوية.",
"Applies because the platform earns a commission from partner insurers. The quote screen does not show it.": "تنطبق لأن المنصة تتقاضى عمولة من شركات التأمين الشريكة. ولا تعرضها شاشة عرض السعر.",
"Commence licensed activities on time and keep them active; six months dormant is a withdrawal ground": "مباشرة الأعمال المرخصة في موعدها والاستمرار في مزاولتها؛ فالتوقف ستة أشهر سبب لسحب الترخيص",
"Applies to every client. Verification is automated; monthly sampling of KYC files has not started.": "تنطبق على كل عميل. التحقق مؤتمت؛ ولم يبدأ الفحص الشهري لعينات ملفات اعرف عميلك.",
"Days since the last policy was sold through the platform. Watch at 90 days, at risk at 150.": "الأيام منذ بيع آخر وثيقة عبر المنصة. تحت المراقبة عند 90 يومًا، ومعرّضة للخطر عند 150.",
"Include technology, operational and security risks in the risk profile and review controls": "تضمين المخاطر التقنية والتشغيلية والأمنية في ملف المخاطر ومراجعة الضوابط",
"Applies from licensing. The footer component is ready and waits for the licence number.": "تنطبق من تاريخ الترخيص. مكوّن تذييل الصفحة جاهز وبانتظار رقم الترخيص.",
"Do not discriminate between clients, and give reasons for any refusal or cancellation": "عدم التمييز بين العملاء، وبيان أسباب أي رفض أو إلغاء",
"Newer entry; ID and licence not legible in the PDF text; expiry from the register CSV": "قيد أحدث؛ الرقم التعريفي والترخيص غير مقروءين في نص ملف PDF؛ وتاريخ الانتهاء مأخوذ من ملف CSV للسجل",
"Disclose terms of use, security instructions, payment methods and confidentiality": "الإفصاح عن شروط الاستخدام وتعليمات الأمان وطرق الدفع والسرية",
"Applies throughout. A first compliance monitoring cycle is scheduled for Q1 2027.": "تنطبق طوال الوقت. جُدولت أول دورة لرصد الالتزام في الربع الأول من 2027.",
"Build standard interfaces to exchange basic client information electronically": "بناء واجهات قياسية لتبادل معلومات العملاء الأساسية إلكترونيًا",
"Open gaps in the Client Rights and Market Conduct categories of the register.": "الفجوات المفتوحة في فئتي حقوق العملاء وسلوكيات السوق في السجل.",
"Extracted 6 new and 2 changed obligations from the Implementing Regulations": "استخراج 6 التزامات جديدة و2 معدّلة من اللائحة التنفيذية",
"Row misaligned in the PDF text; matched to the register CSV by expiry date": "صف غير منتظم في نص ملف PDF؛ طوبق مع ملف CSV للسجل بتاريخ الانتهاء",
"Treat any breach of these Rules as a regulatory violation and escalate it": "اعتبار أي مخالفة لهذه القواعد مخالفة نظامية وتصعيدها",
"Shares a merged row with Gallagher Re; ID, licence and expiry not legible": "يشترك في صف مدمج مع Gallagher Re؛ الرقم التعريفي والترخيص وتاريخ الانتهاء غير مقروءة",
"Keep client data confidential and use it only for the purpose collected": "الحفاظ على سرية بيانات العملاء وعدم استخدامها إلا للغرض الذي جُمعت من أجله",
"Applies to every annual policy sold. No renewal reminder is sent today.": "تنطبق على كل وثيقة سنوية مُباعة. لا يُرسل حاليًا أي تذكير بالتجديد.",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(4)(a))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 5(4)(أ))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(4)(d))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 5(4)(د))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 7(3)(b))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 7(3)(ب))",
"Extracted baseline register from the Insurtech Rules, Articles 1 to 13": "خط أساس السجل المستخرج من قواعد التقنية المالية التأمينية، المواد من 1 إلى 13",
"Agree a cancellation and withdrawal mechanism with electronic refunds": "الاتفاق على آلية للإلغاء والانسحاب مع استرداد المبالغ إلكترونيًا",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(11))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 9(11))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 10(3))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(7))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 10(7))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 11(2))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 11(2))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 12(3))",
"Obtain approval before outsourcing and bind providers to these Rules": "الحصول على الموافقة قبل الإسناد إلى جهات خارجية وإلزام المزوّدين بهذه القواعد",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(8))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 12(8))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(1))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 5(1))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 5(3))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 6(3))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(6))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 6(6))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 7(2))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 7(2))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 8(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 8(3))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(3))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 9(3))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(6))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 9(6))",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(9))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (قواعد التقنية المالية التأمينية، المادة 9(9))",
"Open internal conduct investigations, from the compliance case log.": "التحقيقات الداخلية المفتوحة في السلوك المهني، من سجل حالات الالتزام.",
"Keep electronic records of client documents and every transaction": "الاحتفاظ بسجلات إلكترونية لمستندات العملاء ولكل معاملة",
"Evidence linked: Management CVs and Qualifications (4 of 5).pdf": "ربط دليل: Management CVs and Qualifications (4 of 5).pdf",
"Apply Know Your Client procedures and document client identity": "تطبيق إجراءات اعرف عميلك وتوثيق هوية العميل",
"Enable data exchange with the entities the platform links to": "تمكين تبادل البيانات مع الجهات التي ترتبط بها المنصة",
"Extracted from the Implementing Regulations (Art. 76(1)(c))": "مستخرج من اللائحة التنفيذية (المادة 76(1)(ج))",
"Extracted from the Implementing Regulations (Art. 76(1)(k))": "مستخرج من اللائحة التنفيذية (المادة 76(1)(ك))",
"Service providers: qualification exam for free professions": "مقدمو الخدمات: اختبار التأهيل للمهن الحرة",
"Evidence linked: Monthly Operations Summary Nov 2026.xlsx": "ربط دليل: Monthly Operations Summary Nov 2026.xlsx",
"Obtain clear client acknowledgements before platform use": "الحصول على إقرارات واضحة من العملاء قبل استخدام المنصة",
"Applies to all staff. No training plan exists for 2027.": "تنطبق على جميع الموظفين. لا توجد خطة تدريب لعام 2027.",
"Evidence linked: Cyber Incident Reporting Procedure.pdf": "ربط دليل: Cyber Incident Reporting Procedure.pdf",
"Provide an easy way for clients to contact the company": "توفير وسيلة سهلة لتواصل العملاء مع الشركة",
"Row lists two licence numbers (28, 29) in the PDF text": "يتضمن الصف رقمَي ترخيص (28، 29) في نص ملف PDF",
"Host and store all client information in Saudi Arabia": "استضافة جميع معلومات العملاء وتخزينها في المملكة العربية السعودية",
"Extracted from the Implementing Regulations (Art. 75)": "مستخرج من اللائحة التنفيذية (المادة 75)",
"Platform Terms of Use and Client Acknowledgements.pdf": "Platform Terms of Use and Client Acknowledgements.pdf",
"Licence number 126 also printed against Lockton MENA": "رقم الترخيص 126 مطبوع أيضًا مقابل Lockton MENA",
"Identify, manage and disclose conflicts of interest": "تحديد حالات تعارض المصالح وإدارتها والإفصاح عنها",
"Insurers: distribution of surplus to policyholders": "شركات التأمين: توزيع الفائض على المؤمن لهم",
"Publish security instructions and payment methods": "نشر تعليمات الأمان وطرق الدفع",
"Insurtech Rules · قواعد التقنية المالية التأمينية": "قواعد التقنية المالية التأمينية",
"Map and comply with every law named in Article 1": "حصر كل نظام مذكور في المادة 1 والالتزام به",
"Shares a merged row with Comooya in the PDF text": "يشترك في صف مدمج مع Comooya في نص ملف PDF",
"Remove protected attributes from ranking inputs": "إزالة السمات المحمية من مدخلات الترتيب",
"Insurers: management letter before publication": "شركات التأمين: الخطاب الإداري قبل النشر",
"Data Residency Attestation, cloud provider.pdf": "Data Residency Attestation, cloud provider.pdf",
"Show the risk-carrying insurer on every quote": "إظهار شركة التأمين التي تتحمل الخطر في كل عرض سعر",
"Client Identity Verification Procedure v2.pdf": "Client Identity Verification Procedure v2.pdf",
"Give inspection teams full access to records": "تمكين فرق التفتيش من الوصول الكامل إلى السجلات",
"Configure retention across all record types": "ضبط مدد الاحتفاظ لجميع أنواع السجلات",
"Deadline changed: 31 Dec 2026 → 10 Jan 2027": "تغيير الموعد النهائي: 31 Dec 2026 → 10 Jan 2027",
"Row split across two lines in the PDF text": "صف مقسّم على سطرين في نص ملف PDF",
"Roadmap check against licensed activities": "مراجعة خارطة الطريق مقابل الأعمال المرخصة",
"Build monthly summary from platform data": "إعداد الملخص الشهري من بيانات المنصة",
"Add Rules-compliance clause to contracts": "إضافة بند الالتزام بالقواعد إلى العقود",
"Ranking checked against commission bias": "التحقق من خلو الترتيب من تحيّز العمولة",
"Commercial Registration Certificate.pdf": "Commercial Registration Certificate.pdf",
"Periodic refresh for long-term clients": "تحديث دوري لبيانات العملاء طويلي الأمد",
"Link breach log to monthly risk report": "ربط سجل المخالفات بتقرير المخاطر الشهري",
"Sandbox monthly report, November 2026": "التقرير الشهري للبيئة التنظيمية التجريبية، نوفمبر 2026",
"Four-eyes review on every submission": "مراجعة وفق مبدأ العيون الأربع لكل تقديم",
"Operate through a legal person only": "المزاولة من خلال شخص اعتباري فقط",
"Close CTO insurance-experience gap": "سد فجوة الخبرة التأمينية لدى الرئيس التنفيذي للتقنية",
"Submit a quarterly activity report": "تقديم تقرير ربع سنوي عن النشاط",
"Document incident reporting route": "توثيق مسار الإبلاغ عن الحوادث",
"Complaints Handling Procedure.pdf": "Complaints Handling Procedure.pdf",
"Owner assigned: Rand Al-Kharashi": "تعيين المسؤول: رند الخراشي",
"Insurance Authority sandbox team": "فريق البيئة التنظيمية التجريبية في هيئة التأمين",
"Confirm launch to the regulator": "تأكيد الإطلاق للجهة التنظيمية",
"Document verification procedure": "توثيق إجراء التحقق",
"Rehearse inspection pack export": "التدرّب على تصدير حزمة التفتيش",
"Record approval before release": "تسجيل الاعتماد قبل الإصدار",
"Insurers: technical provisions": "شركات التأمين: المخصصات الفنية",
"Escalate any payment past due": "تصعيد أي دفعة تجاوزت موعد استحقاقها",
"Licence application draft v3": "مسودة طلب الترخيص، الإصدار 3",
"Information security policy": "سياسة أمن المعلومات",
"Insurers: statutory deposit": "شركات التأمين: الوديعة النظامية",
"Data residency attestation": "إقرار إقامة البيانات",
"Assessor and loss adjuster": "خبير معاينة وتقدير خسائر",
"Monthly KYC file sampling": "الفحص الشهري لعينات ملفات اعرف عميلك",
"Third party administrator": "مدير طرف ثالث",
"Connect partner insurers": "ربط شركات التأمين الشريكة",
"Agree disclosure wording": "الاتفاق على صياغة الإفصاح",
"Close blocking sections": "إغلاق الأقسام المعيقة",
"Refresh continuity plan": "تحديث خطة استمرارية الأعمال",
"Draft application pack": "إعداد مسودة حزمة الطلب",
"Incident response plan": "خطة الاستجابة للحوادث",
"Design re-consent flow": "تصميم مسار إعادة أخذ الموافقة",
"Automated verification": "التحقق المؤتمت",
"Owner assigned: Noura": "تعيين المسؤول: نورة",
"Request non-objection": "طلب عدم الممانعة",
"Adopt code of conduct": "تبنّي مدونة قواعد السلوك",
"Complaints procedure": "إجراء الشكاوى",
"Insurance consulting": "الاستشارات التأمينية",
"Evidence linked (2)": "ربط أدلة (2)",
"Draft business plan": "إعداد مسودة خطة العمل",
"Submit application": "تقديم الطلب",
"Client-profile API": "واجهة الربط البرمجي لملف العميل",
"Show add-on prices": "عرض أسعار الإضافات",
"Conflicts register": "سجل تعارض المصالح",
"Prompt at renewal": "التنبيه عند التجديد",
"Record attendance": "تسجيل الحضور",
"Judgment register": "سجل الأحكام",
"Readability test": "اختبار سهولة القراءة",
"Insurance broker": "وسيط تأمين",
"Insurance agent": "وكيل تأمين",
"Complaints log": "سجل الشكاوى",
"Board briefed": "إحاطة مجلس الإدارة",
"Request log": "سجل الطلبات",
"Operations": "العمليات",
"Annually": "سنويًا",
"Health": "صحي",
"CTO": "الرئيس التنفيذي للتقنية",
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. Nuqta Insurtech has 9 employees, 3 of them Saudi (33%). The Saudization plan submitted to the regulator must show the annual increase.": "ينطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية التي تُلزم الشركة باللائحة التنفيذية. لدى نقطة للتقنية التأمينية 9 موظفين، منهم 3 سعوديون (33%). يجب أن تُبيّن خطة التوطين المقدمة إلى الجهة الرقابية الزيادة السنوية.",
"Applies because Nuqta Insurtech is in the sandbox and must hold a licence before it sells to the public. The application pack is drafted; the business plan (OB-023) and cancellation mechanism (OB-043) are the blocking sections.": "ينطبق لأن نقطة للتقنية التأمينية في البيئة التنظيمية التجريبية ويجب أن تحصل على الترخيص قبل البيع للجمهور. أُعدّت مسودة ملف الطلب؛ وتمثل خطة العمل (OB-023) وآلية الإلغاء (OB-043) القسمين المعيقين.",
"within the period specified, and keep them active: no business activity for six months from the licence issue date is a ground for licence withdrawal (Implementing Regulations Art. 76(1)(a))": "خلال المدة المحددة، والاستمرار في مزاولتها: يُعد عدم مزاولة أي نشاط تجاري لمدة ستة أشهر من تاريخ إصدار الترخيص سببًا لسحب الترخيص (المادة 76(1)(أ) من اللائحة التنفيذية)",
"Applies through Insurtech Rules Art. 1, which binds the company to the Implementing Regulation. Relevant to any decision to withdraw a product line from the platform.": "ينطبق بموجب المادة 1 من قواعد التقنية المالية التأمينية التي تُلزم الشركة باللائحة التنفيذية. ذو صلة بأي قرار بسحب خط منتجات من المنصة.",
"through training and working with experts in the field, and qualify employees to undertake duties related to insurance work (Implementing Regulations Art. 77)": "من خلال التدريب والعمل مع الخبراء في المجال، وتأهيل الموظفين للقيام بالمهام المتعلقة بأعمال التأمين (المادة 77 من اللائحة التنفيذية)",
"Applies to any cyber incident affecting the platform. The incident procedure names the reporting route and was tested in a tabletop exercise in November.": "ينطبق على أي حادثة سيبرانية تؤثر على المنصة. يحدد إجراء الحوادث مسار الإبلاغ، وقد اختُبر في تمرين محاكاة مكتبي في نوفمبر.",
"Applies every month after the initial licence. The Rules set the frequency, not a submission day; the 10th is an internal target pending confirmation.": "ينطبق كل شهر بعد الترخيص المبدئي. تحدد القواعد الوتيرة لا يوم التقديم؛ واليوم العاشر هدف داخلي بانتظار التأكيد.",
"Applies every quarter. The Rules set the content and frequency, not a submission day; 15 January is an internal target pending confirmation.": "ينطبق كل ربع سنة. تحدد القواعد المحتوى والوتيرة لا يوم التقديم؛ و15 يناير هدف داخلي بانتظار التأكيد.",
"Applies every month after the initial licence. No risk register feeds a monthly report yet; risks are tracked informally by each owner.": "ينطبق كل شهر بعد الترخيص المبدئي. لا يوجد بعد سجل مخاطر يغذي تقريرًا شهريًا؛ ويتابع كل مسؤول المخاطر بصورة غير رسمية.",
"Applies to capital, shareholders and activities. The change-control procedure is in the compliance manual; no change is pending.": "ينطبق على رأس المال والمساهمين والأنشطة. إجراء ضبط التغيير وارد في دليل الالتزام؛ ولا يوجد تغيير معلق.",
"Effect on register: the training plan must cover insurance business, not only technology; owner Rand; deadline unchanged.": "الأثر على السجل: يجب أن تغطي خطة التدريب أعمال التأمين لا التقنية فقط؛ المسؤول رند؛ الموعد النهائي دون تغيير.",
"Applies at onboarding. Acknowledgements are in plain Arabic and English and were readability-tested with ten users.": "ينطبق عند تسجيل العميل. الإقرارات مكتوبة بلغة عربية وإنجليزية واضحة، واختُبرت سهولة قراءتها مع عشرة مستخدمين.",
"Applies to every campaign. A compliance review step is added to the campaign checklist; it has not yet been used.": "ينطبق على كل حملة. أُضيفت خطوة مراجعة الالتزام إلى قائمة تحقق الحملات؛ ولم تُستخدم بعد.",
"Applies throughout. The product roadmap is checked against the licensed activity set before any feature ships.": "ينطبق في جميع الأوقات. تُراجع خارطة طريق المنتج مقابل مجموعة الأنشطة المرخص بها قبل إطلاق أي ميزة.",
"Applies to the whole platform. Policy v2 and a 2026 penetration test exist; two medium findings remain open.": "ينطبق على المنصة بأكملها. توجد السياسة بنسختها الثانية واختبار اختراق لعام 2026؛ ولا تزال ملاحظتان متوسطتان مفتوحتين.",
"Applies throughout. The 2027 resourcing plan funds operations for 18 months; it awaits board approval.": "ينطبق في جميع الأوقات. تموّل خطة الموارد لعام 2027 العمليات لمدة 18 شهرًا؛ وهي بانتظار اعتماد مجلس الإدارة.",
"Applies to every client. Email and phone are verified by one-time code before the record is created.": "ينطبق على كل عميل. يُتحقق من البريد الإلكتروني والهاتف برمز لمرة واحدة قبل إنشاء السجل.",
"Consultation draft. Tracked for changes, never mapped as binding until the final version is issued.": "مشروع مطروح لطلب المرئيات. تُتابع تغييراتها، ولا تُربط بوصفها ملزمة حتى صدور النسخة النهائية.",
"Applies where add-ons are sold. Add-on prices are shown, but the policy-amendment fee is not.": "ينطبق حيثما تُباع الإضافات. أسعار الإضافات معروضة، أما رسوم تعديل الوثيقة فليست معروضة.",
"Consultation detected on Istitlaa: Unified Insurer–Provider Contract. Tracked, not mapped.": "رُصد طلب مرئيات على منصة استطلاع: العقد الموحد بين شركة التأمين ومقدم الخدمة. تجري متابعته دون ربطه.",
"Applies to all client dealings. The code of conduct is adopted and signed by all staff.": "ينطبق على جميع التعاملات مع العملاء. اعتُمدت مدونة السلوك ووقّع عليها جميع الموظفين.",
"Reach at least 30% Saudi employees by the end of the first year and raise it annually": "بلوغ نسبة 30% على الأقل من الموظفين السعوديين بنهاية السنة الأولى ورفعها سنويًا",
"Board-approve the business plan after regulator non-objection and review it annually": "اعتماد مجلس الإدارة لخطة العمل بعد عدم ممانعة الجهة الرقابية ومراجعتها سنويًا",
"Applies to all platform data. Backups run daily; no restore test has been recorded.": "ينطبق على جميع بيانات المنصة. يُجرى النسخ الاحتياطي يوميًا؛ ولم يُسجل أي اختبار استعادة.",
"Keep advertising free of false, misleading or negative claims about competitors": "خلو الإعلانات من الادعاءات الكاذبة أو المضللة أو السلبية بحق المنافسين",
"Applies to every request. Requests are logged with due dates in this register.": "ينطبق على كل طلب. تُسجل الطلبات مع تواريخ استحقاقها في هذا السجل.",
"Commence licensed activities within the period set after the initial licence": "مباشرة الأنشطة المرخص بها خلال المدة المحددة بعد الترخيص المبدئي",
"Implementing Regulations of the Cooperative Insurance Companies Control Law": "اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني",
"Do not end activity, fully or in any class, without prior written approval": "عدم إنهاء النشاط كليًا أو في أي فرع دون موافقة كتابية مسبقة",
"Explain the services and the relationship with each party on the platform": "شرح الخدمات والعلاقة مع كل طرف على المنصة",
"Final judgments in insurance disputes and whether each has been executed.": "الأحكام النهائية في منازعات التأمين ومدى تنفيذ كل منها.",
"Licence number not legible in the PDF text; expiry from the register CSV": "رقم الترخيص غير مقروء في نص ملف PDF؛ تاريخ الانتهاء من ملف CSV للسجل",
"Paid-up capital against the minimum the Authority sets for the licence.": "رأس المال المدفوع مقارنة بالحد الأدنى الذي تحدده الهيئة للترخيص.",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(4)(b))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 5(4)(ب) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 5(4)(e))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 5(4)(هـ) من قواعد التقنية المالية التأمينية)",
"Obtain approval before any material change to licence application data": "الحصول على الموافقة قبل أي تغيير جوهري في بيانات طلب الترخيص",
"Obtain the Insurtech licence before practising any Insurtech Activity": "الحصول على ترخيص التقنية المالية التأمينية قبل مزاولة أي من أعمال التقنية المالية التأمينية",
"Maintain incident response plans and report medium and high incidents": "الاحتفاظ بخطط للاستجابة للحوادث والإبلاغ عن الحوادث المتوسطة والعالية",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(10))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 9(10) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(2))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 10(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 10(6))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 10(6) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 11(1))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 11(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(2))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 12(2) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(5))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 12(5) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 12(7))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 12(7) من قواعد التقنية المالية التأمينية)",
"Shares a merged row with Altheqa; ID, licence and expiry not legible": "يشترك في صف مدمج مع Altheqa؛ الرقم والترخيص وتاريخ الانتهاء غير مقروءة",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(1))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 6(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 6(4))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 6(4) من قواعد التقنية المالية التأمينية)",
"Verify client identity and submitted data through a reliable source": "التحقق من هوية العميل والبيانات المقدمة من خلال مصدر موثوق",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 8(1))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 8(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(1))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 9(1) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(4))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 9(4) من قواعد التقنية المالية التأمينية)",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 9(7))": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 9(7) من قواعد التقنية المالية التأمينية)",
"Applies to the platform. In-app chat, phone and email are all live.": "ينطبق على المنصة. المحادثة داخل التطبيق والهاتف والبريد الإلكتروني كلها مفعّلة.",
"Row lists two expiry dates (10/02/2027, 06/12/2027) in the PDF text": "يتضمن الصف تاريخَي انتهاء (10/02/2027، 06/12/2027) في نص ملف PDF",
"Extracted from Insurtech Rules baseline (Insurtech Rules Art. 1)": "مستخرج من خط الأساس لقواعد التقنية المالية التأمينية (المادة 1 من قواعد التقنية المالية التأمينية)",
"Create an electronic client record with verified email and phone": "إنشاء سجل إلكتروني للعميل ببريد إلكتروني وهاتف موثقين",
"Inform clients of any additional charges for related services": "إبلاغ العملاء بأي رسوم إضافية مقابل الخدمات ذات الصلة",
"Cash runway in months against an internal floor of 12 months.": "المدة التي تغطيها السيولة النقدية بالأشهر مقارنة بحد أدنى داخلي قدره 12 شهرًا.",
"Extracted from the Implementing Regulations (Art. 76(1)(i))": "مستخرج من اللائحة التنفيذية (المادة 76(1)(ط))",
"Company name and licence number not legible in the PDF text": "اسم الشركة ورقم الترخيص غير مقروءين في نص ملف PDF",
"Use two-factor authentication with SMS one-time passwords": "استخدام التحقق الثنائي بكلمات مرور لمرة واحدة عبر الرسائل النصية",
"Provide requested information within the period specified": "تقديم المعلومات المطلوبة خلال المدة المحددة",
"Map Electronic Transactions Law and Anti-Cyber Crime Law": "ربط نظام التعاملات الإلكترونية ونظام مكافحة الجرائم المعلوماتية",
"Keep continuous backups and prove data can be recovered": "الاحتفاظ بنسخ احتياطية مستمرة وإثبات إمكانية استعادة البيانات",
"Unified Insurer–Provider Contract (public consultation)": "العقد الموحد بين شركة التأمين ومقدم الخدمة (طلب مرئيات عام)",
"Report any cyber incident to the regulator immediately": "الإبلاغ الفوري عن أي حادثة سيبرانية إلى الجهة الرقابية",
"Premium refund, cancelled motor policy (client C-1042)": "استرداد قسط، وثيقة تأمين مركبات ملغاة (العميل C-1042)",
"Map each person to insurance or technology experience": "ربط كل شخص بخبرته في التأمين أو التقنية",
"Extracted from the Implementing Regulations (Art. 79)": "مستخرج من اللائحة التنفيذية (المادة 79)",
"Assessor and loss adjuster, third party administrator": "أخصائي معاينة وتقدير خسائر، وإدارة مطالبات التأمين",
"General, Health, Protection and savings, Reinsurance": "العام، والصحي، والحماية والادخار، وإعادة التأمين",
"Give clients timely, accurate and clear information": "تزويد العملاء بمعلومات دقيقة وواضحة في الوقت المناسب",
"Track every payment due to a client with a due date": "متابعة كل مبلغ مستحق للعميل مع تاريخ استحقاقه",
"Follow internal policies, procedures and controls": "الالتزام بالسياسات والإجراءات والضوابط الداخلية",
"Premium refund, duplicate payment (client C-1107)": "استرداد قسط، دفعة مكررة (العميل C-1107)",
"Submit a monthly summary of Insurtech operations": "تقديم ملخص شهري لعمليات التقنية المالية التأمينية",
"Licence number 126 also printed against Securine": "رقم الترخيص 126 مطبوع أيضًا مقابل Securine",
"Report template covering all four minimum items": "نموذج تقرير يغطي البنود الأربعة الدنيا كلها",
"Shares a merged row with Daman in the PDF text": "يشترك في صف مدمج مع Daman في نص ملف PDF",
"Management CVs and Qualifications (4 of 5).pdf": "Management CVs and Qualifications (4 of 5).pdf",
"Publish licensing information on the platform": "نشر معلومات الترخيص على المنصة",
"Maintain professional skills and train staff": "الحفاظ على المهارات المهنية وتدريب الموظفين",
"Add exit approval step to product governance": "إضافة خطوة موافقة الخروج إلى حوكمة المنتجات",
"Confirm retention period with the regulator": "تأكيد مدة الاحتفاظ مع الجهة الرقابية",
"Commence the licensed Insurtech Activities ": "مباشرة أعمال التقنية المالية التأمينية المرخص بها ",
"Termination: newspaper notice of cessation": "الإنهاء: إعلان في صحيفة عن التوقف عن النشاط",
"Confirm licensing stages and requirements": "تأكيد مراحل الترخيص ومتطلباته",
"List every instrument named in Article 1": "حصر كل صك نظامي مذكور في المادة 1",
"Log a reason for every automated decline": "تسجيل سبب لكل رفض آلي",
"Collect management CVs and certificates": "جمع السير الذاتية والشهادات للإدارة",
"General, Health, Protection and savings": "العام، والصحي، والحماية والادخار",
"Adopt approved incident classification": "اعتماد تصنيف الحوادث المعتمد",
"Cancellation terms in client agreement": "شروط الإلغاء في اتفاقية العميل",
"Cyber Incident Reporting Procedure.pdf": "Cyber Incident Reporting Procedure.pdf",
"Shares a merged row with Almustaqila": "يشترك في صف مدمج مع Almustaqila",
"Define monthly risk report template": "تحديد نموذج تقرير المخاطر الشهري",
"Submit campaign for prior approval": "تقديم الحملة للموافقة المسبقة",
"Insurers: reinsurance arrangements": "شركات التأمين: ترتيبات إعادة التأمين",
"promote professional competences ": "تعزيز الكفاءات المهنية ",
"Organisational Chart Nov 2026.pdf": "Organisational Chart Nov 2026.pdf",
"Region fixed in hosting contract": "المنطقة محددة في عقد الاستضافة",
"Licence number printed as a date": "رقم الترخيص مطبوع كتاريخ",
"Stand up a single risk register": "إنشاء سجل مخاطر موحد",
"Show commission on quote screen": "عرض العمولة في شاشة التسعير",
"General, Protection and savings": "العام، والحماية والادخار",
"File first monthly risk report": "تقديم أول تقرير مخاطر شهري",
"Insurers: investment of assets": "شركات التأمين: استثمار الأصول",
"Link commercial registration": "ربط السجل التجاري",
"Adopt confidentiality policy": "اعتماد سياسة السرية",
"Business Continuity Plan.pdf": "Business Continuity Plan.pdf",
"Insurers: appointed actuary": "شركات التأمين: الخبير الاكتواري المعيّن",
"Automate renewal reminders": "أتمتة تذكيرات التجديد",
"Compliance Manual 2026.pdf": "Compliance Manual 2026.pdf",
"Document escalation route": "توثيق مسار التصعيد",
"Resourcing Plan 2027.xlsx": "Resourcing Plan 2027.xlsx",
"Set control review cycle": "تحديد دورة مراجعة الضوابط",
"Change-control procedure": "إجراء ضبط التغيير",
"Incorporate the company": "تأسيس الشركة",
"First reviewed campaign": "أول حملة تمت مراجعتها",
"Owner assigned: Faisal": "تعيين المسؤول: فيصل",
"Publish licence number": "نشر رقم الترخيص",
"Define reminder timing": "تحديد توقيت التذكير",
"Proposed owner: Faisal": "المسؤول المقترح: فيصل",
"Include chat channels": "تضمين قنوات المحادثة",
"SMS OTP as one factor": "رمز التحقق عبر رسالة نصية كأحد العاملين",
"Owner assigned: Sara": "تعيين المسؤول: سارة",
"Publish terms of use": "نشر شروط الاستخدام",
"Proposed owner: Sara": "المسؤول المقترح: سارة",
"Approved obligation": "اعتماد الالتزام",
"Prepare launch plan": "إعداد خطة الإطلاق",
"In-app cancellation": "الإلغاء داخل التطبيق",
"Email verification": "التحقق من البريد الإلكتروني",
"Show amendment fee": "عرض رسوم التعديل",
"Publish to clients": "النشر للعملاء",
"Set annual review": "تحديد المراجعة السنوية",
"Electronic refund": "الاسترداد الإلكتروني",
"Scope of training": "نطاق التدريب",
"Conflicts policy": "سياسة تعارض المصالح",
"Phone and email": "الهاتف والبريد الإلكتروني",
"Resourcing plan": "خطة الموارد",
"Board approval": "اعتماد مجلس الإدارة",
"Tabletop test": "اختبار المحاكاة المكتبية",
"Enforce 2FA": "تطبيق التحقق الثنائي",
"Reinsurance": "إعادة التأمين",
"Monthly": "شهري",
"Finance": "المالية"
};
  for (const k in ADD) if (!(k in T)) T[k] = ADD[k];
  Object.assign(T, {
    'Signed out': 'تسجيل الخروج',
    'Approved extraction, added to register': 'اعتماد المستخلص وإضافته إلى السجل',
    'Approved amendment': 'اعتماد التعديل',
    'Payment recorded. Ground (i) re-evaluated.': 'سُجّلت الدفعة. أُعيد تقييم البند (ط).',
    'Reviewer assigned. Ground (c) re-evaluated.': 'عُيّن المراجع. أُعيد تقييم البند (ج).',
    'Entered by the compliance officer once the Authority confirms the minimum for the licence. Hawkmatech does not assume a figure.': 'يُدخله مسؤول الالتزام بعد أن تؤكد الهيئة الحد الأدنى للترخيص. لا تفترض حوكمتك أي رقم.',
    'Obligation approved. Status set to In progress; owner notified.': 'اعتُمد الالتزام. الحالة: قيد التنفيذ؛ وأُبلغ المسؤول.',
    'Extraction rejected and removed from register. Recorded in audit trail.': 'رُفض المستخلص وحُذف من السجل. سُجّل ذلك في سجل التدقيق.',
    'Status set to Compliant': 'حُدّدت الحالة: مستوفى',
    'Marked compliant.': 'حُدّدت الحالة: مستوفى.',
    'Partly reviewed': 'مراجعة جزئية', 'Select at least one obligation to approve, or use Approve all.': 'اختر التزامًا واحدًا على الأقل لاعتماده، أو استخدم اعتماد الكل.',
    'Already reviewed. Obligations are in the register.': 'تمت مراجعته مسبقًا. الالتزامات موجودة في السجل.',
    'Archived document. Obligations already in register.': 'وثيقة مؤرشفة. الالتزامات موجودة في السجل.',
    'Re-mapping obligations for updated activities. Changes will be proposed for sign-off.': 'جارٍ إعادة ربط الالتزامات بالأنشطة المحدّثة. ستُقترح التغييرات للاعتماد.',
    'Inspection pack downloaded. Export recorded in audit trail.': 'نُزّلت حزمة التفتيش. سُجّل التصدير في سجل التدقيق.',
    'Exported audit log (CSV, signed)': 'تصدير سجل التدقيق (CSV موقّع)',
    'Audit log exported as signed CSV.': 'صُدّر سجل التدقيق بصيغة CSV موقّعة.',
    'The six-month clock runs from the licence issue date. Sandbox activity is tracked now so the record starts clean.': 'تُحتسب مهلة الأشهر الستة من تاريخ إصدار الترخيص. يُتابَع نشاط البيئة التنظيمية التجريبية الآن ليبدأ السجل سليمًا.',
    'Enter the minimum the Authority sets for the Insurtech Company licence. Hawkmatech does not assume a figure.': 'أدخل الحد الأدنى الذي تحدده الهيئة لترخيص شركة التقنية المالية التأمينية. لا تفترض حوكمتك أي رقم.',
    "Viability is the Authority's judgment; this tracks the trend only.": 'تقدير الجدوى من اختصاص الهيئة؛ وهذا المؤشر يتابع الاتجاه فقط.',
    'Export the inspection pack from the obligation register once to rehearse.': 'صدّر حزمة التفتيش من سجل الالتزامات مرة واحدة للتجربة.',
    'No expiry in the source row': 'لا يوجد تاريخ انتهاء في صف المصدر',
    'Year-first format; the rest of the column is DD/MM/YYYY': 'صيغة تبدأ بالسنة؛ وبقية العمود بصيغة يوم/شهر/سنة',
    'Expiry cell not legible in the PDF text': 'خانة الانتهاء غير مقروءة في نص ملف PDF',
    'Hijri date, marked هـ in the register': 'تاريخ هجري، معلَّم بـ (هـ) في السجل',
    'no date': 'لا يوجد تاريخ',
    'SAR 10,000,000 (mock)': '10,000,000 ريال (بيانات تجريبية)', 'SAR 400,000,000 (mock)': '400,000,000 ريال (بيانات تجريبية)',
    'Six months without business activity is a ground for withdrawal. Policy sales are read from the core system feed (mock).': 'عدم ممارسة النشاط ستة أشهر سبب لسحب الترخيص. تُقرأ مبيعات الوثائق من النظام الأساسي (بيانات تجريبية).',
    'Enter the prescribed minimum for this licence. Hawkmatech does not assume a figure.': 'أدخل الحد الأدنى المقرر لهذا الترخيص. لا تفترض حوكمتك أي رقم.',
    'not in register yet': 'ليس في السجل بعد',
    'Event-driven': 'عند وقوع الحدث', 'Continuous': 'مستمر', 'On initial licence': 'عند الترخيص الأولي', 'On licence grant': 'عند منح الترخيص',
    'Before any change': 'قبل أي تغيير', 'Before each campaign': 'قبل كل حملة', 'On request': 'عند الطلب',
    'Reading document (Arabic and English)': 'قراءة الوثيقة (بالعربية والإنجليزية)', 'Identifying obligations': 'تحديد الالتزامات',
    "Mapping to Nuqta Insurtech's licence type and activities": 'الربط بنوع ترخيص نقطة للتقنية التأمينية وأنشطتها',
    'Checking against existing register': 'المقارنة مع السجل القائم', 'Done': 'اكتمل'
  });
  try { D.reconcile(D.today).classes.forEach(c => { if (c.titleAr && !T[c.title]) T[c.title] = c.titleAr; }); } catch (e) {}
  const LET = { a: 'أ', b: 'ب', c: 'ج', d: 'د', e: 'هـ', f: 'و', g: 'ز', h: 'ح', i: 'ط', j: 'ي', k: 'ك', l: 'ل' };
  const art = (x) => x.replace(/\(([a-l])\)/g, (_, c) => '(' + LET[c] + ')').replace(/ and /g, ' و');
  const MAR = { Jan: 'يناير', Feb: 'فبراير', Mar: 'مارس', Apr: 'أبريل', May: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Oct: 'أكتوبر', Nov: 'نوفمبر', Dec: 'ديسمبر' };
  const months = (x) => x.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b(?= \d{4}|$|[ )·،؛.])/g, m => MAR[m]).replace(/ → /g, ' ← ');
  const DATEISH = /^(\d{1,2} )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)( \d{4})?( \d\d:\d\d)?$/;
  const money = (s) => T[s] || s.replace(/^SAR ([\d,]+)$/, '$1 ريال');
  const n = (x) => x;
  let t;
  const R = [
    [/^Art\. (\d.*)$/, m => 'المادة ' + art(m[1])],
    [/^(\d+) insurance and reinsurance, (\d+) services providers$/, m => 'تأمين وإعادة تأمين: ' + m[1] + '، مقدمو خدمات: ' + m[2]],
    [/^(\d+)% of the register$/, m => m[1] + '% من السجل'],
    [/^([A-Z][A-Za-z ]+) \((\d+)\)$/, m => (T[m[1]] || m[1]) + ' (' + m[2] + ')'],
    [/^(\d+) insurers · (\d+) reinsurers$/, m => 'شركات تأمين: ' + m[1] + ' · شركات إعادة تأمين: ' + m[2]],
    [/^(\d+) brokers · (\d+) agencies · (\d+) other$/, m => 'وسطاء: ' + m[1] + ' · وكالات: ' + m[2] + ' · أخرى: ' + m[3]],
    [/^(\d+) expired · (\d+) unreadable or implausible$/, m => 'منتهية: ' + m[1] + ' · غير مقروءة أو غير معقولة: ' + m[2]],
    [/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/, m => m[1] + ' ' + MAR[m[2].slice(0, 3)] + ' ' + m[3]],
    [/^Source: (.+)$/, m => 'المصدر: ' + m[1]],
    [/^Insurtech Rules,? Art\. (.+)$/, m => 'قواعد التقنية المالية التأمينية، المادة ' + art(m[1])],
    [/^Implementing Regulations,? Art\. (.+)$/, m => 'اللائحة التنفيذية، المادة ' + art(m[1])],
    [/^(\d+) linked$/, m => 'مرتبط: ' + m[1]],
    [/^(\d+) obligations?$/, m => 'التزامات: ' + m[1]],
    [/^Record payment (\S+)$/, m => 'تسجيل الدفعة ' + m[1]],
    [/^Signed in as (.+?)(?: \((.+)\))?$/, m => 'تسجيل الدخول بصفة ' + t(m[1]) + (m[2] ? ' (' + t(m[2]) + ')' : '')],
    [/^Owner confirmed: (.+)$/, m => 'تأكيد المسؤول: ' + m[1]],
    [/^Strengthened by the Implementing Regulations: (.+)$/, m => 'تعزيز بموجب اللائحة التنفيذية: ' + t(m[1])],
    [/^Obligation strengthened \((.+)\) by the Implementing Regulations$/, m => 'تعزيز الالتزام (' + t(m[1]) + ') بموجب اللائحة التنفيذية'],
    [/^Approved (\d+) new obligations and (\d+) changes from the Implementing Regulations$/, m => 'اعتماد ' + m[1] + ' التزامات جديدة و' + m[2] + ' تعديلات من اللائحة التنفيذية'],
    [/^Added to register from extraction: (.+)$/, m => 'إضافة إلى السجل من الاستخلاص: ' + t(m[1])],
    [/^(\d+) obligations added to register, (\d+) updated\. Owners notified\.$/, m => 'أُضيف ' + m[1] + ' التزامات إلى السجل وحُدّث ' + m[2] + '. أُبلغ المسؤولون.'],
    [/^Payment to client recorded: (.+) · (.+)$/, m => 'تسجيل دفعة لعميل: ' + t(m[1]) + ' · ' + money(m[2])],
    [/^Second reviewer assigned: (.+)$/, m => 'تعيين مراجع ثانٍ: ' + t(m[1])],
    [/^Evidence linked: (.+)$/, m => 'ربط دليل: ' + m[1]],
    [/^Owner changed to (.+)$/, m => 'تغيير المسؤول إلى ' + m[1]],
    [/^Owner changed: (.+) → (.+)$/, m => 'تغيير المسؤول: ' + m[1] + ' ← ' + m[2]],
    [/^Owner assigned: (.+)\. Notified\.$/, m => 'تعيين المسؤول: ' + m[1] + '. تم الإبلاغ.'],
    [/^Deadline changed: (.+) → (.+)$/, m => 'تغيير الموعد النهائي: ' + m[1] + ' ← ' + m[2]],
    [/^Review frequency set to (.+)$/, m => 'ضبط دورية المراجعة: ' + t(m[1])],
    [/^Approved obligation(?:: (.+))?$/, m => 'اعتماد الالتزام' + (m[1] ? ': ' + m[1] : '')],
    [/^Approved extraction(?:: (.+))?$/, m => 'اعتماد المستخلص' + (m[1] ? ': ' + m[1] : '')],
    [/^Rejected extraction(?:: (.+))?$/, m => 'رفض المستخلص' + (m[1] ? ': ' + m[1] : '')],
    [/^Status changed: (.+) → (.+)$/, m => 'تغيير الحالة: ' + t(m[1]) + ' ← ' + t(m[2])],
    [/^Counterparty licence check: (.+) · (.+) · IA register (.+)$/, m => 'التحقق من ترخيص الطرف المقابل: ' + m[1] + ' · ' + t(m[2]) + ' · سجل هيئة التأمين ' + t(m[3])],
    [/^(.+?): (.+)\. Check recorded in the audit trail\.$/, m => m[1] + ': ' + t(m[2]) + '. سُجّل التحقق في سجل التدقيق.'],
    [/^Printed expiry (.+?) \((.+?)\)(, printed in Hijri)?$/, m => 'تاريخ الانتهاء المطبوع ' + m[1] + ' (' + m[2] + ')' + (m[3] ? '، مطبوع بالتقويم الهجري' : '')],
    [/^= (.+) Gregorian$/, m => '= ' + m[1] + ' ميلادي'],
    [/^Licence serial 126 also printed against (.+?) \((.+)\)$/, m => 'الرقم التسلسلي 126 مطبوع أيضًا لشركة ' + m[1] + ' (' + m[2] + ')'],
    [/^Exported reconciled register \(CSV\) · (\d+) rows with computed status and anomaly list$/, m => 'تصدير السجل بعد المطابقة (CSV) · ' + m[1] + ' صف مع الحالة المحسوبة وقائمة العيوب'],
    [/^Reconciled register exported: (\d+) rows, with a computed status column\.$/, m => 'صُدّر السجل بعد المطابقة: ' + m[1] + ' صفًا مع عمود للحالة المحسوبة.'],
    [/^Register anomaly logged for correction: (.+?)(?: \((\d+) rows\))?$/, m => 'تسجيل عيب في السجل للتصحيح: ' + t(m[1]) + (m[2] ? ' (' + m[2] + ' صفًا)' : '')],
    [/^Logged for correction: (.+)\.$/, m => 'سُجّل للتصحيح: ' + t(m[1]) + '.'],
    [/^Exported audit log \(CSV, (\d+) entries\)$/, m => 'تصدير سجل التدقيق (CSV، ' + m[1] + ' قيدًا)'],
    [/^Exported inspection pack \(HTML file\) · (\d+) obligations$/, m => 'تصدير حزمة التفتيش (ملف HTML) · ' + m[1] + ' التزامًا'],
    [/^Exported inspection pack \(Insurance Authority\) · (\d+) obligations$/, m => 'تصدير حزمة التفتيش (هيئة التأمين) · ' + m[1] + ' التزامًا'],
    [/^Opening the source text at (.*) on ia\.gov\.sa \(external link in production\)\.$/, m => 'فتح النص المصدر عند ' + m[1] + ' على ia.gov.sa (رابط خارجي في بيئة الإنتاج).'],
    // Article 76 signals and details
    [/^(\d+) days? since the last policy sold \((.+)\)$/, m => 'الأيام منذ بيع آخر وثيقة: ' + m[1] + ' (' + m[2] + ')'],
    [/^(\d+) open gaps in the register, (\d+) high risk$/, m => 'فجوات مفتوحة في السجل: ' + m[1] + '، منها ' + m[2] + ' عالية المخاطر'],
    [/^(OB-[\w-]+) · (.+)$/, m => m[1] + ' · ' + t(m[2])],
    [/^(\d+) of (\d+) submissions have a second reviewer$/, m => 'تقديمات لها مراجع ثانٍ: ' + m[1] + ' من ' + m[2]],
    [/^(.+) · due (.+) · no reviewer yet$/, m => t(m[1]) + ' · الاستحقاق ' + m[2] + ' · لا يوجد مراجع بعد'],
    [/^(\d+) open Client Rights and Market Conduct gaps$/, m => 'فجوات مفتوحة في حقوق العملاء وسلوك السوق: ' + m[1]],
    [/^(\d+) months of cash runway \(internal floor (\d+)\)$/, m => 'أشهر السيولة النقدية المتاحة: ' + m[1] + ' (الحد الداخلي ' + m[2] + ')'],
    [/^(\d+) open conduct investigations$/, m => 'تحقيقات سلوك مفتوحة: ' + m[1]],
    [/^Paid-up capital (.+); prescribed minimum not yet entered$/, m => 'رأس المال المدفوع ' + money(m[1]) + '؛ لم يُدخَل الحد الأدنى المقرر بعد'],
    [/^(\d+) policies in (.+) \(([+-]?\d+)% on the month\)$/, m => 'الوثائق المبيعة في ' + m[2] + ': ' + m[1] + ' (' + m[3] + '% عن الشهر السابق)'],
    [/^(\d+) payments? overdue to a clients?$/, m => 'دفعات متأخرة لعملاء: ' + m[1]],
    [/^(\d+) payments? due, none overdue$/, m => 'دفعات مستحقة: ' + m[1] + '، ولا متأخرات'],
    [/^(.+) · (SAR [\d,]+) · due (.+?)(?: · (\d+) days late)?$/, m => t(m[1]) + ' · ' + money(m[2]) + ' · الاستحقاق ' + m[3] + (m[4] ? ' · أيام التأخير: ' + m[4] : '')],
    [/^Liaison: (.+); inspection pack (?:last exported (.+)|never exported)$/, m => 'مسؤول التواصل: ' + m[1] + '؛ حزمة التفتيش ' + (m[2] ? 'آخر تصدير ' + m[2] : 'لم تُصدَّر بعد')],
    [/^(\d+) final judgments on record$/, m => 'أحكام نهائية مسجلة: ' + m[1]],
    // register reading notes and counterparty notes
    [/^Printed as "(.+)", not a valid date$/, m => 'مطبوع بصيغة "' + m[1] + '"، وليس تاريخًا صالحًا'],
    [/^Implausible expiry year (\d+)$/, m => 'سنة انتهاء غير معقولة ' + m[1]],
    [/^Licence expires in (-?\d+) days \((.+)\)\. Ask for the renewed licence before the treaty incepts\.$/, m => 'الأيام المتبقية على انتهاء الترخيص: ' + m[1] + ' (' + m[2] + '). اطلب الترخيص المجدد قبل بدء الاتفاقية.'],
    [/^Licence expired (.+) \((.+)\) per the register\.$/, m => 'انتهى الترخيص في ' + m[1] + ' (' + m[2] + ') وفق السجل.'],
    [/^Expiry cannot be read from the register \((.+)\)\. Confirm the licence with the Authority\.$/, m => 'لا يمكن قراءة تاريخ الانتهاء من السجل (' + t(m[1]) + '). تحقق من الترخيص لدى الهيئة.'],
    [/^Register row flagged: (.+?)\.?$/, m => 'ملاحظة على صف السجل: ' + t(m[1])]
  ];
  const cache = new Map();
  t = function (s) {
    if (typeof s !== 'string' || !s) return s;
    if (T[s]) return months(T[s]);
    if (cache.has(s)) return cache.get(s);
    let out = s;
    if (/[A-Za-z]/.test(s)) {
      if (T[s + '.']) out = T[s + '.'];
      else {
        let hit = false;
        for (const [re, f] of R) { const m = s.match(re); if (m) { out = f(m); hit = true; break; } }
        if (!hit && /\. [A-Z]/.test(s)) { const parts = s.split(/(?<=\.) (?=[A-Z])/); const tp = parts.map(p => t(p)); if (tp.some((x, i) => x !== parts[i])) out = tp.join(' '); }
      }
    }
    if (out !== s || DATEISH.test(s) || /[\u0600-\u06FF]/.test(s)) out = months(out);
    if (cache.size > 5000) cache.clear();
    cache.set(s, out); return out;
  };
  D.trText = t;
})();

// ---- Licensed-insurer mode, fraud indicator checks, PDPL, pricing (added 4 Dec 2026). All company data is MOCK.
(function () {
  const D = window.HAWKMA_DATA;
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const p = (s) => { const [d, m, y] = s.split(' '); return Date.UTC(+y, MON.indexOf(m), +d); };
  const f = (t) => { const x = new Date(t); return String(x.getUTCDate()).padStart(2, '0') + ' ' + MON[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); };
  const T0 = p(D.today); const add = (n) => f(T0 + n * 86400000);

  // Sources. onIA: true only where the document was found on ia.gov.sa.
  D.sources = {
    rules: { title: 'Insurtech Rules', titleAr: 'قواعد التقنية المالية التأمينية', onIA: true, url: 'https://www.ia.gov.sa/Regulations/' + encodeURI('قواعد التقنية المالية التأمينية') + '.pdf' },
    impl: { title: 'Implementing Regulations of the Cooperative Insurance Companies Control Law', titleAr: 'اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني', onIA: true, url: 'https://www.ia.gov.sa/Regulations/' + encodeURI('اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني') + '.pdf' },
    law: { title: 'Cooperative Insurance Companies Control Law', titleAr: 'نظام مراقبة شركات التأمين التعاوني', onIA: true, url: 'https://www.ia.gov.sa/Regulations/' + encodeURI('نظام مراقبة شركات التأمين التعاوني') + '.pdf' },
    register: { title: 'Licensed Companies register (19 November 2026)', titleAr: 'سجل الشركات المرخصة', onIA: true, url: 'https://www.ia.gov.sa/Licenses/Licensed%20Companies%2019November.pdf' },
    pdpl: { title: 'Personal Data Protection Law', titleAr: 'نظام حماية البيانات الشخصية', onIA: false, origin: 'SDAIA (sdaia.gov.sa)', originAr: 'سدايا (sdaia.gov.sa)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf' },
    antifraud: { title: 'Anti Fraud Regulation (SAMA, 18 December 2008)', titleAr: 'لائحة مكافحة الاحتيال في شركات التأمين وشركات المهن الحرة (2008)', onIA: true, url: 'https://www.ia.gov.sa/Regulations/' + encodeURI('لائحة مكافحة الاحتيال في شركات التأمين وشركات المهن الحرة في المملكة العربية السعودية') + '.pdf' },
    amlLaw: { title: 'Anti-Money Laundering Law (Royal Decree M/20, 05/02/1439H)', titleAr: 'نظام مكافحة غسل الأموال (المرسوم الملكي م/20 بتاريخ 1439/02/05هـ)', onIA: false, origin: 'SAMA Rulebook (rulebook.sama.gov.sa)', originAr: 'دليل أنظمة البنك المركزي (rulebook.sama.gov.sa)', url: 'https://rulebook.sama.gov.sa/en/anti-money-laundering-law' },
    ctfLaw: { title: 'Law on Combating Terrorism Crimes and its Financing (Royal Decree M/21, 12/02/1439H)', titleAr: 'نظام مكافحة جرائم الإرهاب وتمويله (المرسوم الملكي م/21 بتاريخ 1439/02/12هـ)', onIA: false, origin: 'SAMA Rulebook (rulebook.sama.gov.sa)', originAr: 'دليل أنظمة البنك المركزي (rulebook.sama.gov.sa)', url: 'https://rulebook.sama.gov.sa/en/law-combating-financing-terrorism' },
    amlGuide: { title: 'SAMA AML/CTF Guide (circular 18318/486, 17 Nov 2019)', titleAr: 'دليل مكافحة غسل الأموال وتمويل الإرهاب الصادر عن البنك المركزي (التعميم 18318/486)', onIA: false, origin: 'SAMA Rulebook (rulebook.sama.gov.sa)', originAr: 'دليل أنظمة البنك المركزي (rulebook.sama.gov.sa)', url: 'https://rulebook.sama.gov.sa/en/guidance-anti-money-laundering-and-combating-terrorist-financing' },
    istitlaa: { title: 'Istitlaa public consultation platform', titleAr: 'منصة استطلاع', onIA: false, origin: 'Istitlaa (istitlaa.scbc.gov.sa)', originAr: 'منصة استطلاع (istitlaa.scbc.gov.sa)', url: 'https://istitlaa.scbc.gov.sa/' },
  };

  D.licensed = {
    org: 'Rawabi Health Cooperative Insurance (fictional)', orgAr: 'روابي للتأمين الصحي التعاوني (افتراضية)', mark: 'R',
    orgNote: 'Fictional licensed health insurer · all company figures are mock',
    user: 'Rand Al-Kharashi', userRole: 'Chief Compliance Officer', initials: 'RA', home: 'supervision',
    nav: [['onboard', 'Company Setup'], ['supervision', 'Supervision Overview'], ['returns', 'Returns Calendar'], ['art76', 'Article 76 Watch'], ['consult', 'Consultations'], ['library', 'Regulations Library'], ['pdpl', 'Data Protection (PDPL)'], ['aml', 'AML/CTF'], ['fraud', 'Fraud Indicator Checks'], ['repo', 'Customer Repository'], ['vault', 'Evidence Vault'], ['audit', 'Audit Trail'], ['pricing', 'Pricing'], ['settings', 'Settings']],
  };
  // ===== AML/CTF (added 4 Dec 2026) =====
  // Rule text: official English from SAMA's rulebook (rulebook.sama.gov.sa). The AML Law and the CTF Law bind every financial
  // institution; SAMA's AML/CTF Guide (circular 18318/486, 17 Nov 2019) replaced SAMA's 2012 insurance-specific AML rules and is the
  // Guide named in Insurtech Rules Art. 1. The Insurance Authority now supervises insurers for AML and fines under AML Law Art. 25
  // and CTF Law Art. 83. Owners, status, evidence and monitor figures are MOCK.
  const AM = (id, art, src, area, title, excerpt, owner, status, evidence) => ({ id, art, src, area, title, excerpt, owner, status, evidence });
  D.aml = [
    AM('AM-01', 'Art. 5', 'amlLaw', 'risk', 'Identify, assess and document ML risks', 'Financial Institutions (FIs), Designated Non-Financial Businesses and Professions (DNFBPs)shall identify, assess, and document their money laundering risks and keep it up to date, taking into account a wide range of risk factors, including those relating to its customers, countries or geographic areas, products, services, transactions and delivery channels, and provide risk assessment reports to the supervisory authorities upon request. The risk assessment under this Article shall include an assessment, prior to their use, of the risks associated with new products, business practices and technologies.', 'Rand', 'Gap', 1),
    AM('AM-02', 'Art. 7', 'amlLaw', 'cdd', 'Customer due diligence, enhanced where risk is higher', 'FIs and DNFBPs shall: 1- Apply due diligence measures to their customers and the Implementing Regulation shall set forth the instances in which such measures shall be taken and the types of measures to be taken. 2- Determine the extent of due diligence measures based on the risks relation to a customer or business relationship. Where a higher risk of money laundering was identified, they shall apply enhanced due diligence measures.', 'Noura', 'In progress', 2),
    AM('AM-03', 'Art. 8', 'amlLaw', 'cdd', 'Screen for politically exposed persons', 'FIs and DNFBPs shall use appropriate systems to determine whether a customer or beneficial owner is or has become assignee with a prominent public function in the Kingdom or a foreign country; or with a senior management position in an international organization and if so, apply additional measures as prescribed by the Implementing Regulation.', 'Noura', 'Compliant', 2),
    AM('AM-04', 'Art. 11(1)', 'amlLaw', 'cdd', 'Enhanced due diligence for high-risk countries', '1- FIs and DNFBPs shall apply enhanced due diligence measures proportionate to the risks involving business relationships and transactions with a person from a country that was identified as high risk by the FI or DNFBP or the Anti-Money Laundering Permanent Committee.', 'Noura', 'In progress', 1),
    AM('AM-05', 'Art. 13', 'amlLaw', 'monitoring', 'Ongoing monitoring of transactions', 'FIs and DNFBPs shall: 1- Monitor and scrutinize transactions, document and data on an ongoing basis to ensure that they are consistent with the reporting entity’s knowledge of the customer, the customer’s commercial activities and risk profile, and where necessary the customer\'s source of funds. 2- Examine any complex and unusual large transaction, and any unusual pattern of transactions that has no clear economic or legal objective.', 'Omar', 'Gap', 0),
    AM('AM-06', 'Art. 14(1)', 'amlLaw', 'compliance', 'Internal AML policies, procedures and controls', 'FIs and DNFBPs shall: A- Have in place and effectively implement internal policies, procedures and controls against money laundering aimed at managing and mitigating any risks identified as clarified in Article 5. The policies, procedures and controls shall be proportionate to the nature and size of the FI and DNFBP’s business and shall be approved by senior management. FI and DNFBP shall review and enhance them as needed. B- Apply its internal policies, procedures and controls said in (A) of this Article, to all of its branches and majority-owned subsidiaries.', 'Rand', 'Compliant', 3),
    AM('AM-07', 'Art. 15', 'amlLaw', 'reporting', 'Report suspicious transactions to the General Directorate of Financial Intelligence', 'FIs, DNFBPs, and NPOs including the attorneys and any person providing legal or accounting type services, that suspects or has reasonable grounds to suspect that funds or parts thereof, regardless of their amounts, are proceeds of crime or are related to money laundering or that such funds will be used in acts of money laundering, including attempts to initiate such a transaction, shall Promptly and directly take the following measures: 1- Report such transaction to the General Directorate of Financial Intelligence; and provide a detailed report including all available data and information on such transaction and relevant parties. 2- Promptly and fully respond to requests from the Directorate for additional information.', 'Rand', 'Compliant', 1),
    AM('AM-08', 'Art. 16(1)', 'amlLaw', 'reporting', 'Do not tip off the customer', '1- FIs, DNFBPs, and NPOs as well as their Members of Board of Directors, directors, Members of its executive or supervisory management, and employees are prohibited from disclosing to a customer or any other person the fact that a report under this Law or related information will be, is being or has been submitted to the Directorate, or that a criminal investigation is being or has been carried out. ...', 'Rand', 'Compliant', 1),
    AM('AM-09', 'Art. 12', 'amlLaw', 'records', 'Keep records for at least ten years', '1- FIs and DNFBPs shall, for all domestic or international financial transactions as well as commercial and monetary transactions, keep all records and documents for a period of no less than ten years from the date of concluding the transaction or closure of account. 2- FIs and DNFBPs shall keep all records obtained through due diligence measures, account files and business correspondences and copies of personal identification documents, including the results of any analysis undertaken, for at least ten years after the business relationship has ended ...', 'Omar', 'In progress', 1),
  ];
  // What the supervisor may impose: AML Law Art. 25 (CTF Law Art. 83 has the same list; item 9 there reads "withdraw").
  D.amlMeasures = { excerpt: 'Without prejudice to any stricter sanctions and subject to the procedures provided for in other laws, if the supervisory authority find that FIs, DNFBPs, and NPOs or any of their directors, board members, executive or supervisory management members failed to comply with any provision of this Law, its Implementing Regulation or relevant decisions or circulars, or any violation referred from other competent authority, the supervisory authority may impose one or more of the following measures: 1. Issue a written warning; 2. Issue an order to comply with a specific instruction; 3. Issue an order to provide regular reports on the measures taken to address the identified violation; 4. Impose a monetary fine of up to 5.000.000 riyals per violation; ... 9. Suspend, restrict or revoke the license;' };
  // Areas the Insurance Authority names in its AML penalty notices.
  D.amlAreas = {
    risk: { en: 'Risk assessment', ar: 'تقييم المخاطر' }, cdd: { en: 'Due diligence and beneficial owner', ar: 'العناية الواجبة والمستفيد الحقيقي' },
    monitoring: { en: 'Monitoring and ongoing review', ar: 'المراقبة والمراجعة المستمرة' }, compliance: { en: 'Compliance arrangements and governance', ar: 'ترتيبات الالتزام والحوكمة' },
    tfs: { en: 'Targeted financial sanctions', ar: 'العقوبات المالية المستهدفة' }, reporting: { en: 'Suspicious transaction reporting', ar: 'الإبلاغ عن العمليات المشتبه بها' },
    records: { en: 'Record keeping', ar: 'حفظ السجلات' }, training: { en: 'Training', ar: 'التدريب' },
  };
  // REAL: AML/CTF penalty notices published by the Insurance Authority (ia.gov.sa news pages 80 and 101-127, read 4 Dec 2026).
  // Firms are not named in the notices. 'decided' is the decision date as printed.
  const PN = (n, published, decided, amount, firm, areas, ctf, extra) => ({ n, url: 'https://www.ia.gov.sa/en/media-center/news/' + n, published, decided, amount, firm, areas, ctf, extra: extra || null });
  D.amlPenalties = [
    PN(125, '20 Aug 2026', '20 Aug 2026', 650000, 'insurer', ['cdd', 'monitoring', 'records', 'training', 'tfs'], true),
    PN(124, '18 Aug 2026', '18 Aug 2026', 300000, 'support', ['cdd', 'risk'], true),
    PN(121, '16 Aug 2026', '03 Aug 2026', 910000, 'insurer', ['risk', 'cdd', 'monitoring', 'compliance'], true),
    PN(120, '16 Aug 2026', '10 Aug 2026', 480000, 'support', ['compliance', 'tfs', 'reporting'], true),
    PN(114, '04 Jun 2026', '26 May 2026', 807000, 'insurer', ['risk', 'cdd'], true),
    PN(113, '04 Jun 2026', '26 May 2026', 500000, 'insurer', ['cdd', 'compliance'], true),
    PN(112, '04 Jun 2026', '31 May 2026', 300000, 'insurer', ['risk', 'cdd'], true),
    PN(109, '20 May 2026', '13 May 2026', 250000, 'insurer', ['risk', 'monitoring'], false),
    PN(108, '20 May 2026', '10 May 2026', 875000, 'insurer', ['risk', 'cdd', 'monitoring', 'compliance'], false),
    PN(106, '07 Apr 2026', '25 Mar 2026', 500000, 'insurer', ['monitoring'], false),
    PN(105, '07 Apr 2026', '11 Mar 2026', 880000, 'insurer', ['risk', 'cdd', 'monitoring'], false, { en: 'Ordered to appoint an independent external consultant at its own expense', ar: 'أُلزمت بتعيين استشاري خارجي مستقل على نفقتها' }),
    PN(80, '30 Oct 2025', '28 Oct 2025', 1000000, 'insurer', [], false),
  ];
  // MOCK monitors for the licensed insurer, one per area the Authority fines most often. Thresholds are Hawkmatech's design.
  D.amlMonitors = [
    { area: 'risk', status: 'Breach', signal: 'Enterprise ML/TF risk assessment last approved 412 days ago. The telemedicine add-on launched on 1 Oct 2026 without a prior risk assessment.', signalAr: 'آخر اعتماد لتقييم مخاطر غسل الأموال وتمويل الإرهاب قبل 412 يومًا. أُطلقت إضافة الطب الاتصالي في 1 أكتوبر 2026 دون تقييم مسبق للمخاطر.', test: 'Assessment reviewed within 12 months and before any new product (Art. 5)', testAr: 'مراجعة التقييم خلال 12 شهرًا وقبل أي منتج جديد (المادة 5)', ob: 'AM-01' },
    { area: 'cdd', status: 'At risk', signal: '1,874 of 1,920 group-policy customer files complete. 6 corporate customers have no verified beneficial owner.', signalAr: 'اكتمل 1,874 من 1,920 ملف عميل في الوثائق الجماعية. 6 عملاء من الشركات دون مستفيد حقيقي موثّق.', test: 'Every file complete, every beneficial owner verified (Arts. 7 and 8)', testAr: 'اكتمال كل ملف وتوثيق كل مستفيد حقيقي (المادتان 7 و8)', ob: 'AM-02' },
    { area: 'monitoring', status: 'At risk', signal: '38 transaction-monitoring alerts open, 11 of them older than 30 days.', signalAr: '38 تنبيهًا مفتوحًا في مراقبة العمليات، منها 11 تجاوزت 30 يومًا.', test: 'No alert open longer than 30 days (Art. 13)', testAr: 'لا يبقى أي تنبيه مفتوحًا أكثر من 30 يومًا (المادة 13)', ob: 'AM-05' },
    { area: 'compliance', status: 'OK', signal: 'AML policy approved by the board on 14 Sep 2026. MLRO in post. Annual AML training completed by 96% of staff.', signalAr: 'اعتمد مجلس الإدارة سياسة مكافحة غسل الأموال في 14 سبتمبر 2026. مسؤول الإبلاغ في منصبه. أكمل 96% من الموظفين التدريب السنوي.', test: 'Policy approved by senior management within 12 months; training above 90% (Art. 14)', testAr: 'اعتماد السياسة من الإدارة العليا خلال 12 شهرًا؛ والتدريب فوق 90% (المادة 14)', ob: 'AM-06' },
  ];
  // MOCK screening lists for the customer upload. Country codes XA, XB, XC are ISO 3166 user-assigned codes, not real countries.
  D.amlWatch = ['Mock Listed Person One', 'Mock Listed Trading Co', 'Mock Listed Person Two'];
  D.amlHighRisk = ['XA', 'XB', 'XC'];
  Object.assign(D.tr, {
    'AML/CTF': 'مكافحة غسل الأموال وتمويل الإرهاب', 'Company Setup': 'بيانات الشركة', 'Regulations Library': 'مكتبة الأنظمة', 'Customer Repository': 'السجل الموحد للعملاء', 'AML/CTF Enforcement': 'إنفاذ مكافحة غسل الأموال',
    'Identify, assess and document ML risks': 'تحديد مخاطر غسل الأموال وتقييمها وتوثيقها', 'Customer due diligence, enhanced where risk is higher': 'العناية الواجبة تجاه العملاء، والمعززة عند ارتفاع المخاطر',
    'Screen for politically exposed persons': 'التحقق من الأشخاص السياسيين ممثلي المخاطر', 'Enhanced due diligence for high-risk countries': 'العناية الواجبة المعززة للدول عالية المخاطر',
    'Ongoing monitoring of transactions': 'المراقبة المستمرة للعمليات', 'Internal AML policies, procedures and controls': 'السياسات والإجراءات والضوابط الداخلية لمكافحة غسل الأموال',
    'Report suspicious transactions to the General Directorate of Financial Intelligence': 'الإبلاغ عن العمليات المشتبه بها للإدارة العامة للتحريات المالية', 'Do not tip off the customer': 'عدم تنبيه العميل',
    'Keep records for at least ten years': 'حفظ السجلات عشر سنوات على الأقل', 'Breach': 'مخالفة', 'At risk': 'معرّض للمخالفة', 'OK': 'سليم',
  });
  // ===== Company setup and data checklist (shown after an insurer signs in, before the register) =====
  // Each box is one thing to upload. 'type' is a D.uploadTypes id; 'link' is the obligation or return it is filed against.
  // For applicants the document named is Hawkmatech's suggestion of evidence for the rule; the rule says what must be met, not which document.
  const SL = (id, type, link, req, en, ar, why, whyAr) => ({ id, type, link, req, en, ar, why, whyAr });
  D.onboard = {
    lines: [['health', 'Health', 'صحي'], ['motor', 'Motor', 'مركبات'], ['property', 'Property and engineering', 'ممتلكات وهندسي'], ['protection', 'Protection and savings', 'حماية وادخار'], ['travel', 'Travel', 'سفر'], ['marine', 'Marine', 'بحري']],
    applying: [
      SL('S-A01', 'evidence', 'OB-003', true, 'Commercial registration', 'السجل التجاري', 'Shows the company operates as a legal person (Art. 5(2)).', 'يثبت أن الشركة تعمل بصفتها شخصًا اعتباريًا (المادة 5(2)).'),
      SL('S-A02', 'evidence', 'OB-004', true, 'Management CVs and experience', 'السير الذاتية للإدارة وخبراتها', 'Evidence of insurance and technology knowledge and experience (Art. 5(3)).', 'دليل المعرفة والخبرة في التأمين والتقنية (المادة 5(3)).'),
      SL('S-A03', 'evidence', 'OB-023', true, 'Business plan, board approved', 'خطة العمل المعتمدة من مجلس الإدارة', 'The business plan the board approves and reviews every year (Art. 9(1)).', 'خطة العمل التي يعتمدها المجلس ويراجعها سنويًا (المادة 9(1)).'),
      SL('S-A04', 'evidence', 'OB-015', true, 'Information security policy and test reports', 'سياسة أمن المعلومات وتقارير الاختبار', 'Information security requirements (Art. 6(6)).', 'متطلبات أمن المعلومات (المادة 6(6)).'),
      SL('S-A05', 'evidence', 'OB-014', true, 'Incident response plan', 'خطة الاستجابة للحوادث', 'Incident response plans and incident reporting (Art. 6(5)).', 'خطط الاستجابة للحوادث والإبلاغ عنها (المادة 6(5)).'),
      SL('S-A06', 'evidence', 'OB-021', true, 'Hosting contract showing in-Kingdom storage', 'عقد الاستضافة داخل المملكة', 'All client information hosted and stored in Saudi Arabia (Art. 8(2)).', 'استضافة جميع معلومات العملاء وتخزينها في المملكة (المادة 8(2)).'),
      SL('S-A07', 'evidence', 'OB-001', true, 'AML/CTF policy and risk assessment', 'سياسة مكافحة غسل الأموال وتقييم المخاطر', 'Article 1 names the AML Law; its Articles 5 and 14 require a documented risk assessment and approved policies.', 'تذكر المادة الأولى نظام مكافحة غسل الأموال؛ وتشترط مادتاه 5 و14 تقييمًا موثقًا للمخاطر وسياسات معتمدة.'),
      SL('S-A08', 'evidence', 'OB-042', true, 'Complaints procedure', 'إجراءات الشكاوى', 'A fair, transparent and accessible complaints process (Art. 11(1)).', 'آلية شكاوى عادلة وشفافة وميسّرة (المادة 11(1)).'),
      SL('S-A09', 'evidence', 'OB-049', false, 'Outsourcing agreements', 'اتفاقيات الإسناد', 'Approval before outsourcing, and providers bound to the Rules (Art. 12(6)).', 'الموافقة قبل الإسناد وإلزام المزودين بالقواعد (المادة 12(6)).'),
      SL('S-A10', 'regdoc', null, false, 'Letters or circulars received from the regulator', 'الخطابات أو التعاميم الواردة من الجهة الرقابية', 'Logged so nothing the regulator sent is missed.', 'تُسجَّل حتى لا يفوت أي شيء أرسلته الجهة الرقابية.'),
    ],
    licensed: [
      SL('S-L01', 'claims', null, true, 'Claims history', 'سجل المطالبات', 'Each claim runs through the ten Table III fraud indicators.', 'تُفحص كل مطالبة بالمؤشرات العشرة في الجدول الثالث.'),
      SL('S-L02', 'customers', null, true, 'Policyholder and payee list', 'قائمة حملة الوثائق والمستفيدين', 'Screened for AML/CTF: watchlist, high-risk countries, PEPs, beneficial owners.', 'تُفحص لمكافحة غسل الأموال: قائمة الرصد والدول عالية المخاطر والأشخاص السياسيون والمستفيد الحقيقي.'),
      SL('S-L03', 'financials', null, true, 'Financial and solvency figures', 'الأرقام المالية وأرقام الملاءة', 'Checked for columns, numbers and dates.', 'تُفحص الأعمدة والأرقام والتواريخ.'),
      SL('S-L04', 'pdpl', null, true, 'Records of processing activities', 'سجلات أنشطة المعالجة', 'PDPL Article 31 requires these records.', 'تشترط المادة 31 من نظام حماية البيانات الشخصية هذه السجلات.'),
      SL('S-L05', 'evidence', 'AM-01', true, 'ML/TF risk assessment', 'تقييم مخاطر غسل الأموال وتمويل الإرهاب', 'AML Law Article 5. The most-fined area after due diligence.', 'المادة 5 من نظام مكافحة غسل الأموال. ثاني أكثر المجالات تعرضًا للغرامات.'),
      SL('S-L06', 'evidence', 'AM-06', true, 'Board-approved AML/CTF policy', 'سياسة مكافحة غسل الأموال المعتمدة من المجلس', 'AML Law Article 14.', 'المادة 14 من نظام مكافحة غسل الأموال.'),
      SL('S-L07', 'return', 'RTN-2026-044', false, 'Working file for the next return', 'ملف العمل للتقرير القادم', 'Listed against the next return due on the calendar.', 'يُدرج مقابل التقرير القادم في التقويم.'),
      SL('S-L08', 'regdoc', null, false, 'Letters or circulars received from the Authority', 'الخطابات أو التعاميم الواردة من الهيئة', 'Logged so nothing the Authority sent is missed.', 'تُسجَّل حتى لا يفوت أي شيء أرسلته الهيئة.'),
    ],
  };
  // How data is handled, shown on the upload page. Kept in three honest groups (from the project research, 4 Dec 2026).
  D.onboard.handling = [
    { k: 'live', en: 'True in this prototype', ar: 'متحقق في هذا النموذج', items: [
      ['Files are read inside your browser tab and never sent anywhere.', 'تُقرأ الملفات داخل نافذة المتصفح ولا تُرسل إلى أي جهة.'],
      ['Every upload, check and decision is written to the audit trail.', 'تُسجَّل كل عملية رفع وفحص وقرار في سجل التدقيق.'],
      ['Nothing enters the register until a person approves it.', 'لا يدخل أي شيء السجل حتى يعتمده شخص.']] },
    { k: 'design', en: 'Design commitments for production, not yet certified', ar: 'التزامات التصميم للنسخة التشغيلية، غير معتمدة بعد', items: [
      ['Hosted in the Kingdom.', 'الاستضافة داخل المملكة.'],
      ['Each company\'s data kept apart, with role-based access.', 'فصل بيانات كل شركة، مع صلاحيات حسب الدور.'],
      ['No model is trained on customer data.', 'لا يُدرَّب أي نموذج على بيانات العملاء.']] },
    { k: 'confirm', en: 'Requirements to confirm before handling real data', ar: 'متطلبات يجب التحقق منها قبل التعامل مع بيانات حقيقية', items: [
      ['Personal Data Protection Law obligations for processing customer evidence.', 'التزامات نظام حماية البيانات الشخصية عند معالجة أدلة العملاء.'],
      ['National Cybersecurity Authority controls that apply.', 'ضوابط الهيئة الوطنية للأمن السيبراني المنطبقة.'],
      ['Whether using Hawkmatech counts as outsourcing under the Authority\'s rules.', 'هل يُعد استخدام حوكمتك إسنادًا بموجب قواعد الهيئة.']] },
  ];
  D.onboard.channels = [
    ['Upload in the browser', 'الرفع عبر المتصفح', 'Live', 'متاح'],
    ['Secure file transfer (SFTP) from the company\'s systems', 'نقل آمن للملفات (SFTP) من أنظمة الشركة', 'Planned, not connected', 'مخطط، غير متصل'],
    ['API from the core insurance and claims systems', 'واجهة برمجية من نظامي التأمين والمطالبات', 'Planned, not connected', 'مخطط، غير متصل'],
    ['NPHIES, the health claims exchange run by the Council of Health Insurance', 'منصة نفيس لتبادل المطالبات الصحية التابعة لمجلس الضمان الصحي', 'Integration to confirm', 'ربط يحتاج إلى تأكيد'],
  ];
  // ===== Regulations library: the tabs and documents listed on the IA Regulations page (read 4 Dec 2026). =====
  // Each doc: [English title as shown on the site, Arabic title (matched by us, may be empty), PDF url, date DD/MM/YYYY, mapped screen].
  D.library = {"pageUrl":"https://www.ia.gov.sa/en/regulations-and-licenses/regulations","pageUrlAr":"https://www.ia.gov.sa/ar/regulations-and-licenses/regulations","checked":"4 Dec 2026","tabs":[{"key":"rules","en":"Rules and Instructions","ar":"القواعد والتعليمات","total":39,"docs":[["The Standard Insurance Policy for Participants in the Clinic Trials","الصيغة النموذجية لوثيقة التأمين على المشاركين في الدراسات السريرية","https://www.ia.gov.sa/Regulations/The%20Standard%20Insurance%20Policy%20for%20Participants%20in%20the%20Clinic%20Trials.pdf","03/09/2025"],
    ["Issuance of the standard insurance policy Of civil labiality for populated Area and high risk activities","اعتماد الصيغة النموذجية لوثيقة تأمين المسؤولية المدنية للأماكن المكتظة والأنشطة عالية الخطورة.1","https://www.ia.gov.sa/Regulations/Issuance%20of%20the%20standard%20%20insurance%20policy.pdf","07/09/2024"],
    ["The Standard Insurance Policy of the compulsory health insurance for domestic workers and their equivalent who are more than (4)","الصيغه النموذجية لوثيقة التأمين الصحي الالزامي للعمالة المنزلية و من في حكمهم الذين يزيد عددهـم على (4)","https://www.ia.gov.sa/Regulations/The%20Standard%20Insurance%20Policy%20of%20the%20compulsory%20health%20insurance%20for%20domestic%20workers%20and%20their%20equivalent%20who%20are%20more%20than%20(4).pdf","27/08/2024"],
    ["The Standard insurance policy of civil labiality for populated Area and high-risk Activities","الصيغة النموذجية لوثيقة تأمين المسؤولية المدنية للأماكن المكتظة والأنشطة عالية الخطورة","https://www.ia.gov.sa/Regulations/The%20Standard%20insurance%20policy%20of%20civil%20labiality%20for%20populated%20Area%20and%20high-risk%20Activities.pdf","25/07/2024"],
    ["Insurtech Rules","قواعد التقنية المالية التأمينية","https://www.ia.gov.sa/Regulations/Insurtech_Rules.pdf","07/11/2023","register"],
    ["Comprehensive Motor Insurance Rules","قواعد التأمين الشامل للمركبات","https://www.ia.gov.sa/Regulations/Comprehensive%20Motor%20Insurance%20Rules.pdf","11/07/2023"],
    ["Marine Insurance Coverage Instructions","تعليمات تغطيات التأمين البحري","https://www.ia.gov.sa/Regulations/Marine%20Insurance%20Coverage%20Instructions.pdf","10/04/2023"],
    ["Unified Professional Labiality Insurance Policy for Inspection Bodies of the Saudi Building Code","الصيغة النموذجية لوثيقة تأمين المسؤولية المهنية لجهات تفتيش أعمال كود البناء السعودي.","https://www.ia.gov.sa/Regulations/Unified%20Professional%20Labiality%20Insurance%20Policy%20for%20Inspection%20Bodies%20of%20the%20Saudi%20Building%20Code.pdf","10/04/2023"],
    ["The_Unified_Compulsory_Motor_Insurance_Policy-EN","الوثيقة الموحدة للتأمين الإلزامي على المركبات","https://www.ia.gov.sa/Regulations/The_Unified_Compulsory_Motor_Insurance_Policy-EN.pdf","17/01/2023"],
    ["The Standard Insurance Policy of Professional Indemnity for Auditors of the Entities Supervised by the Capital Market Authority","وثيقة التأمين القياسية للتعويض المهني لمدققي الحسابات في الجهات الخاضعة لرقابة هيئة السوق المالية","https://www.ia.gov.sa/Regulations/The_Standard_Insurance_Policy_of_Professional_Indemnity_for_Auditors_of_the_Entities_Supervised_by_the_CMA.pdf","18/07/2022"],
    ["The Standard Insurance Policy on Domestic Workers Contract","الصيغة النموذجية لوثيقة التأمين على عقد العمالة المنزلية","https://www.ia.gov.sa/Regulations/The_Standard_Insurance_Policy_on_Domestic_Workers_Contract.pdf","10/02/2022"],
    ["The Standard Insurance Policy of Medical Malpractice","الصيغة النموذجية لوثيقة التأمين ضد الأخطاء المهنية الطبية","https://www.ia.gov.sa/Regulations/The_Standard_Insurance_Policy_of_Medical_Malpractice-AR.pdf","30/09/2021"],
    ["Rules of Forming and Managing Health Insurance Risk Pools through Brokers","ضوابط إنشاء وإدارة أوعية مخاطر التأمين الصحي عبر الوسطاء","https://www.ia.gov.sa/Regulations/Rules_of_Forming_and_Managing_Health_Insurance_Risk_Pools_through_Brokers.pdf","30/06/2021"],
    ["Requirements for appointment to leadership positions in financial institutions subject to the supervision of the Saudi Arabian Monetary Agency","متطلبات التعيين في المناصب القيادية في المؤسسات المالية الخاضعة لإشراف مؤسسة النقد العربي السعودي","https://www.ia.gov.sa/Regulations/Requirements%20for%20appointment%20to%20leadership%20positions%20in%20financial%20institutions%20subject%20to%20the%20supervision%20of%20the%20Saudi%20Arabian%20Monetary%20Agency.pdf","13/04/2021"],
    ["Investment Regulations","لائحة الاستثمار","https://www.ia.gov.sa/Regulations/1Investment%20Regulations.pdf","21/02/2021"],
    ["Rules of Insurance Products Approval","ضوابط اعتماد المنتجات التأمينية","https://www.ia.gov.sa/Regulations/Rules_of_Insurance_Products_Approval-AR.pdf","15/12/2020"],
    ["Rules for Comprehensive Insurance of Motor Vehicles Financially Leased to Individuals","ضوابط التأمين الشامل على المركبات المؤجرة تمويليًا للأفراد","https://www.ia.gov.sa/Regulations/1Rules%20for%20Comprehensive%20Insurance%20of%20Motor%20Vehicles%20Financially%20Leased%20to%20Individuals.pdf","23/07/2020"],
    ["Rules Governing Bancassurance Activities","القواعد المنظمة لأعمال التأمين البنكي","https://www.ia.gov.sa/Regulations/Rules_Governing_Bancassurance_Activities.pdf","05/07/2020"],
    ["The Standard Policy of Inherent Defects Insurance (IDI)","الصيغة النموذجية لوثيقة التأمين على العيوب الخفية","https://www.ia.gov.sa/Regulations/The_Standard_Policy_of_Inherent_Defects_Insurance.pdf","31/03/2020"],
    ["Actuarial Work Rules for Insurance","ضوابط الأعمال الاكتوارية المتعلقة بالتأمين","https://www.ia.gov.sa/Regulations/Actuarial_Work_Rules_for_Insurance.pdf","01/03/2020"],
    ["Rules Governing Insurance Aggregation Activities","القواعد المنظمة لأعمال وساطة التأمين الإلكترونية","https://www.ia.gov.sa/Regulations/Rules_Governing_Insurance_Aggregation_Activities.pdf","19/02/2020"],
    ["Instructions for services provided to low-income people in financial institutions","تعليمات الخدمات المقدمة للأشخاص ذوي الإعاقة في المؤسسات المالية","https://www.ia.gov.sa/Regulations/Instructions%20for%20services%20provided%20to%20low-income%20people%20in%20financial%20institutions.pdf","02/02/2020"],
    ["Rules for Licensing and Supervision of Branches of Forgien Insurance and-or Reinsurance Companies in Saudi Arabia","قواعد الترخيص والرقابة لفروع شركات التأمين و/أو إعادة التأمين في المملكة","https://www.ia.gov.sa/Regulations/Rules%20for%20Licensing%20and%20Supervision%20of%20Branches%20of%20Forgien%20Insurance%20and-or%20Reinsurance%20Companies%20in%20Saudi%20Arabia.pdf","17/12/2018"],
    ["Rules on the Collection and Exchange of Motor Insurance Information","قواعد جمع وتبادل المعلومات التأمينية للمركبات","https://www.ia.gov.sa/Regulations/Rules%20on%20the%20Collection%20and%20Exchange%20of%20Motor%20Insurance%20Information.pdf","30/03/2017"],
    ["The Unified Compulsory Government Motor Insurance Policy","الوثيقة الموحدة للتأمين الإلزامي على المركبات الحكومية","https://www.ia.gov.sa/Regulations/The_Unified_Compulsory_Government_Motor_Insurance_Policy-AR.pdf","13/10/2016"],
    ["Regulations for Branches and Points of Sale Annual Expansion for Insurance andor Reinsurance, Brokerage and Agency Companies","ضوابط توسع الفروع ونقاط البيع السنوية لشركات التأمين و/أو إعادة التأمين وشركات الوساطة والوكالة","https://www.ia.gov.sa/Regulations/Regulations%20for%20Branches%20and%20Points%20of%20Sale%20Annual%20Expansion%20for%20Insurance%20andor%20Reinsurance,%20Brokerage%20and%20Agency%20Companie.pdf","02/02/2016"],
    ["INSURANCE CORPORATE GOVERNANCE REGULATION","لائحة حوكمة شركات التأمين","https://www.ia.gov.sa/Regulations/1INSURANCE%20CORPORATE%20GOVERNANCE%20REGULATION.pdf","21/10/2015"],
    ["AUDIT COMMITTEE REGULATION IN INSURANCE ANDOR REINSURANCE COMPANIES","لائحة لجان المراجعة في شركات التأمين و/أو إعادة التأمين","https://www.ia.gov.sa/Regulations/AUDIT%20COMMITTEE%20REGULATION%20IN%20INSURANCE%20ANDOR%20REINSURANCE%20COMPANIES.pdf","21/10/2015"],
    ["Surplus Distribution Policy","سياسة توزيع فائض عمليات التأمين","https://www.ia.gov.sa/Regulations/1Surplus%20Distribution%20Policy.pdf","19/02/2015"],
    ["Outsourcing Regulation for Insurance and Reinsurance Companies and Insurance Service Providers","لائحة الإسناد الخاصة بشركات التأمين وإعادة التأمين وأصحاب المهن الحرة","https://www.ia.gov.sa/Regulations/Outsourcing%20Regulation%20for%20Insurance%20and%20Reinsurance%20Companies%20and%20Insurance%20Service%20Providers.pdf","17/12/2012"],
    ["Online Insurance Activities Regulation","لائحة عمليات التأمين الإلكترونية","https://www.ia.gov.sa/Regulations/Online%20Insurance%20Activities%20Regulation.pdf","13/12/2011"],
    ["Insurance Intermediaries Regulation","اللائحة التنظيمية لوسطاء ووكلاء التأمين","https://www.ia.gov.sa/Regulations/Insurance%20Intermediaries%20Regulation1.pdf","21/10/2011"],
    ["Regulation of Reinsurance Activities","اللائحة التنظيمية لأعمال إعادة التأمين","https://www.ia.gov.sa/Regulations/1Regulation%20of%20Reinsurance%20Activities.pdf","11/09/2010"],
    ["Regulations for Supervision and Inspection Costs","للائحة تكاليف الإشراف والتفتيش","https://www.ia.gov.sa/Regulations/Regulations%20for%20Supervision%20and%20Inspection%20Costs1.pdf","18/09/2009"],
    ["Risk Management Regulation","لائحة إدارة المخاطر في شركات التأمين","https://www.ia.gov.sa/Regulations/1Risk%20Management%20Regulation.pdf","27/12/2008"],
    ["Anti Fraud Regulation for the insurance companies","لائحة مكافحة الاحتيال في شركات التأمين وشركات المهن الحرة في المملكة العربية السعودية","https://www.ia.gov.sa/Regulations/1Anti%20Fraud%20Regulation%20for%20the%20insurance%20companies.pdf","18/12/2008","fraud"],
    ["Insurance Market Code of conduct Regulations","اللائحة التنظيمية لسلوكيات سوق التأمين","https://www.ia.gov.sa/Regulations/Insurance%20Market%20Code%20of%20conduct%20Regulations.pdf","30/08/2008"],
    ["Principles to be applied to the regulation of branches of foreign insurance companies established in Saudi Arabia","المبادئ الواجب تطبيقها على تنظيم فروع شركات التأمين الأجنبية المنشأة في المملكة العربية السعودية","https://www.ia.gov.sa/Regulations/Principles%20to%20be%20applied%20to%20the%20regulation%20of%20branches%20of%20foreign%20insurance%20companies%20established%20in%20Saudi%20Arabia.pdf","25/02/2006"],
    ["Implementing Regulations of The Cooperative Insurance Companies Control Law","اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني","https://www.ia.gov.sa/Regulations/1Implementing%20Regulations%20of%20The%20Cooperative%20Insurance%20Companies%20Control%20Law.pdf","19/04/2004","art76"]]},{"key":"laws","en":"Laws and Regulations","ar":"الأنظمة و اللوائح","total":16,"docs":[["Insurance Regulatory Sandbox Framework (Insurance Lab)","الإطار التنظيمي للبيئة التنظيمية التجريبية","https://www.ia.gov.sa/Regulations/Insurance%20Regulatory%20Sandbox%20Framework%20(Insurance%20Lab).pdf","16/03/2026"],
    ["Cooperative Insurance Companies Control Law","نظام مراقبة شركات التأمين التعاوني","https://www.ia.gov.sa/Regulations/Cooperative%20Insurance%20Companies%20Control%20Law.pdf","15/09/2021"],
    ["Anti-Money Laundering Law","نظام مكافحة غسل الأموال","https://www.ia.gov.sa/Regulations/Anti-Money%20Laundering%20Law.pdf","25/10/2017","aml"],
    ["Implementing Regulation to the AML Law","اللائحة التنفيذية لنظام مكافحة غسل الأموال","https://www.ia.gov.sa/Regulations/Implementing%20Regulation%20to%20the%20AML%20Law.pdf","25/10/2017"],
    ["AUDIT COMMITTEE REGULATION IN INSURANCE ANDOR REINSURANCE COMPANIES","لائحة لجان المراجعة في شركات التأمين و-أو إعادة التأمين","https://www.ia.gov.sa/Regulations/AUDIT%20COMMITTEE%20REGULATION%20IN%20INSURANCE%20ANDOR%20REINSURANCE%20COMPANIES%201.pdf","21/10/2015"],
    ["Insurance Corporate Governance Regulations","لائحة حوكمة شركات التأمين","https://www.ia.gov.sa/Regulations/Corporate%20Governance%20Regulation.pdf","21/10/2015"],
    ["Outsourcing Regulation for Insurance and Reinsurance Companies and Insurance Service Providers","لائحة الإسناد الخاصة بشركات التأمين وإعادة التأمين وأصحاب المهن الحرة","https://www.ia.gov.sa/Regulations/Outsourcing%20Regulation%20for%20Insurance%20and%20Reinsurance%20Companies.pdf","17/11/2012"],
    ["Investment Regulations","لائحة الاستثمار","https://www.ia.gov.sa/Regulations/Investment_Regulations.pdf","21/02/2012"],
    ["Online Insurance Activities Regulation","لائحة عمليات التأمين الإلكترونية (1)","https://www.ia.gov.sa/Regulations/Online%20Insurance%20Activities%20Regulation1.pdf","13/12/2011"],
    ["Insurance Intermediaries Regulation","اللائحة التنظيمية لوسطاء ووكلاء التأمين","https://www.ia.gov.sa/Regulations/Insurance%20Intermediaries%20Regulation.pdf","12/10/2011"],
    ["The Regulation of Reinsurance Activities","اللائحة التنظيمية لأعمال إعادة التأمين","https://www.ia.gov.sa/Regulations/The%20Regulation%20of%20Reinsurance%20Activities.pdf","09/11/2010"],
    ["Regulations for Supervision and Inspection Costs","لائحة تكاليف الإشراف والتفتيش","https://www.ia.gov.sa/Regulations/Regulations%20for%20Supervision%20and%20Inspection%20Costs%204.pdf","17/10/2009"],
    ["Risk Management Regulation","لائحة إدارة المخاطر في شركات التأمين","https://www.ia.gov.sa/Regulations/Risk%20Management%20Regulation.pdf","29/12/2008"],
    ["Anti Fraud Regulation for the insurance companies","لائحة مكافحة الاحتيال في شركات التأمين وشركات المهن الحرة في المملكة العربية السعودية","https://www.ia.gov.sa/Regulations/Anti%20Fraud%20Regulation%20for%20the%20insurance%20companies.pdf","18/12/2008","fraud"],
    ["Insurance Market Code of conduct Regulations","اللائحة التنظيمية لسلوكيات سوق التأمين","https://www.ia.gov.sa/Regulations/Insurance%20Market%20Code%20of%20conduct.pdf","30/08/2008"],
    ["Implementing Regulations of The Cooperative Insurance Companies Control Law","اللائحة التنفيذية لنظام مراقبة شركات التأمين التعاوني","https://www.ia.gov.sa/Regulations/Implementing%20Regulations%20of%20The%20Cooperative%20Insurance%20Companies%20Control%20La.pdf","19/04/2004","art76"]]},{"key":"circulars","en":"Circulars","ar":"التعاميم","total":271,"docs":[["Inquiry Service for the ultimate beneficial owner information pertaining to endowments","تعميم بشأن الاستعلام عن المستفيد الحقيقي الخاص بقطاع الأوقاف","https://www.ia.gov.sa/Regulations/Inquiry%20Service%20for%20the%20ultimate%20beneficial%20owner%20information%20pertaining%20to%20endowments.pdf","05/08/2026"],
    ["Query services for the beneficial owner data disclosed by companies through Wathq platform","تعميم بشأن الاستعلام عن المستفيد الحقيقي عبر واثق والمركز الوطني لتنمية القطاع غير الربحي","https://www.ia.gov.sa/Regulations/Query%20services%20for%20the%20beneficial%20owner%20data%20disclosed%20by%20companies%20through%20Wathq%20platform.pdf","05/08/2026"],
    ["Beneficial Ownership Guideline","الدليل الإرشادي لللمستفيد الحقيقي","https://www.ia.gov.sa/Regulations/Beneficial%20Owner%20Guideline.pdf","05/08/2026"],
    ["Approval of Insurance Regulatory Sandbox Framework (Insurance Lab)","الموافقة على الإطار التنظيمي للبيئة التنظيمية التجريبية في قطاع التأمين (معمل التأمين)","https://www.ia.gov.sa/Regulations/Approval%20of%20Insurance%20Regulatory%20Sandbox%20Framework%20%20(Insurance%20Lab).pdf","16/03/2026"],
    ["approval of the Simplified Due Diligence Guideline","اعتماد دليل العناية الواجبة المبسطة","https://www.ia.gov.sa/Regulations/approval%20of%20the%20Simplified%20Due%20Diligence%20Guideline.pdf","25/12/2025"],
    ["Simplified Due Diligence Guideline","دليل العناية الواجبة المبسطة","https://www.ia.gov.sa/Regulations/Simplified%20Due%20Diligence%20Guideline.pdf","25/12/2025"],
    ["The Standard Insurance Policy for Participants in the Clinic Trials Circular","تعميم الصيغة النموذجية لوثيقة التأمين على المشاركين في الدراسات السريرية","https://www.ia.gov.sa/Regulations/The%20Standard%20Insurance%20Policy%20for%20Participants%20in%20the%20Clinic%20Trials%20Circular.pdf","03/09/2025"],
    ["Adoption of the standard form of the civil liability insurance policy for crowded places and high-risk activities.","اعتماد الصيغة النموذجية لوثيقة تأمين المسؤولية المدنية للأماكن المكتظة والأنشطة عالية الخطورة","https://www.ia.gov.sa/Regulations/Adoption%20of%20the%20standard%20form%20of%20the%20civil%20liability%20insurance%20policy%20for%20crowded%20places%20and%20high-risk%20activities%20(1).pdf","09/07/2024"],
    ["Actuarial report on financial solvency and capital adequacy.","التقرير الإكتواري للملاءمة المالية وكفاية رأس المال.","https://www.ia.gov.sa/Regulations/Actuarial%20report%20on%20financial%20solvency%20and%20capital%20adequacy%20(1).pdf","12/06/2024"],
    ["Advertising campaign for the Hajj season of 1445 AH","الحملة الإعلانية لموسم حج عام 1445هـ","https://www.ia.gov.sa/Regulations/Advertising%20campaign%20for%20the%20Hajj%20season%20of%201445%20AH.pdf","09/06/2024"],
    ["Instructions for settling insurance claims for domestic labor contracts.","تعليمات تسوية المطالبات التأمينية على عقد العمالة المنزلية.","https://www.ia.gov.sa/Regulations/Instructions%20for%20settling%20insurance%20claims%20for%20domestic%20labor%20contracts.pdf","28/04/2024"],
    ["Obligation to deal with classified vehicle maintenance centers.","","https://www.ia.gov.sa/Regulations/Obligation%20to%20deal%20with%20classified%20vehicle%20maintenance%20centers.pdf","25/03/2024"],
    ["Technical provision report by the appointed actuary.","","https://www.ia.gov.sa/Regulations/Technical%20provision%20report%20by%20the%20appointed%20actuary%20(1).pdf","14/03/2024"],
    ["Transfer of the powers of the Health Insurance Council to the Insurance Authority.","","https://www.ia.gov.sa/Regulations/Transfer%20of%20the%20powers%20of%20the%20Health%20Insurance%20Council%20to%20the%20Insurance%20Authority.pdf","03/03/2024"],
    ["Working hours of the holy month of Ramadan and the Eid Al-Fitr and Eid Al-Adha holidays for the year 1445 AH","اوقات عمل شهر رمضان المبارك وإجازة عيدي الفطر والأضحى المباركين لعام1445","https://www.ia.gov.sa/Regulations/Working%20hours%20of%20the%20holy%20month%20of%20Ramadan%20and%20the%20Eid%20Al-Fitr%20and%20Eid%20Al-Adha%20holidays%20for%20the%20year%201445%20AH.pdf","19/02/2024"],
    ["Foundation Day Holiday","","https://www.ia.gov.sa/Regulations/Foundation%20Day%20Holiday.pdf","15/02/2024"],
    ["Standard form of professional liability insurance policy for Saudi Building Code inspection bodies.e.","","https://www.ia.gov.sa/Regulations/Standard%20form%20of%20professional%20liability%20insurance%20policy%20for%20Saudi%20Building%20Code%20inspection%20bodies.e.pdf","07/02/2024"],
    ["Removing gender as a pricing factor for vehicle insurance.","إزالة عامل الجنس من ضمن عوامل التسعير لتأمين المركبات","https://www.ia.gov.sa/Regulations/Removing%20gender%20as%20a%20pricing%20factor%20for%20vehicle%20insurance.pdf","04/02/2024"],
    ["Update of Annex IV of Circular (156)","","https://www.ia.gov.sa/Regulations/Update%20of%20Annex%20IV%20of%20Circular%20(156).pdf","04/02/2024"],
    ["Electronic addresses for supervision and control of cyber risks","","https://www.ia.gov.sa/Regulations/Electronic%20addresses%20for%20supervision%20and%20control%20of%20cyber%20risks.pdf","18/01/2024"],
    ["Extending the period of work suspension based on Paragraph (22) of Article (9) of the rules regulating electronic insurance brokerage businesses","","https://www.ia.gov.sa/Regulations/Extending%20the%20period%20of%20work%20suspension.pdf","11/01/2024"],
    ["Actuarial reports submission dates for the year 2024","","https://www.ia.gov.sa/Regulations/Actuarial%20reports%20submission%20dates%20for%20the%20year%202024_275.pdf","28/12/2023"],
    ["Collection of financial compensation for services, works and fines related to the insurance sector","","https://www.ia.gov.sa/Regulations/Collection%20of%20financial%20compensation%20for%20services,%20works%20and%20fines%20related%20to%20the%20insurance%20sector.pdf","24/11/2023"],
    ["Electronic addresses of the Insurance Authority.","","https://www.ia.gov.sa/Regulations/Electronic%20addresses%20of%20the%20Insurance%20Authority.pdf","23/11/2023"],
    ["Localization of insurance product sales jobs","","https://www.ia.gov.sa/Regulations/Localization%20of%20insurance%20product%20sales%20jobs.pdf","12/10/2023"],
    ["Emphasizing the commitment to dealing with a real estate broker licensed by the General Authority for Real Estate in accordance with the relevant regulations and bylaws.","","https://www.ia.gov.sa/Regulations/Emphasizing%20the%20commitment%20to%20dealing%20with%20a%20real%20estate%20broker%20licensed%20by%20the%20General%20Authority%20for%20Real%20Estate%20in%20accordance%20with%20the%20relevant%20regulations%20and%20laws.pdf","07/10/2023"],
    ["Emphasizing the implementation of the provisions of the Civil Defense System and the requirements of the Saudi Building Code, especially concerning fire protection procedures and preventive measures.","","https://www.ia.gov.sa/Regulations/Emphasizing%20the%20implementation%20of%20the%20provisions%20of%20the%20Civil%20Defense%20System%20and%20the%20requirements%20of%20the%20Saudi%20Building%20Code,%20especially%20concerning%20fire%20protection%20procedures%20and%20preventive%20measures.pdf","10/07/2023"],
    ["Issuance of Instructions for Motor Insurance Claims’ Settlement","","https://www.ia.gov.sa/Regulations/Issuance%20of%20Instructions%20for%20Motor%20Insurance%20Claims%E2%80%99%20Settlement.pdf","14/05/2023"],
    ["Working Hours for Ramadan, and holidays dates in Eid Al-Fitr and Eid Al-Adha for the Year 1444 AH.","","https://www.ia.gov.sa/Regulations/Working%20Hours%20for%20Ramadan,%20and%20holidays%20dates%20in%20Eid%20Al-Fitr%20and%20Eid%20Al-Adha%20for%20the%20Year%201444%20AH.pdf","06/03/2023"],
    ["Follow-up circular - Regarding Uploading Motor Insurance Policies to the Najm Net system.","","https://www.ia.gov.sa/Regulations/Follow-up%20circular%20-%20Regarding%20Uploading%20Motor%20Insurance%20Policies%20to%20the%20Najm%20Net%20system.pdf","20/02/2023"],
    ["Follow-up circular - NCD","","https://www.ia.gov.sa/Regulations/Follow-up%20circular%20-%20NCD.pdf","12/02/2023"],
    ["Actuarial Submissions for Year 2023.","","https://www.ia.gov.sa/Regulations/Actuarial%20Submissions%20for%20Year%202023.pdf","24/01/2023"],
    ["Issuance of the updated Unified Compulsory Motor Insurance Policy.","","https://www.ia.gov.sa/Regulations/Issuance%20of%20the%20updated%20Unified%20Compulsory%20Motor%20Insurance%20Policy.pdf","17/01/2023"],
    ["Emphasizing the commitment to complying with the instructions regarding the protection of customers' personal data.","","https://www.ia.gov.sa/Regulations/Emphasizing%20the%20commitment%20to%20complying%20with%20the%20instructions%20regarding%20the%20protection%20of%20customers'%20personal%20data.pdf","18/12/2022"],
    ["Linking and dealing with electronic platforms.","","https://www.ia.gov.sa/Regulations/Linking%20and%20dealing%20with%20electronic%20platforms.pdf","14/12/2022"],
    ["Issuance of Comprehensive Motor Insurance’s Rules","","https://www.ia.gov.sa/Regulations/Issuance%20of%20Comprehensive%20Motor%20Insurance%E2%80%99s%20Rules.pdf","08/11/2022"],
    ["Reinsurance Cession to the Local Reinsurance Market","","https://www.ia.gov.sa/Regulations/Reinsurance%20Cession%20to%20the%20Local%20Reinsurance%20Market.pdf","26/10/2022"],
    ["Circulating the mechanism for assigning reinsurance premiums to the local market","","https://www.ia.gov.sa/Regulations/Circulating%20the%20mechanism%20for%20assigning%20reinsurance%20premiums%20to%20the%20local%20market.pdf","26/10/2022"],
    ["Updating the Insurance Claim Form for Compulsory Motor (Third Party) Insurance for Individual and Corporates","","https://www.ia.gov.sa/Regulations/Updating%20the%20Insurance%20Claim%20Form%20for%20Compulsory%20Motor%20(Third%20Party)%20Insurance%20for%20Individual%20and%20Corporates.pdf","13/07/2022"],
    ["Cyber Security Framework","","https://www.ia.gov.sa/Regulations/Cyber%20Security%20Framework.pdf","26/05/2022"]]},{"key":"health","en":"Health Insurance Laws, Regulations and Circulars","ar":"الأنظمة والقواعد والتعاميم المتعلقة بالتأمين الصحي","total":116,"docs":[["Protocol-005","البروتوكول رقم 005","https://www.ia.gov.sa/Regulations/Protocol-005.pdf","23/10/2025"],
    ["Protocol-006","البروتوكول رقم 006","https://www.ia.gov.sa/Regulations/Protocol-006.pdf","23/10/2025"],
    ["Protocol-009","البروتوكول رقم (009)","https://www.ia.gov.sa/Regulations/Protocol-009.pdf","23/10/2025"],
    ["Renal Cell Cancer","دليل سرطان الخلايا الكلوية","https://www.ia.gov.sa/Regulations/Renal%20Cell%20Cancer.pdf","23/10/2025"],
    ["Rhinosinusitis","دليل التهاب الأنف والجيوب الأنفية","https://www.ia.gov.sa/Regulations/Rhinosinusitis.pdf","23/10/2025"],
    ["Rhinosinusitis-treatment-protocol","بروتوكول علاج التهاب الأنف والجيوب الأنفية","https://www.ia.gov.sa/Regulations/Rhinosinusitis-treatment-protocol.pdf","23/10/2025"],
    ["Saudi Clinical Preventive","دليل الرعاية الوقائية السريرية السعودية","https://www.ia.gov.sa/Regulations/Saudi%20Clinical%20Preventive.pdf","23/10/2025"],
    ["Saudi Stroke Standards","المعايير السعودية للسكتة الدماغية","https://www.ia.gov.sa/Regulations/Saudi%20Stroke%20Standards.pdf","23/10/2025"],
    ["Saudi_National_Clinical_Practice_Guidelines_for_Management_of_Adult","الدليل الوطني السعودي للممارسات السريرية لإدارة البالغين","https://www.ia.gov.sa/Regulations/Saudi_National_Clinical_Practice_Guidelines_for_Management_of_Adult.pdf","23/10/2025"],
    ["Schizophrenia and Bipolar Affective Disorder","دليل الفصام واضطراب المزاج ثنائي القطب","https://www.ia.gov.sa/Regulations/Schizophrenia%20and%20Bipolar%20Affective%20Disorder.pdf","23/10/2025"],
    ["Sexually Transmitted Infections","دليل العدوى المنقولة جنسيًا","https://www.ia.gov.sa/Regulations/Sexually%20Transmitted%20Infections.pdf","23/10/2025"],
    ["Specialized Infant Formulas","دليل حليب الأطفال المتخصص أو خليط الأطفال المتخصص","https://www.ia.gov.sa/Regulations/Specialized%20Infant%20Formulas.pdf","23/10/2025"],
    ["Streptococcal Pharyngitis","دليل التهاب البلعوم العقدي أو التهاب الحلق العقدي","https://www.ia.gov.sa/Regulations/Streptococcal%20Pharyngitis.pdf","23/10/2025"],
    ["Tobacco","الدليل السعودي للتبغ","https://www.ia.gov.sa/Regulations/Tobacco.pdf","23/10/2025"],
    ["Urinary Tract Infection","دليل عدوى المسالك البولية","https://www.ia.gov.sa/Regulations/Urinary%20Tract%20Infection.pdf","23/10/2025"],
    ["Urothelial Bladder Cancer","دليل سرطان المثانة اليوثيلي (الظهاري)","https://www.ia.gov.sa/Regulations/Urothelial%20Bladder%20Cancer.pdf","23/10/2025"],
    ["Valvular Heart Diseases","دليل أمراض صمامات القلب","https://www.ia.gov.sa/Regulations/Valvular%20Heart%20Diseases.pdf","23/10/2025"],
    ["Varicocele","الدليل العلاجي لدوالي الخصيةلدى البالغين","https://www.ia.gov.sa/Regulations/Varicocele.pdf","23/10/2025"],
    ["Ventricular Arrhythmias","دليل اضطرابات النظم البطينية","https://www.ia.gov.sa/Regulations/Ventricular%20Arrhythmias.pdf","23/10/2025"],
    ["Dyslipidemia","الدليل الارشادي لإضطراب الدهون في الدم","https://www.ia.gov.sa/Regulations/Dyslipidemia.pdf","23/10/2025"],
    ["Dyspepsia","دليل عسر الهضم","https://www.ia.gov.sa/Regulations/Dyspepsia.pdf","23/10/2025"],
    ["Emergency Classification","دليل تصنيف الطوارئ","https://www.ia.gov.sa/Regulations/Emergency%20Classification.pdf","23/10/2025"],
    ["Exercise","دليل ممارسة الرياضة","https://www.ia.gov.sa/Regulations/Exercise.pdf","23/10/2025"],
    ["Headache (1)","دليل الصداع (1)","https://www.ia.gov.sa/Regulations/Headache%20(1).pdf","23/10/2025"],
    ["Headache","دليل الصداع","https://www.ia.gov.sa/Regulations/Headache.pdf","23/10/2025"],
    ["Healthy Food","دليل الطعام الصحي","https://www.ia.gov.sa/Regulations/Healthy%20Food.pdf","23/10/2025"],
    ["Heamodialysis","دليل غسيل الكلى الدموي","https://www.ia.gov.sa/Regulations/Heamodialysis.pdf","23/10/2025"],
    ["Heart Failure","دليل فشل القلب","https://www.ia.gov.sa/Regulations/Heart%20Failure.pdf","23/10/2025"],
    ["Hormonal Replacement Therapy","دليل العلاج بالهرمونات البديلة","https://www.ia.gov.sa/Regulations/Hormonal%20Replacement%20Therapy.pdf","23/10/2025"],
    ["Hypertension","دليل ارتفاع ضغط الدم","https://www.ia.gov.sa/Regulations/Hypertension.pdf","23/10/2025"],
    ["inpatient hypoglycemia management protocol","بروتوكول إدارة نقص السكر في الدم للمرضى الداخليين","https://www.ia.gov.sa/Regulations/inpatient%20hypoglycemia%20management%20protocol.pdf","23/10/2025"],
    ["Inter-facility Critical Care Transportation Policy","سياسة نقل الرعاية الحرجة بين المنشآت الصحية","https://www.ia.gov.sa/Regulations/Inter-facility%20Critical%20Care%20Transportation%20Policy.pdf","23/10/2025"],
    ["Internal-Abdominal-infection-Treatment-Protocol","بروتوكول علاج العدوى البطنية الداخلية","https://www.ia.gov.sa/Regulations/Internal-Abdominal-infection-Treatment-Protocol.pdf","23/10/2025"],
    ["Irritable Bowel Syndrome","دليل متلازمة القولون العصبي","https://www.ia.gov.sa/Regulations/Irritable%20Bowel%20Syndrome.pdf","23/10/2025"],
    ["Kidney Transplant","دليل زراعة الكلى","https://www.ia.gov.sa/Regulations/Kidney%20Transplant.pdf","23/10/2025"],
    ["Knee Osteoarthritis (OA) Physical Therapy","دليل العلاج الطبيعي لالتهاب مفصل الركبة التنكسي (الفصال العظمي)","https://www.ia.gov.sa/Regulations/Knee%20Osteoarthritis%20(OA)%20Physical%20Therapy.pdf","23/10/2025"],
    ["Low Back Pain MRI","دليل التصوير بالرنين المغناطيسي لآلام أسفل الظهر","https://www.ia.gov.sa/Regulations/Low%20Back%20Pain%20MRI.pdf","23/10/2025"],
    ["Low Back Pain Physical Therapy","دليل العلاج الطبيعي لآلام أسفل الظهر","https://www.ia.gov.sa/Regulations/Low%20Back%20Pain%20Physical%20Therapy.pdf","23/10/2025"],
    ["Lower Respiratory Tract Infection","دليل عدوى الجهاز التنفسي السفلي","https://www.ia.gov.sa/Regulations/Lower%20Respiratory%20Tract%20Infection.pdf","23/10/2025"],
    ["Lumbar Disc Herniation","دليل انزلاق القرص القطني","https://www.ia.gov.sa/Regulations/Lumbar%20Disc%20Herniation.pdf","23/10/2025"]]}]};
  // ===== Central customer repository (DEMO). One profile per customer, shared across insurers. =====
  // Everything here is mock. A real repository needs a mandate from the regulator; the rules below are illustrative, not Insurance Authority rules.
  D.repo = {
    firms: { rawabi: ['Rawabi Health Cooperative Insurance (fictional)', 'روابي الصحية للتأمين التعاوني (افتراضية)'], sahel: ['Sahel Motor Insurance (fictional)', 'ساحل لتأمين المركبات (افتراضية)'], manar: ['Manar General Insurance (fictional)', 'منار للتأمين العام (افتراضية)'], thabat: ['Thabat Re (fictional)', 'ثبات لإعادة التأمين (افتراضية)'] },
    viewer: { insurer: 'rawabi', reinsurer: 'thabat' },
    kycMonths: 12,
    // kind: ind = individual, inst = institution. Dates DD/MM/YYYY. lines: what each firm holds. bo: beneficial owner on record (institutions).
    customers: [
      { id: 'DEMO-CR-0001', kind: 'ind', name: 'Mock Policyholder One', nameAr: 'حامل وثيقة تجريبي 1', idv: '14/09/2026', kyc: '14/09/2026', consent: true, lines: { rawabi: ['Health'], sahel: ['Motor'] } },
      { id: 'DEMO-CR-0002', kind: 'ind', name: 'Mock Policyholder Two', nameAr: 'حامل وثيقة تجريبي 2', idv: '02/03/2025', kyc: '02/03/2025', consent: true, lines: { rawabi: ['Health'] } },
      { id: 'DEMO-CR-0003', kind: 'ind', name: 'Mock Policyholder Three', nameAr: 'حامل وثيقة تجريبي 3', idv: '20/06/2026', kyc: '20/06/2026', consent: true, mismatch: true, lines: { rawabi: ['Health'], sahel: ['Motor'], manar: ['Property'] } },
      { id: 'DEMO-CR-0004', kind: 'ind', name: 'Mock Policyholder Four', nameAr: 'حامل وثيقة تجريبي 4', idv: '11/10/2026', kyc: '11/10/2026', consent: false, lines: { sahel: ['Motor'] } },
      { id: 'DEMO-CR-0101', kind: 'inst', name: 'Mock Contracting Co', nameAr: 'شركة مقاولات تجريبية', idv: '05/08/2026', kyc: '05/08/2026', consent: true, bo: true, lines: { rawabi: ['Group health'], manar: ['Engineering'], thabat: ['Facultative reinsurance'] } },
      { id: 'DEMO-CR-0102', kind: 'inst', name: 'Mock Hospital Group', nameAr: 'مجموعة مستشفيات تجريبية', idv: '19/01/2026', kyc: '19/01/2026', consent: true, bo: false, lines: { rawabi: ['Group health', 'Medical malpractice'] } },
      { id: 'DEMO-CR-0103', kind: 'inst', name: 'Mock Logistics Co', nameAr: 'شركة خدمات لوجستية تجريبية', idv: '27/07/2026', kyc: '27/07/2026', consent: true, bo: true, lines: { manar: ['Marine', 'Motor fleet'], thabat: ['Treaty reinsurance'] } },
      { id: 'DEMO-CR-0104', kind: 'inst', name: 'Mock Trading Est.', nameAr: 'مؤسسة تجارية تجريبية', idv: '30/04/2026', kyc: '30/04/2026', consent: false, bo: true, lines: { sahel: ['Motor fleet'] } },
    ],
    lineAr: { 'Health': 'صحي', 'Motor': 'مركبات', 'Property': 'ممتلكات', 'Group health': 'صحي جماعي', 'Engineering': 'هندسي', 'Facultative reinsurance': 'إعادة تأمين اختيارية', 'Medical malpractice': 'أخطاء مهنية طبية', 'Marine': 'بحري', 'Motor fleet': 'أسطول مركبات', 'Treaty reinsurance': 'إعادة تأمين اتفاقية' },
    // who: insurer | reinsurer | both. ok: true = can, false = cannot.
    rules: [
      { who: 'both', ok: true, en: 'Open the full profile of a customer you insure or reinsure.', ar: 'فتح الملف الكامل لعميل تؤمّنه أو تعيد تأمينه.' },
      { who: 'insurer', ok: true, en: 'Reuse a verified identity and KYC record when the customer gives consent, instead of collecting it again.', ar: 'إعادة استخدام هوية موثقة وسجل «اعرف عميلك» عند موافقة العميل، بدلًا من جمعها من جديد.' },
      { who: 'both', ok: true, en: 'See how many other firms hold the same customer, and correct your own entries. Every view and change is logged.', ar: 'معرفة عدد الشركات الأخرى التي لديها العميل نفسه، وتصحيح مدخلاتك أنت. كل اطلاع وتعديل يُسجَّل.' },
      { who: 'both', ok: false, en: 'See which other firms hold the customer, or their policies, premiums and claims.', ar: 'معرفة أسماء الشركات الأخرى التي لديها العميل، أو وثائقها وأقساطها ومطالباتها.' },
      { who: 'both', ok: false, en: 'Open a customer you have no relationship with unless the customer consents.', ar: 'فتح ملف عميل لا علاقة لك به إلا بموافقته.' },
      { who: 'both', ok: false, en: 'Change another firm\'s entries, or export profiles in bulk.', ar: 'تعديل مدخلات شركة أخرى، أو تصدير الملفات بالجملة.' },
      { who: 'both', ok: false, en: 'Share risk ratings, watchlist results or suspicious-transaction reports. These stay inside each firm.', ar: 'مشاركة تصنيفات المخاطر أو نتائج قوائم المراقبة أو بلاغات العمليات المشبوهة. تبقى داخل كل شركة.' },
      { who: 'reinsurer', ok: false, en: 'See individual policyholders. A reinsurer sees institutional profiles only.', ar: 'الاطلاع على حملة الوثائق الأفراد. ترى شركة إعادة التأمين ملفات المنشآت فقط.' },
    ],
    // Existing shared registries the design borrows from. Hawkmatech is not affiliated with any of them.
    refs: [
      { name: 'Central KYC Records Registry (India)', nameAr: 'السجل المركزي لبيانات «اعرف عميلك» (الهند)', en: 'One KYC record and identifier per customer, reused by banks, insurers and other financial firms. It works because regulators require firms to use it.', ar: 'سجل ومعرّف واحد لكل عميل، تعيد استخدامه البنوك وشركات التأمين وغيرها من المنشآت المالية. ينجح لأن الجهات الرقابية تُلزم به.', take: 'One identifier per customer', takeAr: 'معرّف واحد لكل عميل' },
      { name: 'Swift KYC Registry', nameAr: 'سجل «اعرف عميلك» لدى سويفت', en: 'Each institution keeps one KYC profile and decides which counterparties may open it.', ar: 'تحتفظ كل مؤسسة بملف واحد وتحدد الأطراف المقابلة التي يحق لها فتحه.', take: 'Access granted by the profile owner', takeAr: 'الصلاحية يمنحها صاحب الملف' },
      { name: 'Legal Entity Identifier (GLEIF)', nameAr: 'معرّف الكيان القانوني (GLEIF)', en: 'One global identifier for each legal entity, with its ownership links.', ar: 'معرّف عالمي واحد لكل كيان قانوني، مع روابط ملكيته.', take: 'Institutional profiles with ownership', takeAr: 'ملفات المنشآت مع الملكية' },
      { name: 'Claims and Underwriting Exchange (UK)', nameAr: 'منصة تبادل بيانات المطالبات والاكتتاب (المملكة المتحدة)', en: 'A database of claims history shared between insurers, used to check what a customer declares.', ar: 'قاعدة بيانات لسجل المطالبات تتشاركها شركات التأمين للتحقق مما يصرّح به العميل.', take: 'Insurers contribute and query one shared record', takeAr: 'الشركات تغذّي سجلًا مشتركًا واحدًا وتستعلم منه' },
    ],
  };
  // ===== Guided demo: numbered steps. Each step opens a screen as a profile, then explains it. =====
  const TS = (role, mode, screen, en, ar, text, textAr, extra) => Object.assign({ role, mode, screen, en, ar, text, textAr }, extra || {});
  D.tour = [
    TS(null, null, 'signin', 'Choose who you are', 'اختر من أنت', 'Hawkmatech has two profiles: an insurer and a reinsurer. The demo starts as an insurtech company applying for its licence, then shows the same company once licensed, then the reinsurer.', 'لحوكمتك حسابان: شركة تأمين وشركة إعادة تأمين. يبدأ العرض بشركة تقنية مالية تأمينية تتقدم بطلب ترخيص، ثم يعرض الشركة نفسها بعد الترخيص، ثم شركة إعادة التأمين.'),
    TS('insurer', 'applying', 'onboard', 'Tell us about the company', 'عرّفنا بالشركة', 'Before anything else the company says who it is: its name, whether it is applying or already licensed, and its lines of business. That decides which rules apply and which data it will be asked for.', 'قبل أي شيء تعرّف الشركة بنفسها: اسمها، وهل تتقدم بطلب ترخيص أم أنها مرخّصة، وفروع التأمين لديها. هذا يحدد القواعد المنطبقة والبيانات المطلوبة.', { obStep: 1 }),
    TS('insurer', 'applying', 'onboard', 'Upload what is asked for', 'ارفع ما هو مطلوب', 'One box per item, each tied to the rule it evidences. The answer to the question we hear most: what exactly do we need to upload? Files are checked in the browser and never sent anywhere.', 'مربع لكل بند، مرتبط بالقاعدة التي يثبتها. هذه إجابة السؤال الأكثر تكرارًا: ما الذي نحتاج إلى رفعه بالضبط؟ تُفحص الملفات في المتصفح ولا تُرسل إلى أي جهة.', { obStep: 2 }),
    TS('insurer', 'applying', 'dashboard', 'See where you stand', 'اعرف موقفك', 'The dashboard counts every obligation by status, shows readiness for the licence and the next deadlines. Every figure comes from the rows in the register.', 'تحصي لوحة المتابعة كل التزام حسب حالته، وتعرض الجاهزية للترخيص والمواعيد القادمة. كل رقم مستمد من صفوف السجل.'),
    TS('insurer', 'applying', 'register', 'One register of obligations', 'سجل واحد للالتزامات', 'Each requirement of the Insurtech Rules becomes a line with an owner, a deadline, evidence and a status. Open any line to read the official text it comes from.', 'يصبح كل متطلب في قواعد التقنية المالية التأمينية سطرًا له مسؤول وموعد وأدلة وحالة. افتح أي سطر لقراءة النص الرسمي الذي جاء منه.'),
    TS('insurer', 'applying', 'updates', 'New rules arrive here', 'القواعد الجديدة تصل هنا', 'When the regulator publishes something, Hawkmatech extracts the obligations and proposes them. Nothing enters the register until a person approves it.', 'عندما تنشر الجهة الرقابية شيئًا، تستخرج حوكمتك الالتزامات وتقترحها. لا يدخل أي شيء السجل حتى يعتمده شخص.'),
    TS('insurer', 'applying', 'library', 'The Authority\'s rulebook, by tab', 'أنظمة الهيئة حسب التبويب', 'The same tabs as the Regulations page on ia.gov.sa, with a link to each official document and whether Hawkmatech has mapped it yet.', 'التبويبات نفسها الموجودة في صفحة الأنظمة على ia.gov.sa، مع رابط لكل وثيقة رسمية وبيان ما إذا كانت حوكمتك قد ربطتها.'),
    TS('insurer', 'applying', 'art76', 'Watch the grounds for losing a licence', 'راقب أسباب سحب الترخيص', 'Article 76 lists eleven grounds on which a licence can be withdrawn. Each one is watched as a live condition against the company\'s own signals.', 'تحدد المادة 76 أحد عشر سببًا يجوز بها سحب الترخيص. يُراقب كل سبب كحالة حية مقابل مؤشرات الشركة.'),
    TS('insurer', 'applying', 'aml', 'Anti-money laundering', 'مكافحة غسل الأموال', 'The AML Law obligations in the official text, and the 12 AML penalty notices the Insurance Authority published from October 2025 to August 2026, so the company sees what is actually fined.', 'التزامات نظام مكافحة غسل الأموال بالنص الرسمي، والإعلانات الاثنا عشر عن غرامات مكافحة غسل الأموال التي نشرتها هيئة التأمين من أكتوبر 2025 إلى أغسطس 2026، لترى الشركة ما يُعاقب عليه فعلًا.'),
    TS('insurer', 'applying', 'vault', 'Evidence and the inspection pack', 'الأدلة وملف التفتيش', 'Every file is listed against an obligation and every action is logged. The inspection pack is a real download the regulator can read line by line.', 'يُدرج كل ملف مقابل التزام، وتُسجَّل كل عملية. ملف التفتيش تنزيل فعلي يمكن للجهة الرقابية قراءته سطرًا سطرًا.'),
    TS('insurer', 'licensed', 'supervision', 'After the licence', 'بعد الترخيص', 'The same company once licensed. Supervision Overview lists the services a licensed insurer runs, and marks each as live, mock or planned.', 'الشركة نفسها بعد الترخيص. تعرض النظرة الرقابية العامة الخدمات التي تديرها شركة التأمين المرخّصة، وتبيّن ما هو متاح أو تجريبي أو مخطط.'),
    TS('insurer', 'licensed', 'fraud', 'Fraud indicator checks', 'فحص مؤشرات الاحتيال', 'Claims run through the ten policyholder fraud indicators the regulator published. A flag sends the claim to a person for review; it is not a verdict.', 'تُفحص المطالبات بالمؤشرات العشرة لاحتيال حملة الوثائق التي نشرتها الجهة الرقابية. الإحالة تعني مراجعة بشرية، وليست حكمًا.'),
    TS('insurer', 'licensed', 'aml', 'Screen policyholders', 'افحص حملة الوثائق', 'A licensed insurer also gets monitors for the four areas the Authority fines most, and screening of uploaded policyholder lists.', 'تحصل شركة التأمين المرخّصة أيضًا على مؤشرات رصد للمجالات الأربعة الأكثر تعرضًا للغرامات، وعلى فحص قوائم حملة الوثائق المرفوعة.'),
    TS('insurer', 'licensed', 'repo', 'One profile per customer', 'ملف واحد لكل عميل', 'A demo of a central customer repository: one profile for each policyholder, individual or institutional, that every insurer could reuse instead of collecting it again. It only works if the regulator mandates it or runs it, so everything here is mock and marked as a demo.', 'عرض تجريبي لسجل موحد للعملاء: ملف واحد لكل حامل وثيقة، فردًا كان أو منشأة، تعيد كل شركة تأمين استخدامه بدلًا من جمعه من جديد. لا ينجح إلا إذا ألزمت به الجهة الرقابية أو شغّلته، ولذلك كل ما هنا تجريبي وموسوم بذلك.'),
    TS('reinsurer', null, 'counterparty', 'The reinsurer\'s check', 'فحص معيد التأمين', 'Before ceding business, a reinsurer checks that every counterparty is licensed and in date, against the Authority\'s published register of 191 entities.', 'قبل إبرام الاتفاقية، يتحقق معيد التأمين من أن كل طرف مقابل مرخّص وساري الترخيص، مقابل سجل الهيئة المنشور لـ191 جهة.'),
    TS('reinsurer', null, 'repo', 'What each firm may see', 'ما يحق لكل شركة أن تراه', 'The reinsurer signs in to the same repository and sees less: institutional profiles it reinsures, and no individuals. The can and cannot list is illustrative; the real rules would come from the Insurance Authority. That is the end of the tour; every screen stays open to explore.', 'تدخل شركة إعادة التأمين إلى السجل نفسه وترى أقل: ملفات المنشآت التي تعيد تأمينها، ولا ترى الأفراد. قائمة المسموح والممنوع توضيحية، والقواعد الفعلية تصدرها هيئة التأمين. بهذا تنتهي الجولة؛ وتبقى كل الشاشات متاحة للاستكشاف.'),
  ];
  // Sources for the update feed
  D.updates.forEach(u => { u.srcKey = u.id === 'U1' ? 'impl' : u.id === 'U2' ? 'rules' : 'istitlaa'; });
  // Licensed-mode services. status: Live = grounded in a loaded source; Mock = screen runs on mock data; Planned = not built or not grounded.
  D.services = [
    { go: 'art76', title: 'Article 76 Watch', titleAr: 'رصد المادة 76', desc: 'Eleven licence-withdrawal grounds, evaluated against mock company signals.', descAr: 'أحد عشر سببًا لسحب الترخيص، تُقيَّم مقابل مؤشرات تجريبية للشركة.', status: 'Live', src: 'impl' },
    { go: 'aml', title: 'AML/CTF', titleAr: 'مكافحة غسل الأموال وتمويل الإرهاب', desc: 'Nine AML Law obligations, four monitors for the areas the Authority fines most, and policyholder screening.', descAr: 'تسعة التزامات من نظام مكافحة غسل الأموال، وأربعة مؤشرات رصد للمجالات الأكثر تعرضًا للغرامات، وفحص حملة الوثائق.', status: 'Live', src: 'amlLaw' },
    { go: 'fraud', title: 'Fraud indicator checks', titleAr: 'فحص مؤشرات الاحتيال', desc: 'Ten policyholder indicators from Table III, run on 12 mock claims.', descAr: 'عشرة مؤشرات من الجدول الثالث، تُطبَّق على 12 مطالبة تجريبية.', status: 'Live', src: 'antifraud' },
    { go: 'pdpl', title: 'Data protection (PDPL)', titleAr: 'حماية البيانات الشخصية', desc: 'Seven controller obligations from the Personal Data Protection Law.', descAr: 'سبعة التزامات على جهة التحكم من نظام حماية البيانات الشخصية.', status: 'Live', src: 'pdpl' },
    { go: 'consult', title: 'Consultations tracker', titleAr: 'متابعة طلبات المرئيات', desc: 'Open consultation drafts, tracked and never treated as binding.', descAr: 'المشاريع المطروحة لطلب المرئيات، تُتابَع ولا تُعامل كالتزام.', status: 'Live', src: 'istitlaa' },
    { go: 'returns', title: 'Supervisory returns calendar', titleAr: 'تقويم التقارير الرقابية', desc: 'Returns, owners and due dates. Dates are mock; no reporting rule is loaded yet.', descAr: 'التقارير والمسؤولون والمواعيد. التواريخ تجريبية؛ لم تُحمَّل تعليمات التقارير بعد.', status: 'Mock', src: null },
    { go: 'vault', title: 'Evidence vault and audit trail', titleAr: 'خزنة الأدلة وسجل التدقيق', desc: 'Upload evidence against an obligation; every action is logged.', descAr: 'رفع الأدلة مقابل الالتزام؛ وكل إجراء مسجّل.', status: 'Live', src: null },
    { go: null, title: 'Solvency and capital monitoring', titleAr: 'رصد الملاءة ورأس المال', desc: 'Needs the solvency rules loaded as a source.', descAr: 'يتطلب تحميل قواعد الملاءة كمصدر.', status: 'Planned', src: null },
    { go: null, title: 'Corporate governance obligations', titleAr: 'التزامات حوكمة الشركات', desc: 'The governance regulation is on ia.gov.sa but not yet loaded into the library.', descAr: 'لائحة الحوكمة منشورة في ia.gov.sa لكنها لم تُحمَّل في المكتبة بعد.', status: 'Planned', src: null },
    { go: null, title: 'Unified contract claims timelines', titleAr: 'مواعيد المطالبات في العقد الموحد', desc: 'Waits for the final version of the consultation draft.', descAr: 'بانتظار النسخة النهائية من المشروع المطروح لطلب المرئيات.', status: 'Planned', src: null },
  ];
  Object.assign(D.tr, {
    'Supervision Overview': 'نظرة رقابية عامة', 'Returns Calendar': 'تقويم التقارير الرقابية', 'Consultations': 'مشاريع مطروحة لطلب المرئيات', 'Data Protection (PDPL)': 'حماية البيانات الشخصية', 'Fraud Indicator Checks': 'فحص مؤشرات الاحتيال', 'Pricing': 'الأسعار',
    'Rawabi Health Cooperative Insurance (fictional)': 'روابي للتأمين الصحي التعاوني (افتراضية)', 'Fictional licensed health insurer · all company figures are mock': 'شركة تأمين صحي مرخّصة افتراضية · جميع أرقام الشركة تجريبية', 'Chief Compliance Officer': 'رئيس الالتزام',
    'Submitted': 'مُقدَّم', 'In preparation': 'قيد الإعداد', 'Ready for sign-off': 'جاهز للاعتماد', 'Not started': 'لم يبدأ', 'Live': 'متاح', 'Mock': 'بيانات تجريبية', 'Planned': 'مخطط',
    'Data subject rights': 'حقوق صاحب البيانات', 'Privacy policy before collection': 'سياسة الخصوصية قبل الجمع', 'Destroy data no longer needed': 'إتلاف البيانات غير اللازمة', 'Security measures': 'التدابير الأمنية', 'Breach notification': 'الإبلاغ عن التسرب', 'Transfer outside the Kingdom': 'النقل خارج المملكة', 'Records of processing activities': 'سجلات أنشطة المعالجة',
    'Inpatient': 'تنويم', 'Outpatient': 'عيادات خارجية', 'Dental': 'أسنان', 'Maternity': 'أمومة', 'Optical': 'بصريات', 'Flagged for review': 'محالة للمراجعة', 'No indicator fired': 'لم يُطلق أي مؤشر', 'Reviewed, no further action': 'تمت المراجعة، لا إجراء إضافي', 'Referred to fraud unit': 'أحيلت إلى وحدة مكافحة الاحتيال',
    'Quarterly financial statements, Q3 2026': 'القوائم المالية الربعية، الربع الثالث 2026', 'Monthly claims and premiums statistics, November 2026': 'إحصاءات المطالبات والأقساط الشهرية، نوفمبر 2026', 'Complaints statistics, November 2026': 'إحصاءات الشكاوى، نوفمبر 2026', 'Fraud cases summary, Q4 2026': 'ملخص حالات الاحتيال، الربع الرابع 2026', 'Solvency position report, Q4 2026': 'تقرير مركز الملاءة، الربع الرابع 2026', 'Annual audited financial statements, 2026': 'القوائم المالية السنوية المدققة، 2026', 'Appointed actuary report, 2026': 'تقرير الخبير الاكتواري المعيّن، 2026', 'Annual': 'سنوي',
    'Claim reimbursement to member M-33190 (outpatient)': 'تعويض مطالبة للعضو M-33190 (عيادات خارجية)', 'Provider settlement, Provider H-07 (mock), batch 11': 'تسوية مقدم الخدمة H-07 (تجريبي)، الدفعة 11', 'Claim reimbursement to member M-12095 (optical)': 'تعويض مطالبة للعضو M-12095 (بصريات)',
  });

  // Supervisory returns calendar. Return names and dates are MOCK; no reporting rule is loaded yet.
  D.returnsCal = [
    { ref: 'RTN-2026-041', name: 'Quarterly financial statements, Q3 2026', freq: 'Quarterly', due: add(-6), owner: 'Sara', status: 'Submitted', submitted: add(-8) },
    { ref: 'RTN-2026-044', name: 'Monthly claims and premiums statistics, November 2026', freq: 'Monthly', due: add(6), owner: 'Noura', status: 'In preparation' },
    { ref: 'RTN-2026-045', name: 'Complaints statistics, November 2026', freq: 'Monthly', due: add(9), owner: 'Omar', status: 'Ready for sign-off' },
    { ref: 'RTN-2026-047', name: 'Fraud cases summary, Q4 2026', freq: 'Quarterly', due: add(27), owner: 'Rand', status: 'Not started' },
    { ref: 'RTN-2026-048', name: 'Solvency position report, Q4 2026', freq: 'Quarterly', due: add(41), owner: 'Sara', status: 'Not started' },
    { ref: 'RTN-2027-002', name: 'Annual audited financial statements, 2026', freq: 'Annual', due: add(88), owner: 'Sara', status: 'Not started' },
    { ref: 'RTN-2027-003', name: 'Appointed actuary report, 2026', freq: 'Annual', due: add(102), owner: 'Faisal', status: 'Not started' },
  ];

  // PDPL obligations: verbatim text of the Law (SDAIA English translation, April 2023).
  const PD = (id, art, title, excerpt, owner, status, evidence) => ({ id, art, title, excerpt, owner, status, evidence });
  D.pdpl = [
    PD('PD-01', 'Art. 4', 'Data subject rights', 'Data Subject shall have the following rights pursuant to this Law and as set out in the Regulations: 1-The right to be informed about the legal basis and the purpose of the Collection of their Personal Data. 2-The right to access their Personal Data held by the Controller ...', 'Omar', 'In progress', 1),
    PD('PD-02', 'Art. 12', 'Privacy policy before collection', 'The Controller shall use a privacy policy and make it available to Data Subjects for their information prior to collecting their Personal Data. The policy shall specify the purpose of Collection, Personal Data to be collected, the means used for Collection, Processing, storage and Destruction, and information about the Data Subject rights and how to exercise such rights.', 'Rand', 'Compliant', 2),
    PD('PD-03', 'Art. 18(1)', 'Destroy data no longer needed', '1-The Controller shall, without undue delay, Destroy the Personal Data when no longer necessary for the purpose for which they were collected. However, the Controller may retain data after the purpose of the Collection ceases to exist; provided that it does not contain anything that may lead to specifically identifying Data Subject pursuant to the controls stipulated in the Regulations.', 'Noura', 'Gap', 0),
    PD('PD-04', 'Art. 19', 'Security measures', 'The Controller shall implement all the necessary organizational, administrative and technical measures to protect Personal Data, including during the Transfer of Personal Data, in accordance with the provisions and controls set out in the Regulations.', 'Faisal', 'Compliant', 3),
    PD('PD-05', 'Art. 20', 'Breach notification', '1- The Controller shall notify the Competent Authority upon knowing of any breach, damage, or illegal access to personal data, in accordance with the Regulations. 2- The Controller shall notify the Data Subject of any breach, damage or illegal access to their Personal Data that would cause damage to their data or cause prejudice to their rights and interests, in accordance with the Regulations.', 'Rand', 'In progress', 1),
    PD('PD-06', 'Art. 29', 'Transfer outside the Kingdom', '1-Subject to the provisions of Paragraph (2) of this Article, a Controller may Transfer Personal Data outside the Kingdom or disclose it to a party outside the Kingdom, in order to achieve any of the following purposes: ...', 'Faisal', 'Gap', 0),
    PD('PD-07', 'Art. 31', 'Records of processing activities', 'Without prejudice to Article (18) herein, the Controller shall maintain records, for such a period as required under the Regulations, of the Personal Data Processing activities, based on the nature of the activity carried out by the Controller. Such records are to be available whenever requested by the Competent Authority.', 'Omar', 'In progress', 1),
  ];

  // Fraud indicators: verbatim from SAMA Anti Fraud Regulation (2008), Table III: Typical Policyholder Fraud Indicators.
  const T3 = 'Table III: Typical Policyholder Fraud Indicators';
  const FI = (id, text, group, rule, ruleAr) => ({ id, text, table: T3, group, rule, ruleAr });
  D.fraudThreshold = 15000;
  D.fraudIndicators = [
    FI('F1', 'Claim is filed in one of the following cases: - Shortly after coverage becomes effective.', "Claims' Characteristics > Timing of Claim", 'Claim within 30 days of cover start', 'مطالبة خلال 30 يومًا من بدء التغطية'),
    FI('F2', 'Claim is filed in one of the following cases: - Just before cover ceases.', "Claims' Characteristics > Timing of Claim", 'Claim within 15 days of cover end', 'مطالبة خلال 15 يومًا قبل انتهاء التغطية'),
    FI('F3', 'Claimant modifies address, bank or telephone details shortly before a claim is made', "Claimant's Behavior > General Conduct", 'Bank, address or phone changed in the 14 days before the claim', 'تغيير الحساب أو العنوان أو الهاتف خلال 14 يومًا قبل المطالبة'),
    FI('F4', 'Claimant requests that payment is made to a third party', "Claimant's Behavior > Payment", 'Payee is neither the member nor the treating provider', 'المستفيد من الدفع ليس العضو ولا مقدم الخدمة'),
    FI('F5', 'Loss claimed is just below the threshold that causes additional checks by the insurer', "Claims' Characteristics > Size of Claim", 'Amount within 5% below the SAR 15,000 review threshold (mock threshold)', 'المبلغ ضمن 5% دون حد المراجعة 15,000 ريال (حد تجريبي)'),
    FI('F6', 'Policyholder possesses several policies with the same insured object and coverage', "Claimant's Behavior > Coverage", 'Member holds more than one active policy with the same coverage', 'للعضو أكثر من وثيقة سارية بالتغطية نفسها'),
    FI('F7', 'Claimant visiting more than two medical providers for the same case', 'Healthcare > Conduct of Claimant', 'More than two providers billed for the same case', 'أكثر من مقدمي خدمة اثنين للحالة نفسها'),
    FI('F8', 'Claimant insists on quick settlement of a claim', 'Speed of Settlement', 'Escalation logged asking for faster payment', 'تسجيل تصعيد يطلب تسريع الدفع'),
    FI('F9', 'High claims are submitted frequently', "Claims' Characteristics > Submission of Claim", 'Three or more claims above SAR 10,000 in 12 months', 'ثلاث مطالبات أو أكثر تتجاوز 10,000 ريال خلال 12 شهرًا'),
    FI('F10', 'Claimant uses a post office box or hotel as an address, moves repeatedly, gives false addresses, or has a non-matching telephone number and address', "Claimant's Characteristics > Background Information", 'Address on file is a PO box or hotel', 'العنوان المسجل صندوق بريد أو فندق'),
  ];
  // MOCK claims. Member IDs and providers are invented.
  const C = (id, member, type, provider, amount, coverStart, coverEnd, claimDate, changedDaysBefore, payee, sameCover, providers, quick, highClaims12m, address) =>
    ({ id, member, type, provider, amount, coverStart, coverEnd, claimDate, changedDaysBefore, payee, sameCover, providers, quick, highClaims12m, address });
  D.claims = [
    C('CLM-26-10412', 'M-20417', 'Inpatient', 'Provider H-07 (mock)', 14600, '01 Nov 2026', '31 Oct 2027', '18 Nov 2026', 6, 'Third party', 1, 1, true, 0, 'Home'),
    C('CLM-26-10418', 'M-33190', 'Outpatient', 'Provider C-21 (mock)', 640, '01 Jan 2026', '31 Dec 2026', '19 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
    C('CLM-26-10421', 'M-18822', 'Dental', 'Provider D-04 (mock)', 2350, '15 Mar 2026', '14 Mar 2027', '20 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
    C('CLM-26-10425', 'M-40551', 'Inpatient', 'Provider H-02 (mock)', 38900, '01 Jun 2026', '31 May 2027', '21 Nov 2026', null, 'Provider', 2, 1, false, 3, 'Home'),
    C('CLM-26-10427', 'M-27304', 'Outpatient', 'Provider C-09 (mock)', 980, '01 Jan 2026', '31 Dec 2026', '22 Nov 2026', null, 'Provider', 1, 3, false, 0, 'Home'),
    C('CLM-26-10430', 'M-51276', 'Maternity', 'Provider H-07 (mock)', 9100, '01 Feb 2026', '31 Jan 2027', '23 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
    C('CLM-26-10433', 'M-36618', 'Outpatient', 'Provider C-14 (mock)', 14820, '01 Apr 2026', '31 Dec 2026', '24 Nov 2026', 3, 'Member', 1, 1, false, 1, 'PO box'),
    C('CLM-26-10436', 'M-12095', 'Optical', 'Provider O-03 (mock)', 750, '01 Jan 2026', '31 Dec 2026', '25 Nov 2026', null, 'Member', 1, 1, false, 0, 'Home'),
    C('CLM-26-10440', 'M-47730', 'Inpatient', 'Provider H-11 (mock)', 22400, '20 Oct 2026', '19 Oct 2027', '26 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
    C('CLM-26-10444', 'M-29981', 'Outpatient', 'Provider C-02 (mock)', 1320, '01 Jan 2026', '31 Dec 2026', '27 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
    C('CLM-26-10447', 'M-55302', 'Inpatient', 'Provider H-05 (mock)', 17250, '10 Dec 2025', '09 Dec 2026', '28 Nov 2026', null, 'Provider', 2, 1, true, 0, 'Hotel'),
    C('CLM-26-10451', 'M-30467', 'Dental', 'Provider D-11 (mock)', 410, '01 Jan 2026', '31 Dec 2026', '29 Nov 2026', null, 'Provider', 1, 1, false, 0, 'Home'),
  ];
  const DAYS = (a, b) => Math.round((p(b) - p(a)) / 86400000);
  D.checkClaim = (c) => {
    const th = D.fraudThreshold; const out = [];
    if (DAYS(c.coverStart, c.claimDate) <= 30) out.push('F1');
    if (DAYS(c.claimDate, c.coverEnd) <= 15) out.push('F2');
    if (c.changedDaysBefore != null && c.changedDaysBefore <= 14) out.push('F3');
    if (c.payee === 'Third party') out.push('F4');
    if (c.amount < th && c.amount >= th * 0.95) out.push('F5');
    if (c.sameCover > 1) out.push('F6');
    if (c.providers > 2) out.push('F7');
    if (c.quick) out.push('F8');
    if (c.highClaims12m >= 3) out.push('F9');
    if (c.address === 'PO box' || c.address === 'Hotel') out.push('F10');
    return out;
  };

  // Licensed-mode Article 76 signals (MOCK)
  D.art76.licensed = {
    signals: { lastPolicySold: add(-1), cashRunwayMonths: 30, runwayFloor: 12, openConductCases: 1, paidUpCapital: 'SAR 400,000,000 (mock)', capitalMinimum: null,
      monthlyPolicies: [['Sep 2026', 3120], ['Oct 2026', 3270], ['Nov 2026', 3190]], inspectionLiaison: 'Rand Al-Kharashi', judgments: [] },
    submissions: [
      { id: 'S1', name: 'Quarterly financial statements, Q3 2026', to: 'Insurance Authority', due: add(-6), preparer: 'Sara', reviewer: 'Rand' },
      { id: 'S2', name: 'Monthly claims and premiums statistics, November 2026', to: 'Insurance Authority', due: add(6), preparer: 'Noura', reviewer: null },
    ],
    payments: [
      { id: 'P1', what: 'Claim reimbursement to member M-33190 (outpatient)', amount: 'SAR 640', due: add(-3), paid: null },
      { id: 'P2', what: 'Provider settlement, Provider H-07 (mock), batch 11', amount: 'SAR 182,400', due: add(4), paid: null },
      { id: 'P3', what: 'Claim reimbursement to member M-12095 (optical)', amount: 'SAR 750', due: add(-9), paid: add(-10) },
    ],
  };

  // Pricing (per output, not per seat)
  D.pricing = [
    { item: 'Library access', itemAr: 'الوصول إلى مكتبة الالتزامات', price: 'SAR 8,000 to 30,000', priceAr: '8,000 إلى 30,000 ريال', unit: 'per entity per year', unitAr: 'لكل جهة سنويًا' },
    { item: 'Completed filing, prepared and evidenced for sign-off', itemAr: 'تقرير رقابي مكتمل، مُعدّ وموثّق بالأدلة وجاهز للاعتماد', price: 'SAR 2,000 to 5,000', priceAr: '2,000 إلى 5,000 ريال', unit: 'per filing', unitAr: 'لكل تقرير' },
    { item: 'Licence application, prepared for sign-off', itemAr: 'طلب ترخيص مُعدّ وجاهز للاعتماد', price: 'SAR 20,000 to 40,000', priceAr: '20,000 إلى 40,000 ريال', unit: 'per application', unitAr: 'لكل طلب' },
    { item: 'Counterparty check', itemAr: 'التحقق من الطرف المقابل', price: 'Price to be set', priceAr: 'السعر يُحدد لاحقًا', unit: 'per contract', unitAr: 'لكل عقد' },
    { item: 'Implementation', itemAr: 'التنفيذ والتهيئة', price: 'SAR 10,000 to 50,000', priceAr: '10,000 إلى 50,000 ريال', unit: 'first year only', unitAr: 'السنة الأولى فقط' },
  ];
  D.usage = { filings: 14, rate: 3500, year: '2026' }; // MOCK: 14 filings at a mock SAR 3,500 within the range

  // Upload types (Evidence Vault, Counterparty Check). Column names are Hawkmatech's design, not an Authority template.
  D.uploadTypes = [
    { id: 'evidence', en: 'Evidence document', ar: 'مستند دليل', for: ['applying', 'licensed'], link: 'obligation', accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png,.heic',
      fmt: 'PDF, Word or image', fmtAr: 'PDF أو Word أو صورة',
      desc: 'Board minutes, approved policies, procedures, contracts, approvals, test reports. Listed against one obligation and included in the inspection pack.',
      descAr: 'محاضر مجلس الإدارة والسياسات المعتمدة والإجراءات والعقود والموافقات وتقارير الاختبار. يُدرج مقابل التزام واحد ويدخل في حزمة التفتيش.' },
    { id: 'return', en: 'Regulatory return working file', ar: 'ملف عمل لتقرير رقابي', for: ['licensed'], link: 'return', accept: '.xlsx,.xls,.csv,.pdf',
      fmt: 'Excel or CSV for the figures, PDF for the signed copy', fmtAr: 'Excel أو CSV للأرقام، وPDF للنسخة الموقعة',
      desc: 'Listed against one return on the returns calendar. The Authority\'s official return templates are not modelled, so the content is not checked.',
      descAr: 'يُدرج مقابل تقرير واحد في تقويم التقارير. النماذج الرسمية للهيئة غير مضمّنة، لذلك لا يُفحص المحتوى.' },
    { id: 'claims', en: 'Claims data file', ar: 'ملف بيانات المطالبات', for: ['licensed'], link: null, accept: '.csv',
      fmt: 'CSV, one row per claim (save Excel as CSV)', fmtAr: 'CSV، صف لكل مطالبة (احفظ ملف Excel بصيغة CSV)',
      desc: 'Columns are checked, then every row is run through the ten Table III fraud indicator tests and added to Fraud Indicator Checks.',
      descAr: 'تُفحص الأعمدة، ثم يُختبر كل صف بمؤشرات الاحتيال العشرة في الجدول الثالث ويُضاف إلى شاشة فحص مؤشرات الاحتيال.',
      cols: ['claim_id', 'member_id', 'claim_type', 'provider', 'amount_sar', 'cover_start', 'cover_end', 'claim_date'],
      opt: ['days_since_details_changed', 'payee', 'same_cover_claims', 'providers_count', 'quick_claim', 'high_claims_12m', 'address_type'],
      sample: [['MOCK-0001', 'M-90001', 'Outpatient', 'Provider X-01 (mock)', '14500', '2026-11-01', '2027-10-31', '2026-11-20', '5', 'Third party', '1', '1', 'no', '0', 'Home'],
               ['MOCK-0002', 'M-90002', 'Dental', 'Provider X-02 (mock)', '600', '2026-01-01', '2026-12-31', '2026-11-22', '', 'Member', '1', '1', 'no', '0', 'Home']] },
    { id: 'pdpl', en: 'Personal data records', ar: 'سجلات البيانات الشخصية', for: ['licensed'], link: null, accept: '.csv',
      fmt: 'CSV, one row per processing activity', fmtAr: 'CSV، صف لكل نشاط معالجة',
      desc: 'Record of processing activities, including transfers outside the Kingdom. Columns and rows are checked. Not yet linked to the PDPL screen in this prototype.',
      descAr: 'سجل أنشطة المعالجة، بما فيها النقل خارج المملكة. تُفحص الأعمدة والصفوف. غير مرتبط بعد بشاشة حماية البيانات في هذا النموذج.',
      cols: ['processing_activity', 'data_categories', 'purpose', 'legal_basis', 'retention_period'], opt: ['transfer_outside_kingdom', 'destination_country'],
      sample: [['Claims handling (mock)', 'Health data; contact details', 'Settle medical claims', 'Contract', '10 years', 'no', '']] },
    { id: 'financials', en: 'Financial and solvency figures', ar: 'الأرقام المالية والملاءة', for: ['licensed'], link: null, accept: '.csv',
      fmt: 'CSV, one row per figure', fmtAr: 'CSV، صف لكل رقم',
      desc: 'Capital, solvency margin and similar figures. Columns and values are checked. Not yet fed to the Article 76 monitors, which run on mock figures.',
      descAr: 'رأس المال وهامش الملاءة وأرقام مماثلة. تُفحص الأعمدة والقيم. لا تُغذّي بعد مؤشرات المادة 76 التي تعمل على أرقام تجريبية.',
      cols: ['metric', 'value_sar', 'as_of_date'], opt: [], numeric: ['value_sar'], dates: ['as_of_date'],
      sample: [['Paid-up capital (mock)', '400000000', '2026-09-30'], ['Available solvency margin (mock)', '0', '2026-09-30']] },
    { id: 'counterparties', en: 'Counterparty list', ar: 'قائمة الأطراف المقابلة', for: ['reinsurer'], link: null, accept: '.csv',
      fmt: 'CSV, one row per counterparty', fmtAr: 'CSV، صف لكل طرف مقابل',
      desc: 'Each row is matched to the IA register (19 Nov 2026 edition) by Unified ID, then licence number, then exact name, and given the printed-expiry result.',
      descAr: 'يُطابق كل صف مع سجل الهيئة (إصدار 19 نوفمبر 2026) برقم الهوية الموحد ثم رقم الترخيص ثم الاسم المطابق، ويُعطى نتيجة تاريخ الانتهاء المطبوع.',
      cols: ['name'], anyOf: ['unified_id', 'licence_no'], opt: ['unified_id', 'licence_no'],
      sample: [['Example Reinsurance Broker (mock)', '7000000000', '']] },
    { id: 'customers', en: 'Policyholder and payee list', ar: 'قائمة حملة الوثائق والمستفيدين', for: ['licensed'], link: null, accept: '.csv',
      fmt: 'CSV, one row per customer or payee', fmtAr: 'CSV، صف لكل عميل أو مستفيد',
      desc: 'Screened for AML/CTF: the name against a watchlist, the country of residence against a high-risk list, the PEP flag, and a beneficial owner for every company. Both lists are mock in this prototype; a live service would use the official lists. Results appear on the AML/CTF screen.',
      descAr: 'يُفحص لأغراض مكافحة غسل الأموال: الاسم مقابل قائمة رصد، وبلد الإقامة مقابل قائمة الدول عالية المخاطر، ومؤشر الشخص السياسي، والمستفيد الحقيقي لكل شركة. القائمتان تجريبيتان في هذا النموذج؛ والخدمة الفعلية تستخدم القوائم الرسمية. تظهر النتائج في شاشة مكافحة غسل الأموال.',
      cols: ['customer_id', 'name', 'customer_type', 'nationality', 'residence_country'], opt: ['pep_declared', 'beneficial_owner', 'annual_premium_sar'], numeric: ['annual_premium_sar'],
      sample: [['C-1001', 'Sample Policyholder (mock)', 'individual', 'SA', 'SA', 'no', '', '4200'], ['C-1002', 'Sample Trading Co (mock)', 'entity', 'SA', 'SA', 'no', '', '185000'], ['C-1003', 'Sample Official (mock)', 'individual', 'SA', 'SA', 'yes', '', '9800'], ['C-1004', 'Sample Resident Abroad (mock)', 'individual', 'XA', 'XA', 'no', '', '3100'], ['C-1005', 'Mock Listed Person One', 'individual', 'XB', 'XB', 'no', '', '1500']] },
    { id: 'regdoc', en: 'Regulatory document received', ar: 'مستند رقابي وارد', for: ['applying', 'licensed', 'reinsurer'], link: null, accept: '.pdf',
      fmt: 'PDF', fmtAr: 'PDF',
      desc: 'A circular, draft rule or letter from the Authority. Logged for extraction review. In this prototype the extraction demo runs on the built-in sample, not on the uploaded file.',
      descAr: 'تعميم أو مسودة قاعدة أو خطاب من الهيئة. يُسجَّل لمراجعة الاستخراج. في هذا النموذج يعمل عرض الاستخراج على العينة المدمجة، لا على الملف المرفوع.' },
  ];
  D.uploadTypes.forEach(x => { D.tr[x.en] = x.ar; });
  (() => { const base = D.trText; if (!base) return;
    D.trText = (s) => { const m = typeof s === 'string' && s.match(/^(.+?) uploaded: (.+?)(?: \((rejected: )?.+\))? Held in browser memory only\.$/);
      if (!m) return base(s); const T = D.uploadTypes.find(x => x.en === m[1]); return 'رفع ' + (T ? T.ar : m[1]) + ': ' + m[2] + (m[3] ? ' (مرفوض)' : '') + '. محفوظ في ذاكرة المتصفح فقط.'; }; })();
})();

// ===== Assistant: answers questions from the rules and mock data loaded above. No model is called. =====
(() => {
  const D = window.HAWKMA_DATA; if (!D) return;
  const L = (en, ar) => ({ en, ar });
  const T = (s) => (D.trText ? D.trText(s) : s);
  D.assistant = {
    title: L('Ask Hawkmatech', 'اسأل حوكمتك'), tag: L('PROTOTYPE', 'نموذج تجريبي'), btn: L('Ask a question', 'اطرح سؤالًا'),
    note: L('Answers are retrieved from the rules and mock data loaded in this prototype, with the source shown. No live AI model is called. Not legal advice.',
      'تُستخرج الإجابات من الأنظمة والبيانات التجريبية المحمّلة في هذا النموذج، مع ذكر المصدر. لا يُستدعى أي نموذج ذكاء اصطناعي. وليست استشارة قانونية.'),
    hint: L('Type a question, an article or an obligation number', 'اكتب سؤالًا أو رقم مادة أو رقم التزام'),
    hello: L('Ask about the loaded rules, your obligations, deadlines, licence-withdrawal grounds, AML fines or a licensed company. Each answer shows where it comes from.',
      'اسأل عن الأنظمة المحمّلة أو التزاماتك أو المواعيد أو أسباب سحب الترخيص أو غرامات مكافحة غسل الأموال أو عن شركة مرخّصة. وتُذكر مع كل إجابة مصدرها.'),
    send: L('Send', 'إرسال'), close: L('Close', 'إغلاق'), open: L('Open', 'فتح'), clear: L('Clear', 'مسح المحادثة'), tryLbl: L('TRY', 'جرّب'),
    officialEn: L('', 'النص الرسمي بالإنجليزية كما نُشر'),
    chips: {
      applying: [L('What are my open gaps?', 'ما الفجوات المفتوحة لديّ؟'), L('What is due next?', 'ما المواعيد القادمة؟'), L('What can lead to licence withdrawal?', 'ما أسباب سحب الترخيص؟'), L('What do the rules say about complaints?', 'ماذا تقول القواعد عن الشكاوى؟'), L('AML fines published by the Authority', 'غرامات مكافحة غسل الأموال التي نشرتها الهيئة')],
      licensed: [L('What can lead to licence withdrawal?', 'ما أسباب سحب الترخيص؟'), L('Which returns are due?', 'ما التقارير الرقابية المستحقة؟'), L('AML fines published by the Authority', 'غرامات مكافحة غسل الأموال التي نشرتها الهيئة'), L('What must I do after a data breach?', 'ما المطلوب عند تسرب البيانات؟'), L('Which fraud indicators are checked?', 'ما مؤشرات الاحتيال التي تُفحص؟')],
      reinsurer: [L('Is Saudi Re licensed?', 'هل Saudi Re مرخّصة؟'), L('How many companies are in the register?', 'كم عدد الجهات في السجل؟'), L('What does the Authority fine for in AML?', 'ما المجالات التي تغرّم فيها الهيئة في مكافحة غسل الأموال؟'), L('What does the pricing look like?', 'ما الأسعار؟')],
    },
  };
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^a-z0-9ء-ي\s]/g, ' ');
  const stem = (w) => {
    if (/^[a-z]/.test(w)) { if (w.length <= 4) return w; return w.replace(/ies$/, 'y').replace(/(ing|ed)$/, '').replace(/s$/, ''); }
    let x = w.replace(/^(وال|بال|كال|فال|لل|ال)/, ''); if (x.length < 3) x = w;
    const m = x.match(/(ات|ين|ون|ها|هم|يه)$/); if (m && x.length - 2 >= 3) x = x.slice(0, -2);
    return x;
  };
  const STOP = new Set(('the a an of to in on for and or is are was be what which who whom how do does did my our me i we you your about say says tell show list give any all there with by from at it its this that can will must should if as than then not no ' +
    'rule rules rulebook regulation regulations law obligation obligations requirement requirements require required hawkmatech please ' +
    'ما ماذا هل من في علي عن الي هو هي هذا هذه التي الذي كيف لي لنا لدي لديّ او ان اذا تقول يقول اعرض اذكر هناك كل مع قد لا ثم بعد عند قبل ' +
    'نظام انظمه قواعد قاعده لايحه التزام التزامات التزاماتي متطلبات مطلوب حوكمه').split(' ').map(w => stem(norm(w).trim())));
  const toks = (s) => { const out = []; norm(s).split(/\s+/).forEach(w => { if (!w) return; const x = stem(w); if (x.length < 2 || STOP.has(x) || STOP.has(w)) return; if (out.indexOf(x) < 0) out.push(x); }); return out; };
  const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; const c = s.slice(0, n); return c.slice(0, c.lastIndexOf(' ')) + ' ...'; };
  const dt = (s) => { const t = Date.parse(s); return isNaN(t) ? null : t; };
  const hij = (s) => { try { const h = D.market.gToHijri(s); return h ? h.replace('H', ' هـ') : ''; } catch (e) { return ''; } };
  const dateAr = (s) => { const h = hij(s); return T(s) + (h ? ' (' + h + ')' : ''); };
  const sarEn = (n) => 'SAR ' + Number(n).toLocaleString('en-US'); const sarAr = (n) => Number(n).toLocaleString('en-US') + ' ريال';
  const SRC = (k) => { const s = D.sources[k] || {}; return L(s.title || k, s.titleAr || s.title || k); };
  const join = (a, b, sepEn, sepAr) => L(a.en + (sepEn || ' ') + b.en, a.ar + (sepAr || sepEn || ' ') + b.ar);

  const obItem = (o) => ({ en: o.id + ' · ' + o.title, ar: o.id + ' · ' + T(o.title),
    metaEn: o.ref + ' · Owner: ' + o.owner + ' · Due: ' + o.deadline + ' · ' + o.status,
    metaAr: T(o.ref) + ' · المسؤول: ' + o.owner + ' · الموعد: ' + dateAr(o.deadline) + ' · ' + T(o.status),
    quote: cut(o.excerpt, 300), go: 'register', drawer: o.id });
  const groundItem = (g, st) => ({ en: 'Art. 76(1)(' + g.k + ') · ' + g.title, ar: T('Art. 76(1)(' + g.k + ')') + ' · ' + T(g.title),
    metaEn: (st ? 'Status: ' + st + ' · ' : '') + 'Owner: ' + g.owner, metaAr: (st ? 'الحالة: ' + T(st) + ' · ' : '') + 'المسؤول: ' + g.owner, quote: g.en, quoteAr: g.ar, go: 'art76' });
  const amlItem = (a) => ({ en: a.id + ' · ' + a.title, ar: a.id + ' · ' + T(a.title), metaEn: SRC(a.src).en + ', ' + a.art, metaAr: SRC(a.src).ar + '، ' + T(a.art), quote: cut(a.excerpt, 300), go: 'aml' });
  const pdItem = (p) => ({ en: p.id + ' · ' + p.title, ar: p.id + ' · ' + T(p.title), metaEn: SRC('pdpl').en + ', ' + p.art + ' · Owner: ' + p.owner + ' · ' + p.status, metaAr: SRC('pdpl').ar + '، ' + T(p.art) + ' · المسؤول: ' + p.owner + ' · ' + T(p.status), quote: cut(p.excerpt, 300), go: 'pdpl' });
  const docItem = (d, tab) => ({ en: d[0], ar: d[1] || d[0], metaEn: 'Regulations Library · ' + tab.en + (d[3] ? ' · ' + d[3] : ''), metaAr: 'مكتبة الأنظمة · ' + tab.ar + (d[3] ? ' · ' + d[3] : ''), go: 'library' });
  const frItem = (f) => ({ en: f.id + ' · ' + f.rule, ar: f.id + ' · ' + (f.ruleAr || f.rule), metaEn: f.table, metaAr: 'الجدول الثالث، لائحة مكافحة الاحتيال', quote: f.text, go: 'fraud' });
  const rtItem = (r) => ({ en: r.ref + ' · ' + r.name, ar: r.ref + ' · ' + T(r.name), metaEn: r.freq + ' · Due: ' + r.due + ' · Owner: ' + r.owner + ' · ' + r.status + ' · mock', metaAr: T(r.freq) + ' · الاستحقاق: ' + dateAr(r.due) + ' · المسؤول: ' + r.owner + ' · ' + T(r.status) + ' · تجريبي', go: 'returns' });
  const entItem = (e) => { const st = D.market.statusOf(e); const s = st && st.status ? st.status : ''; return { en: e.name + (e.legal && e.legal !== e.name ? ' · ' + e.legal : ''), ar: e.name + (e.legal && e.legal !== e.name ? ' · ' + e.legal : ''),
    metaEn: e.type + ' · Licence ' + (e.licence || '-') + ' · Expiry as printed: ' + (e.expiry || '-') + (s ? ' · ' + s : ''),
    metaAr: T(e.type) + ' · رقم الترخيص ' + (e.licence || '-') + ' · تاريخ الانتهاء كما ورد: ' + (e.expiry || '-') + (s ? ' · ' + T(s) : ''), go: 'counterparty' }; };

  let corpus = null; let idf = () => 1;
  const SYN = [['outsourc', 'تعهيد', 'استعان', 'خارجي'], ['breach', 'leak', 'تسرب', 'اختراق'], ['cyber', 'سيبراني', 'سيبرانيه'], ['complaint', 'شكوي', 'شكاوي'], ['commission', 'عموله', 'عمولات'], ['privacy', 'خصوصيه'], ['capital', 'راس', 'مال'], ['saudization', 'saudi', 'سعوده', 'توطين'], ['pep', 'politically', 'سياسي'], ['suspiciou', 'مشبوه', 'اشتباه'], ['record', 'سجلات', 'حفظ'], ['beneficial', 'مستفيد'], ['train', 'تدريب'], ['board', 'مجلس'], ['refund', 'استرداد'], ['advert', 'اعلان', 'تسويق'], ['price', 'quote', 'تسعير']];
  const expand = (qt) => { const o = qt.slice(); qt.forEach(x => SYN.forEach(g => { if (g.some(y => y === x || (x.length >= 4 && (y.indexOf(x) === 0 || x.indexOf(y) === 0)))) g.forEach(y => { const z = stem(y); if (o.indexOf(z) < 0) o.push(z); }); })); return o; };
  const build = () => { const c = []; const add = (kind, ref, title, body, make) => { const tt = toks(title); const bt = toks(body); const w = {}; bt.forEach(x => { w[x] = 1; }); tt.forEach(x => { w[x] = 3; }); c.push({ kind, ref, w, make }); };
    D.obligations.forEach(o => add('ob', o.id, o.title + ' ' + T(o.title), o.excerpt + ' ' + o.category + ' ' + T(o.category) + ' ' + (o.why || ''), (ctx) => obItem((ctx.obligations || []).find(x => x.id === o.id) || o)));
    D.art76.grounds.forEach(g => add('g76', g.k, g.title + ' ' + T(g.title), g.en + ' ' + g.ar, () => groundItem(g)));
    D.aml.forEach(a => add('aml', a.id, a.title + ' ' + T(a.title), a.excerpt + ' ' + (D.amlAreas[a.area] ? D.amlAreas[a.area].en + ' ' + D.amlAreas[a.area].ar : ''), () => amlItem(a)));
    D.pdpl.forEach(p => add('pdpl', p.id, p.title + ' ' + T(p.title), p.excerpt, () => pdItem(p)));
    D.fraudIndicators.forEach(f => add('fraud', f.id, f.rule + ' ' + (f.ruleAr || ''), f.text + ' ' + f.group, () => frItem(f)));
    D.returnsCal.forEach(r => add('ret', r.ref, r.name + ' ' + T(r.name), r.freq, () => rtItem(r)));
    D.library.tabs.forEach(tab => (tab.docs || []).forEach(d => add('doc', d[2], d[0] + ' ' + (d[1] || ''), '', () => docItem(d, tab))));
    const df = {}; c.forEach(d => Object.keys(d.w).forEach(x => { df[x] = (df[x] || 0) + 1; })); idf = (x) => Math.log(1 + c.length / (df[x] || c.length)); corpus = c; };
  const search = (q, ctx, kinds) => { if (!corpus) build(); const q0 = toks(q); if (!q0.length) return []; const qt = expand(q0);
    const res = []; corpus.forEach(d => { if (kinds && kinds.indexOf(d.kind) < 0) return; let s = 0; const keys = Object.keys(d.w);
      qt.forEach(x => { if (d.w[x]) s += d.w[x] * idf(x); else if (x.length >= 4 && d.kind !== 'doc') { const k = keys.find(y => y.length >= 4 && (y.indexOf(x) === 0 || x.indexOf(y) === 0)); if (k) s += d.w[k] * idf(k) * 0.6; } });
      if (s >= 4) res.push({ d, s: s * (d.kind === 'doc' ? 0.8 : 1) }); });
    res.sort((a, b) => b.s - a.s); return res; };
  const has = (n, re) => re.test(n);
  D.ask = (q, ctx) => { ctx = ctx || {}; const obs = ctx.obligations || D.obligations; const n = ' ' + norm(q).replace(/\s+/g, ' ').trim() + ' ';
    const out = (text, items, src, miss) => ({ en: text.en, ar: text.ar, items: items || [], srcEn: src ? src.en : '', srcAr: src ? src.ar : '', miss: !!miss });
    const mockEn = ' Owners, status and dates are mock.'; const mockAr = ' المسؤولون والحالات والمواعيد تجريبية.';
    if (!n.trim()) return out(D.assistant.hello);

    // 1. A specific reference
    const idm = String(q).toUpperCase().match(/\b(OB|AM|PD)-?\s?(\d{1,3})\b/);
    if (idm) { const id = idm[1] + '-' + (idm[1] === 'OB' ? idm[2].padStart(3, '0') : idm[2].padStart(2, '0'));
      const o = obs.find(x => x.id === id) || D.extractedNew.find(x => x.id === id); if (o) return out(L('Here is ' + id + '.', 'هذا هو ' + id + '.'), [obItem(o)], join(L('Source: ' + o.ref + '.', 'المصدر: ' + T(o.ref) + '.'), L(mockEn, mockAr), ''));
      const a = D.aml.find(x => x.id === id); if (a) return out(L('Here is ' + id + '.', 'هذا هو ' + id + '.'), [amlItem(a)], L('Source: ' + SRC(a.src).en + ', ' + a.art + '.', 'المصدر: ' + SRC(a.src).ar + '، ' + T(a.art) + '.'));
      const p = D.pdpl.find(x => x.id === id); if (p) return out(L('Here is ' + id + '.', 'هذا هو ' + id + '.'), [pdItem(p)], L('Source: ' + SRC('pdpl').en + ', ' + p.art + '.', 'المصدر: ' + SRC('pdpl').ar + '، ' + T(p.art) + '.'));
      return out(L('No item with the number ' + id + ' is loaded in this prototype.', 'لا يوجد بند بالرقم ' + id + ' في هذا النموذج.'), [], null, true); }

    const isCount = has(n, / how many | number of | count |كم |عدد /);
    // 2. Greeting or help
    if (has(n, /^ (hi|hello|hey|help|مرحبا|اهلا|السلام عليكم|مساعده) ?/) && toks(q).length <= 2) return out(D.assistant.hello);

    // 3. Pricing
    if (has(n, / pric| cost |سعر|اسعار|تكلف|تسعير/)) return out(L('Pricing, per completed output:', 'الأسعار، لكل مُخرج مكتمل:'),
      D.pricing.map(p => ({ en: p.item, ar: p.itemAr, metaEn: p.price + ' · ' + p.unit, metaAr: p.priceAr + ' · ' + p.unitAr, go: 'pricing' })), L('Source: Hawkmatech pricing.', 'المصدر: أسعار حوكمتك.'));

    // 4. AML penalty notices
    if (has(n, / fine| penalt|غرام|عقوب|تغرم/)) { const P = D.amlPenalties; const total = P.reduce((s, x) => s + (x.amount || 0), 0); const cnt = {}; P.forEach(x => (x.areas || []).forEach(a => { cnt[a] = (cnt[a] || 0) + 1; }));
      const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 5);
      return out(L(P.length + ' AML/CTF penalty notices published by the Insurance Authority are loaded, with fines totalling ' + sarEn(total) + '. The areas named most often:', 'عدد إعلانات غرامات مكافحة غسل الأموال وتمويل الإرهاب التي نشرتها هيئة التأمين والمحمّلة هنا: ' + P.length + '، بإجمالي ' + sarAr(total) + '. وأكثر المجالات ذكرًا فيها:'),
        top.map(a => ({ en: D.amlAreas[a].en, ar: D.amlAreas[a].ar, metaEn: cnt[a] + ' of ' + P.length + ' notices name this area', metaAr: 'ورد في ' + cnt[a] + ' من أصل ' + P.length, go: 'aml' })),
        L('Source: Insurance Authority news pages on ia.gov.sa, counted from the notice text. Firms are not named in the notices.', 'المصدر: صفحات الأخبار في موقع هيئة التأمين ia.gov.sa، والعدّ من نص الإعلانات. لا تُسمّى الشركات في الإعلانات.')); }

    // 5. Licence withdrawal grounds
    if (has(n, / withdraw| revok| 76 | dorman|سحب|الغا الترخيص/)) { const ev = ctx.ev || {};
      const G = D.art76.grounds; const hit = search(q, ctx, ['g76']); const pick = hit.length && hit[0].s >= 6 && !has(n, / what can | grounds |اسباب/) ? hit.slice(0, 3).map(h => G.find(g => g.k === h.d.ref)) : G;
      return out(pick.length === G.length ? L('Article 76(1) lists ' + G.length + ' grounds on which the licence can be withdrawn. Hawkmatech watches each one against company signals:', 'عدد أسباب سحب الترخيص في المادة 76(1): ' + G.length + '. وترصد حوكمتك كل سبب بمؤشرات من بيانات الشركة:') : L('The closest withdrawal grounds in Article 76(1):', 'أقرب أسباب سحب الترخيص في المادة 76(1):'),
        pick.map(g => groundItem(g, ev[g.k] && ev[g.k].status)), L('Source: ' + SRC('impl').en + ', Art. 76(1). Status is an early-warning signal from mock company data, not a legal assessment.', 'المصدر: ' + SRC('impl').ar + '، المادة 76(1). الحالة إنذار مبكر من بيانات تجريبية وليست تقييمًا قانونيًا.')); }

    // 6. Licensed entities
    const E = D.market.entities;
    if (has(n, / licen| register |مرخص|ترخيص|السجل|سجل /) || (isCount && has(n, / compan| entit| insurer| reinsurer| broker|شرك|جه|وسيط|وسطا/))) {
      const typeHit = D.market.types.find(t => { const a = toks(t + ' ' + T(t)); const b = toks(q); return a.some(x => b.indexOf(x) >= 0); });
      const nameT = toks(q).filter(x => /^[a-z0-9]/.test(x) && !/^(licen|register|compan|entit|valid|expir|statu|insurer|reinsurer|broker|counterpart|check|many|number)/.test(x));
      const found = nameT.length ? E.filter(e => { const w = toks(e.name + ' ' + (e.legal || '')); return nameT.every(x => w.indexOf(x) >= 0 || (x.length >= 4 && w.some(y => y.indexOf(x) === 0))); }) : [];
      const src = L('Source: ' + SRC('register').en + ', as published on ia.gov.sa. Confirm with the Authority before relying on it.', 'المصدر: ' + SRC('register').ar + ' كما نُشر في ia.gov.sa. تحقق من الهيئة قبل الاعتماد عليه.');
      if (found.length) return out(found.length === 1 ? L('Found in the published register:', 'موجودة في السجل المنشور:') : L(found.length + ' entries in the published register match:', 'عدد القيود المطابقة في السجل المنشور: ' + found.length), found.slice(0, 5).map(entItem), src);
      if (nameT.length && !isCount) return out(L('No entry in the published register matches that name. Names are loaded in English, as in the English register. A missing match is not proof that a company is unlicensed; confirm with the Authority.', 'لا يوجد قيد في السجل المنشور يطابق هذا الاسم. الأسماء محمّلة بالإنجليزية كما في السجل الإنجليزي. وعدم وجود تطابق ليس دليلًا على أن الشركة غير مرخّصة، فتحقق من الهيئة.'), [], src, true);
      if (isCount || typeHit) { const by = {}; E.forEach(e => { by[e.type] = (by[e.type] || 0) + 1; }); const types = typeHit ? [typeHit] : Object.keys(by).sort((a, b) => by[b] - by[a]);
        return out(L('The published register loaded here has ' + E.length + ' licensed entities.', 'عدد الجهات المرخّصة في السجل المنشور المحمّل هنا: ' + E.length + '.'), types.map(t => ({ en: t, ar: T(t), metaEn: String(by[t] || 0), metaAr: String(by[t] || 0), go: 'counterparty' })), src); } }

    // 7. Register status, gaps, deadlines, owners (obligation register)
    const open = obs.filter(o => o.status !== 'Compliant'); const srcReg = L('Source: obligation register, extracted from ' + SRC('rules').en + '.' + mockEn, 'المصدر: سجل الالتزامات، المستخرج من ' + SRC('rules').ar + '.' + mockAr);
    const regQ = has(n, / gap| missing |فجو|نواقص|ناقص/) || (!has(n, /due diligence/) && has(n, / due | deadline| upcoming| next |موعد|مواعيد|مستحق|قادم|قريب/));
    if (ctx.mode === 'reinsurer' && regQ) return out(L('The obligation register belongs to the insurer profile. In the reinsurer profile you can ask about a licensed company, the published register, AML fines, the regulations library or pricing.', 'سجل الالتزامات خاص بحساب شركة التأمين. في حساب شركة إعادة التأمين يمكنك السؤال عن شركة مرخّصة أو عن السجل المنشور أو غرامات مكافحة غسل الأموال أو مكتبة الأنظمة أو الأسعار.'), [], null, true);
    if (ctx.mode === 'licensed' && has(n, / gap| missing |فجو|نواقص|ناقص/)) { const g = D.pdpl.filter(x => x.status === 'Gap'); const m = D.amlMonitors.filter(x => x.status === 'Breach');
      return out(L('Open gaps for the licensed insurer: ' + g.length + ' in data protection and ' + m.length + ' AML monitors in breach.', 'الفجوات المفتوحة لشركة التأمين المرخّصة: في حماية البيانات الشخصية ' + g.length + '، ومؤشرات مكافحة غسل الأموال المخالِفة ' + m.length + '.'),
        g.map(pdItem).concat(m.map(x => ({ en: D.amlAreas[x.area].en, ar: D.amlAreas[x.area].ar, metaEn: x.signal, metaAr: x.signalAr || x.signal, go: 'aml' }))), L('Source: data protection and AML screens. Company signals, owners and status are mock.', 'المصدر: شاشتا حماية البيانات ومكافحة غسل الأموال. مؤشرات الشركة والمسؤولون والحالات تجريبية.')); }
    if (ctx.mode === 'licensed' && regQ) { const r = D.returnsCal.filter(x => x.status !== 'Submitted');
      return out(L(r.length + ' supervisory returns are not submitted yet:', 'عدد التقارير الرقابية التي لم تُقدَّم بعد: ' + r.length), r.slice(0, 6).map(rtItem), L('Source: returns calendar. Names, owners and dates are mock; no reporting instruction is loaded yet.', 'المصدر: تقويم التقارير الرقابية. الأسماء والمسؤولون والتواريخ تجريبية، ولم تُحمَّل تعليمات التقارير بعد.')); }
    if (has(n, / gap| missing |فجو|نواقص|ناقص/)) { const g = obs.filter(o => o.status === 'Gap'); const rk = { High: 0, Medium: 1, Low: 2 }; g.sort((a, b) => (rk[a.risk] - rk[b.risk]) || ((dt(a.deadline) || 0) - (dt(b.deadline) || 0)));
      return out(g.length ? L(g.length + ' obligations are marked as gaps. The highest risk first:', 'عدد الالتزامات المصنّفة كفجوات: ' + g.length + '. الأعلى خطورة أولًا:') : L('No obligation is marked as a gap.', 'لا يوجد التزام مصنّف كفجوة.'), g.slice(0, 5).map(obItem), srcReg); }
    if (has(n, / return| filing|تقارير رقابي|التقارير|تقرير رقابي/)) { const r = D.returnsCal.filter(x => x.status !== 'Submitted');
      return out(L(r.length + ' supervisory returns are not submitted yet:', 'عدد التقارير الرقابية التي لم تُقدَّم بعد: ' + r.length), r.slice(0, 6).map(rtItem), L('Source: returns calendar. Names, owners and dates are mock; no reporting instruction is loaded yet.', 'المصدر: تقويم التقارير الرقابية. الأسماء والمسؤولون والتواريخ تجريبية، ولم تُحمَّل تعليمات التقارير بعد.')); }
    if (!has(n, /due diligence/) && has(n, / due | deadline| upcoming| next |موعد|مواعيد|مستحق|قادم|قريب/)) { const now = dt(D.today) || Date.now(); const u = open.filter(o => dt(o.deadline) != null).sort((a, b) => dt(a.deadline) - dt(b.deadline)).slice(0, 5);
      return out(L('The next deadlines among obligations that are not yet compliant (today is ' + String(D.today).trim() + '):', 'أقرب المواعيد للالتزامات التي لم تُستوفَ بعد (اليوم ' + dateAr(String(D.today).trim()) + '):'),
        u.map(o => { const it = obItem(o); const d = Math.round((dt(o.deadline) - now) / 86400000); it.metaEn += d >= 0 ? ' · ' + d + ' days left' : ' · ' + (-d) + ' days late'; it.metaAr += d >= 0 ? ' · المتبقي بالأيام: ' + d : ' · التأخير بالأيام: ' + (-d); return it; }), srcReg); }
    const who = Object.keys(D.users).find(u => has(n, new RegExp(' ' + u.toLowerCase() + ' ')) || has(n, new RegExp(' ' + norm({ Rand: 'رند', Faisal: 'فيصل', Sara: 'ساره', Omar: 'عمر', Noura: 'نوره' }[u] || '~') + ' ')));
    if (who) { const mine = open.filter(o => o.owner === who).sort((a, b) => (dt(a.deadline) || 0) - (dt(b.deadline) || 0));
      return out(L(who + ' owns ' + obs.filter(o => o.owner === who).length + ' obligations, ' + mine.length + ' of them not yet compliant. The nearest deadlines:', 'عدد الالتزامات المسندة إلى ' + who + ': ' + obs.filter(o => o.owner === who).length + '، منها ' + mine.length + ' لم تُستوفَ بعد. أقرب المواعيد:'), mine.slice(0, 5).map(obItem), srcReg); }
    if (isCount || has(n, / status | summary | progress | readiness| overview |حاله|ملخص|جاهزي|وضع /)) { const c = (s) => obs.filter(o => o.status === s).length;
      return out(L('The register holds ' + obs.length + ' obligations: ' + c('Compliant') + ' compliant, ' + c('In progress') + ' in progress, ' + c('Gap') + ' gaps' + (c('Pending sign-off') ? ', ' + c('Pending sign-off') + ' pending sign-off' : '') + '. Also loaded: ' + D.art76.grounds.length + ' licence-withdrawal grounds, ' + D.aml.length + ' AML obligations, ' + D.pdpl.length + ' data protection obligations and ' + E.length + ' register entities.',
        'عدد الالتزامات في السجل: ' + obs.length + ' (' + T('Compliant') + ': ' + c('Compliant') + '، ' + T('In progress') + ': ' + c('In progress') + '، ' + T('Gap') + ': ' + c('Gap') + (c('Pending sign-off') ? '، ' + T('Pending sign-off') + ': ' + c('Pending sign-off') : '') + '). ومحمّل أيضًا: أسباب سحب الترخيص (' + D.art76.grounds.length + ')، والتزامات مكافحة غسل الأموال (' + D.aml.length + ')، والتزامات حماية البيانات الشخصية (' + D.pdpl.length + ')، والجهات في السجل المنشور (' + E.length + ').'), [], srcReg); }

    // 8. Search the loaded texts
    const kinds = has(n, / fraud|احتيال/) ? ['fraud'] : null;
    if (kinds) return out(L(D.fraudIndicators.length + ' published fraud indicators are checked. Each flag is for human review, not a fraud verdict:', 'عدد مؤشرات الاحتيال المنشورة التي تُفحص: ' + D.fraudIndicators.length + '. وكل حالة تُحال للمراجعة البشرية وليست حكمًا بوجود احتيال:'), D.fraudIndicators.slice(0, 6).map(frItem), L('Source: Table III, Anti Fraud Regulation (SAMA, 2008), as published on ia.gov.sa. The test for each indicator is Hawkmatech\'s design.', 'المصدر: الجدول الثالث من لائحة مكافحة الاحتيال (ساما، 2008) كما نُشرت في ia.gov.sa. والاختبار المطبق على كل مؤشر من تصميم حوكمتك.'));
    const res = search(q, ctx);
    if (res.length) { const top = res.filter(r => r.s >= res[0].s * 0.6).slice(0, 4);
      return out(L('The closest matches in the loaded rules. The quoted text is the official wording:', 'أقرب ما يطابق سؤالك في الأنظمة المحمّلة. والنص المقتبس هو النص الرسمي:'), top.map(r => r.d.make(ctx)),
        L('Source shown under each item. This is retrieval from loaded text, not an interpretation.', 'المصدر مذكور تحت كل بند. هذا استخراج من النص المحمّل وليس تفسيرًا له.')); }
    return out(L('I could not find that in the rules and data loaded in this prototype, so I will not guess. Try an article, an obligation number such as OB-007, or one of the questions below.', 'لم أجد ذلك في الأنظمة والبيانات المحمّلة في هذا النموذج، ولن أخمّن. جرّب رقم مادة أو رقم التزام مثل OB-007 أو أحد الأسئلة أدناه.'), [], null, true);
  };
})();
