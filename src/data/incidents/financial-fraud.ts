import type { IncidentGuide } from '../../types/incident'

export const financialFraudGuide: IncidentGuide = {
  id: 'financial-fraud',
  slug: 'financial-fraud',
  shortTitle: 'UPI & Banking Fraud',
  title: 'UPI, Banking and Financial Cyber Fraud',
  cardDescription:
    'Unauthorized UPI debits, phishing links, fake KYC/courier scams, card fraud, or fraudulent investment/task apps.',
  severity: 'critical',
  urgentBanner: {
    headline: 'Minutes matter: Call 1930 and contact your bank’s verified fraud helpline immediately.',
    subtext:
      'Prompt reporting helps law enforcement and banks attempt to freeze funds in transit—though recovery cannot be guaranteed.',
  },
  triageQuestions: [
    {
      id: 'method',
      question: 'How did the transaction or scam happen?',
      helperText: 'Highlights bank/card blocking vs. UPI/remote-access app steps.',
      options: [
        { value: 'upi-bank', label: 'UPI / NetBanking / Bank Transfer' },
        { value: 'card', label: 'Credit / Debit Card Unauthorized Charge' },
        { value: 'remote-app', label: 'Installed a screen-sharing / APK app or clicked a link' },
        { value: 'scam-call', label: 'Fraud call/SMS before any money was lost' },
      ],
    },
    {
      id: 'bankResponded',
      question: 'Have you already reported this to your bank?',
      options: [
        { value: 'no', label: 'Not yet' },
        { value: 'yes-waiting', label: 'Yes, waiting or dispute was rejected' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'ff-remote-app',
      appliesWhen: { method: ['remote-app'] },
      tone: 'critical',
      title: 'Disconnect Internet & Remove Screen-Sharing / Unknown Apps Immediately',
      summary:
        'If you installed AnyDesk, TeamViewer, QuickSupport, or an unknown .apk file sent over WhatsApp/SMS, turn off mobile data/Wi-Fi right away and call 1930 and your bank from a DIFFERENT phone.',
      highlightedActionIds: ['ff-disconnect-device'],
    },
    {
      id: 'ff-scam-no-loss',
      appliesWhen: { method: ['scam-call'] },
      tone: 'info',
      title: 'No Money Lost Yet? Report via Chakshu on Sanchar Saathi',
      summary:
        'If you received a fake KYC, digital arrest, or impersonation call/SMS without losing money, report the number/message via Chakshu at sancharsaathi.gov.in to help block the fraudster’s telecom line.',
      highlightedChannelIds: ['sanchar-saathi-channel'],
    },
    {
      id: 'ff-bank-escalation',
      appliesWhen: { bankResponded: ['yes-waiting'] },
      tone: 'warning',
      title: 'Bank Escalation Path (RBI Integrated Ombudsman)',
      summary:
        'Ensure you have a written bank complaint reference number. If your bank rejects your unauthorized-transaction claim or fails to respond within 30 days, escalate free of cost on cms.rbi.org.in.',
      highlightedChannelIds: ['rbi-cms-channel'],
    },
  ],
  doNow: [
    {
      id: 'ff-call-1930',
      title: 'Call 1930 (National Cyber Crime Helpline) immediately',
      instruction:
        'Dial 1930 (24x7 across India) and keep your Transaction ID / UTR number, exact amount, date/time, and your bank account details ready so operators can log a financial freeze ticket.',
      warning: 'Do not search Google for customer care numbers—fraudsters run fake helpline ads. Only call 1930 or the number printed on the back of your card/official bank app.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'cybercrime-portal',
      howToId: 'financial-call-1930-portal',
    },
    {
      id: 'ff-contact-bank',
      title: 'Notify your bank via its official app or verified helpline to freeze/block',
      instruction:
        'Report the unauthorized transaction to your bank immediately via its official banking app, branch, or the toll-free number printed on your physical debit/credit card or passbook. Ask for a written Complaint / SR Reference Number.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'rbi-cms',
      howToId: 'financial-card-upi-lock',
    },
    {
      id: 'ff-disconnect-device',
      title: 'If you clicked a malicious link or installed an unknown app, isolate your phone',
      instruction:
        'Turn off Wi-Fi and mobile data, uninstall unknown APKs or remote-control apps (like AnyDesk/QuickSupport), and use a separate clean device to call your bank and file reports.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'remove-remote-apps-apk',
      appliesWhen: { method: ['remote-app'] },
    },
    {
      id: 'ff-file-portal',
      title: 'Submit the formal complaint on cybercrime.gov.in',
      instruction:
        'Go to cybercrime.gov.in and file under Financial Fraud. Even if you already called 1930, complete the online submission (or confirm the generated ticket) and save the Acknowledgement Number.',
      kind: 'official-procedure',
      sourceId: 'cybercrime-portal',
      howToId: 'financial-call-1930-portal',
    },
  ],
  evidenceGlobalWarning:
    'Never share your UPI PIN, ATM PIN, CVV, or bank OTP with anyone claiming to be police, cybercrime staff, RBI, or bank refund support.',
  evidenceChecklist: [
    {
      id: 'ff-ev-utr',
      label: '12-digit UTR / UPI Transaction ID / Bank Reference Numbers',
      detail: 'Copy every transaction ID, date, exact timestamp, and exact rupee amount from your UPI app or bank statement.',
      whyItMatters: 'Mandatory for 1930 fund-tracing and bank chargeback/dispute processing.',
    },
    {
      id: 'ff-ev-beneficiary',
      label: 'Recipient UPI ID, bank account number, or merchant name',
      detail: 'Note the beneficiary VPA (e.g., name@bank), account number, or wallet handle where money went.',
      whyItMatters: 'Allows cyber police and receiving banks to flag and freeze recipient accounts.',
    },
    {
      id: 'ff-ev-sms',
      label: 'Bank debit SMS alerts, emails, and mini-statement PDF',
      detail: 'Screenshot SMS debit alerts and download your official bank account statement showing the debits.',
      whyItMatters: 'Proof of exact unauthorized/fraudulent debits for police and RBI Ombudsman escalation.',
    },
    {
      id: 'ff-ev-comms',
      label: 'Fraudster phone numbers, WhatsApp chats, phishing URLs, or APK names',
      detail: 'Screenshot call logs, fraudulent messages, fake website links, or QR codes used in the scam.',
      whyItMatters: 'Helps investigators trace telecom numbers and scam infrastructure.',
    },
    {
      id: 'ff-ev-refs',
      label: '1930 / cybercrime.gov.in Acknowledgement Number & Bank Complaint Reference',
      detail: 'Record both your cybercrime acknowledgement number and your bank’s complaint/SR number with the exact date/time filed.',
      whyItMatters: 'Required by RBI rules to prove prompt bank reporting and to escalate to the RBI Ombudsman after 30 days.',
    },
  ],
  relevantHelplineIds: ['1930', '14448', '112'],
  reportingChannels: [
    {
      id: 'helpline-1930-channel',
      name: 'National Cyber Crime Financial Fraud Helpline (1930) & Portal',
      category: 'government',
      isPrimary: true,
      url: 'https://cybercrime.gov.in/',
      phone: '1930',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'Primary emergency financial fraud response mechanism in India. Logs the transaction trail across banks/payment gateways to attempt blocking stolen funds before withdrawal.',
      prepareBeforeReporting: [
        'Your bank name, account number (or masked card/UPI ID), and registered mobile number.',
        'Exact date, time, amount, and 12-digit UTR / Transaction Reference ID for each debit.',
        'Recipient UPI ID / account details if visible in your transaction history.',
      ],
      submissionSteps: [
        'Dial 1930 immediately (24x7).',
        'Also open cybercrime.gov.in -> "File a Complaint" -> "Online Financial Fraud" to upload screenshots and bank statements.',
        'Save the Acknowledgement Number generated upon submission.',
      ],
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'bank-official-channel',
      name: 'Your Bank / Card Issuer / UPI App Official Grievance Channel',
      category: 'financial',
      isPrimary: true,
      jurisdictionLabel: 'RBI-Regulated Bank / Payment Provider',
      description:
        'Contact your bank’s official fraud desk (via your official mobile banking app, branch visit, or number on the back of your card) to block compromised credentials and register a formal dispute.',
      eligibility: 'Mandatory first step before any RBI Ombudsman escalation.',
      prepareBeforeReporting: [
        'Transaction IDs / UTRs and exact timestamps.',
        '1930 / cybercrime.gov.in Acknowledgement Number (share a copy if requested).',
      ],
      submissionSteps: [
        'Temporarily freeze your debit/credit card, UPI ID, or net banking if compromised.',
        'File a formal unauthorized transaction / fraud dispute and demand a written Complaint / Ticket Reference Number.',
        'Email your bank’s Principal Nodal Officer if branch/phone support refuses to register your dispute.',
      ],
      sourceId: 'rbi-cms',
    },
    {
      id: 'rbi-cms-channel',
      name: 'RBI Complaint Management System (Integrated Ombudsman)',
      category: 'financial',
      url: 'https://cms.rbi.org.in/',
      phone: '14448',
      jurisdictionLabel: 'Reserve Bank of India',
      description:
        'Free official escalation portal if your bank/wallet provider rejects your refund/dispute claim, gives an unsatisfactory reply, or fails to respond within 30 days.',
      eligibility:
        'You MUST complain to your bank first. Eligible if the bank rejects your complaint or 30 days pass without resolution (file within 90 days of bank reply/30-day expiry).',
      prepareBeforeReporting: [
        'Copy of initial complaint filed with your bank and its Complaint Reference Number.',
        'Bank’s rejection letter or email response (if received).',
        'Copy of your cybercrime.gov.in Acknowledgement Number and transaction proofs.',
      ],
      submissionSteps: [
        'Open cms.rbi.org.in and choose "File a Complaint" against your Regulated Entity (bank/wallet).',
        'Verify via mobile OTP and enter transaction details and bank deficiency summary.',
        'Upload your bank complaint proof and cybercrime acknowledgement, then save the CMS Registration Number.',
      ],
      sourceId: 'rbi-cms',
    },
    {
      id: 'sanchar-saathi-channel',
      name: 'Sanchar Saathi — Chakshu (Suspected Fraud Calls / SMS / WhatsApp)',
      category: 'government',
      url: 'https://sancharsaathi.gov.in/',
      jurisdictionLabel: 'Department of Telecommunications (DoT), Govt. of India',
      description:
        'Report scam calls, fake KYC SMS, or impersonation WhatsApp messages to DoT so fraudulent telecom connections can be blocked.',
      eligibility: 'Use alongside 1930 (if money lost) or as primary report if you spotted the scam before losing money.',
      prepareBeforeReporting: ['Caller phone number/header, date/time, and screenshot of the scam SMS/WhatsApp message.'],
      submissionSteps: [
        'Open sancharsaathi.gov.in and navigate to Citizen Centric Services -> "Chakshu - Report Suspected Fraud Communications".',
        'Enter the scam category, phone number, timestamp, and upload the screenshot.',
      ],
      sourceId: 'sanchar-saathi-chakshu',
    },
  ],
  fallbackRoutes: [
    {
      id: 'ff-fb-1930-busy',
      failureConditionLabel: '1930 helpline does not connect or drops',
      failureSummary: 'The 1930 line is busy, unreachable, or disconnects mid-call.',
      primaryChannelRef: '1930 Helpline',
      primaryAction: 'Attempted to call 1930 for urgent fraud reporting',
      alternativeRouteTitle: 'Submit directly on cybercrime.gov.in AND block via your bank immediately',
      alternativeSteps: [
        'Do not wait on redialing 1930 alone—open cybercrime.gov.in immediately and submit the "Online Financial Fraud" form online.',
        'Simultaneously call your bank’s official card/fraud block number (on the back of your card or inside your banking app) or freeze your account/UPI via the official app.',
        'Use the UPI app’s built-in "Report Fraud / Raise Dispute" option on the exact transaction.',
      ],
      alternativeUrl: 'https://cybercrime.gov.in/',
      escalationRouteTitle: 'Visit your local Cyber Crime Police Station / Bank Branch in person',
      escalationSteps: [
        'Take printed transaction statements and UTRs directly to your bank branch (get a stamped acknowledgement) and your local Cyber Crime Police Station.',
      ],
      requiredEvidence: ['12-digit UTR / Transaction IDs', 'Bank statement/SMS alerts', 'Suspect UPI ID / phone number'],
      followUpInstructions: ['Retry 1930 once to link or verify your cybercrime.gov.in Acknowledgement Number if needed.'],
      caveat: 'Prompt reporting improves the chance of blocking funds in transit, but neither 1930 nor your bank can guarantee full recovery if funds were already withdrawn.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'ff-fb-bank-unresponsive',
      failureConditionLabel: 'Bank ignores dispute or rejects liability claim',
      failureSummary: 'Your bank did not respond within 30 days, closed the ticket without explanation, or denied your claim.',
      primaryChannelRef: 'Bank Official Grievance Channel',
      primaryAction: 'Filed fraud complaint with bank/wallet provider',
      alternativeRouteTitle: 'Escalate to Bank’s Principal Nodal Officer first (if rejected at branch/support)',
      alternativeSteps: [
        'Find your bank’s official Principal Nodal Officer email/grievance desk on the bank’s official .co.in / .com domain.',
        'Send a concise written escalation citing your original Bank Complaint Reference Number, exact UTRs, and your cybercrime.gov.in Acknowledgement Number.',
      ],
      escalationRouteTitle: 'File a free complaint on RBI CMS (cms.rbi.org.in)',
      escalationSteps: [
        'If you receive an unsatisfactory final reply OR 30 days pass since your bank complaint with no resolution, file a complaint at https://cms.rbi.org.in/.',
        'Attach your initial bank complaint copy, bank response (if any), and your cybercrime.gov.in Acknowledgement Number.',
        'For technical portal help on working days, call RBI’s Contact Centre at 14448.',
      ],
      escalationUrl: 'https://cms.rbi.org.in/',
      requiredEvidence: [
        'Initial bank complaint copy & reference number',
        'Bank rejection letter or proof 30 days elapsed',
        'cybercrime.gov.in Acknowledgement Number',
        'Bank statement showing unauthorized debit',
      ],
      followUpInstructions: [
        'Track your CMS Registration Number directly on cms.rbi.org.in.',
        'Respond promptly if the Ombudsman requests additional documents.',
      ],
      caveat: 'The RBI Ombudsman examines bank service deficiency and liability rules; it does not directly arrest fraudsters or guarantee recovery when credentials/OTPs were voluntarily shared.',
      sourceId: 'rbi-cms',
    },
    {
      id: 'ff-fb-portal-down',
      failureConditionLabel: 'cybercrime.gov.in website is unavailable',
      failureSummary: 'The national cybercrime portal is down or failing to submit.',
      primaryChannelRef: 'cybercrime.gov.in',
      primaryAction: 'Attempted to file financial fraud complaint online',
      alternativeRouteTitle: 'Use 1930 + physical Cyber Police Station + bank branch written notice',
      alternativeSteps: [
        'Call 1930 to log the financial fraud ticket by phone.',
        'Submit a written complaint at your local Cyber Crime Police Station or nearest police station and collect a stamped receipt / FIR or GD entry number.',
        'Deliver a signed copy of the dispute to your home bank branch and request a stamped acknowledgement.',
      ],
      alternativePhone: '1930',
      escalationRouteTitle: 'Retry cybercrime.gov.in later and update your bank with the digital number',
      escalationSteps: ['Once cybercrime.gov.in is reachable, file or verify your digital complaint and email the Acknowledgement Number to your bank’s dispute desk.'],
      requiredEvidence: ['Printed UTR / transaction summary', 'ID proof', 'Stamped bank dispute letter'],
      followUpInstructions: ['Keep all stamped paper receipts safely in case you need to escalate to the RBI Ombudsman after 30 days.'],
      caveat: 'CYBERSHIELD cannot file bank disputes or freeze accounts on your behalf.',
      sourceId: 'cybercrime-portal',
    },
  ],
  secureYourself: [
    {
      id: 'ff-sec-cards',
      domain: 'financial',
      title: 'Block compromised cards, disable international/online limits, and reset UPI PIN',
      instruction:
        'Temporarily block affected debit/credit cards, set UPI/card transaction limits low inside your banking app, and change your UPI PIN and net-banking password from a clean device.',
      howToId: 'financial-card-upi-lock',
    },
    {
      id: 'ff-sec-device',
      domain: 'device',
      title: 'Remove unknown APKs, remote-access apps, and suspicious browser extensions',
      instruction:
        'Uninstall AnyDesk, TeamViewer, QuickSupport, or any APK installed outside Google Play / App Store. Run a full device security scan or factory-reset the device (after backing up safe photos/contacts) if malware is suspected.',
      howToId: 'remove-remote-apps-apk',
    },
    {
      id: 'ff-sec-sim',
      domain: 'account',
      title: 'Check for unauthorized SIMs or call forwarding',
      instruction:
        'Check your mobile connections on Sanchar Saathi (TAFCOP) if you suspect SIM-swap or unauthorized numbers issued in your name, and disable any unknown call-forwarding rules.',
      howToId: 'check-sim-call-forwarding',
    },
    {
      id: 'ff-sec-refund-scam',
      domain: 'financial',
      title: 'Beware of "recovery agents" and fake refund calls',
      instruction:
        'Fraudsters often target victims a second time claiming they can recover lost money for a fee or by scanning a "refund QR code." Never pay anyone or enter a PIN to receive money.',
      howToId: 'avoid-recovery-fake-police-scams',
    },
  ],
  nextSteps: [
    {
      id: 'ff-next-freeze',
      phase: 'immediate-followup',
      title: 'Monitor your 1930 / cybercrime.gov.in status for lien/hold updates',
      instruction:
        'Check your complaint status on cybercrime.gov.in. If funds were put on hold (lien marked) in a recipient account, your Investigating Officer will instruct you on the court/police release procedure.',
      referenceTip: 'Keep your 1930 Ticket ID, cybercrime.gov.in Acknowledgement Number, and Bank SR Number together.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'ff-next-30day',
      phase: 'escalation',
      title: 'Track the 30-day bank resolution clock for RBI CMS',
      instruction:
        'Mark the exact date you lodged your formal complaint with your bank. If unresolved after 30 days (or rejected earlier), escalate to cms.rbi.org.in within 90 days.',
      sourceId: 'rbi-cms',
    },
    {
      id: 'ff-next-credit',
      phase: 'long-term-protection',
      title: 'Check credit reports if Aadhaar/PAN/KYC details were shared',
      instruction:
        'If you shared PAN, Aadhaar, or selfie KYC during a loan/job/investment scam, monitor your credit report periodically for unauthorized loan inquiries and report any fraudulent loan immediately.',
    },
  ],
  sourceIds: ['cybercrime-portal', 'rbi-cms', 'sanchar-saathi-chakshu'],
  lastReviewed: '2026-12-12',
}
