import type { IncidentGuide } from '../../types/incident'

export const sextortionGuide: IncidentGuide = {
  id: 'sextortion',
  slug: 'sextortion',
  shortTitle: 'Sextortion & Blackmail',
  title: 'Sextortion and Online Blackmail',
  cardDescription:
    'Video call scams, fabricated/real compromising media used to extort money, or threats to message your contacts.',
  severity: 'critical',
  urgentBanner: {
    headline: 'Stop communicating and NEVER pay money. Paying increases demands.',
    subtext:
      'Whether the threat involves a recorded video call, real photos, or morphed images, cutting contact and preserving demand evidence is the fastest way to break leverage.',
  },
  triageQuestions: [
    {
      id: 'scenario',
      question: 'What kind of blackmail are you facing?',
      options: [
        { value: 'video-call-scam', label: 'Strangers recorded a WhatsApp/Instagram video call and demand money' },
        { value: 'known-person', label: 'Someone I know is threatening to leak photos/chats' },
        { value: 'paid-already', label: 'I already paid money and they are asking for more' },
      ],
    },
    {
      id: 'age',
      question: 'Is the targeted person under 18?',
      options: [
        { value: 'adult', label: '18 or older' },
        { value: 'minor', label: 'Under 18' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'sex-paid-already',
      appliesWhen: { scenario: ['paid-already'] },
      tone: 'critical',
      title: 'Already Paid? Report Financial Extortion on 1930 Immediately',
      summary:
        'Do not send another rupee. Because money was transferred, treat the payment trail as financial cybercrime too: call 1930 with your UTR/transaction IDs right away and stop replying.',
      highlightedActionIds: ['sex-call-1930'],
      highlightedChannelIds: ['cybercrime-portal-sex'],
    },
    {
      id: 'sex-minor',
      appliesWhen: { age: ['minor'] },
      tone: 'critical',
      title: 'Under 18 Protection: Call 1098 & Use Take It Down',
      summary:
        'If the victim is under 18, involve a trusted parent/guardian, call Child Helpline 1098 (24x7), and use Take It Down (takeitdown.ncmec.org) if explicit media exists on a device.',
      highlightedChannelIds: ['takeitdown-sex'],
    },
  ],
  doNow: [
    {
      id: 'sex-stop-paying',
      title: 'Do NOT pay, send gift cards, or comply with further demands',
      instruction:
        'Extortionists rarely delete material after payment; paying confirms you can be pressured for larger amounts. Stop replying immediately.',
      warning: 'Ignore threats claiming "police/YouTube/cyber cell" will arrest you unless you pay a "deletion fee"—that is a classic follow-up scam.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'block-mute-no-reply',
    },
    {
      id: 'sex-capture-proof',
      title: 'Screenshot threats, payment demands, and caller details before blocking',
      instruction:
        'Capture screenshots showing the blackmailer’s phone number, profile URL, UPI ID/QR code or bank account they asked you to pay into, and their threat messages.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'capture-evidence-safely',
    },
    {
      id: 'sex-call-1930',
      title: 'If you already transferred money, call 1930 immediately',
      instruction:
        'Dial 1930 with the UPI Transaction ID / UTR and recipient account details so cybercrime operators can log a financial trail freeze request.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'cybercrime-portal',
      howToId: 'financial-call-1930-portal',
      appliesWhen: { scenario: ['paid-already'] },
    },
    {
      id: 'sex-hide-contacts',
      title: 'Deactivate or lock down social profiles so they cannot harvest your friend list',
      instruction:
        'Set Instagram/Facebook accounts to Private, hide your followers/following list (or temporarily deactivate Instagram/Facebook), and change WhatsApp privacy settings (Profile Photo, About, Groups) to "My Contacts" or "Nobody".',
      kind: 'safety-guidance',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'sex-block',
      title: 'Report and block the blackmailer on the platform',
      instruction:
        'After saving evidence, report the account/chat for Harassment/Blackmail/Extortion and block them on every channel they used.',
      kind: 'official-procedure',
      sourceId: 'whatsapp-faq',
      howToId: 'platform-reporting-abuse',
    },
  ],
  evidenceGlobalWarning:
    'Save threats, payment demands, and perpetrator identifiers—never forward or upload explicit recordings/images.',
  evidenceChecklist: [
    {
      id: 'sex-ev-demands',
      label: 'Screenshots of extortion messages, call logs, and demand amounts',
      detail: 'Capture the messages demanding money or threatening to share media with contacts/family.',
      whyItMatters: 'Establishes criminal intimidation and extortion.',
    },
    {
      id: 'sex-ev-payment-dest',
      label: 'Blackmailer’s UPI ID, QR code screenshot, bank account, or wallet number',
      detail: 'Even if you did not pay, save the payment handle they sent you.',
      whyItMatters: 'Payment handles and bank accounts are strong investigative leads for cyber police.',
    },
    {
      id: 'sex-ev-paid-utr',
      label: 'UTR / Transaction IDs (if any money was paid)',
      detail: 'Save full transaction receipts and bank SMS alerts for every payment made.',
      whyItMatters: 'Required by 1930 and police to trace and freeze recipient accounts.',
      appliesWhen: { scenario: ['paid-already'] },
    },
    {
      id: 'sex-ev-ids',
      label: 'Profile URLs, usernames, and phone numbers',
      detail: 'Record exact handles across WhatsApp, Instagram, Facebook, Telegram, or dating apps.',
      whyItMatters: 'Helps telecom and platform authorities link accounts.',
    },
  ],
  relevantHelplineIds: ['1930', '112', '181', '1098', '14416'],
  reportingChannels: [
    {
      id: 'cybercrime-portal-sex',
      name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
      category: 'government',
      isPrimary: true,
      url: 'https://cybercrime.gov.in/',
      phone: '1930',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'Report sextortion and online blackmail under Women/Children cybercrime (includes anonymous reporting option) or Other Cyber Crime / Financial Fraud (if money was paid).',
      prepareBeforeReporting: [
        'Screenshots of threat chats and the blackmailer’s phone number / profile URL.',
        'Recipient UPI ID/QR code and UTR numbers (if paid).',
      ],
      submissionSteps: [
        'If money was paid, call 1930 first.',
        'Go to cybercrime.gov.in and choose the appropriate category ("Women/Children Related Crime" or "Financial Fraud / Other Cyber Crime").',
        'Upload threat screenshots and payment proof, then save the Acknowledgement Number.',
      ],
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'sanchar-saathi-sex',
      name: 'Sanchar Saathi — Chakshu (Report Blackmail Phone Numbers)',
      category: 'government',
      url: 'https://sancharsaathi.gov.in/',
      jurisdictionLabel: 'Department of Telecommunications (DoT), Govt. of India',
      description: 'Report Indian mobile numbers or WhatsApp numbers used for sextortion calls/messages.',
      prepareBeforeReporting: ['Caller phone number, date/time, and screenshot of the threat message.'],
      submissionSteps: [
        'Open sancharsaathi.gov.in -> Chakshu.',
        'Submit the offending mobile number and threat screenshot.',
      ],
      sourceId: 'sanchar-saathi-chakshu',
    },
    {
      id: 'whatsapp-sex',
      name: 'WhatsApp / Instagram / Facebook In-App Reporting',
      category: 'platform',
      url: 'https://faq.whatsapp.com/',
      jurisdictionLabel: 'Meta / WhatsApp Official Support',
      description: 'Report extortionist accounts inside WhatsApp, Instagram, or Facebook to get their accounts banned.',
      prepareBeforeReporting: ['Screenshots saved locally before reporting and blocking.'],
      submissionSteps: [
        'WhatsApp: Open chat -> contact info -> Report and Block.',
        'Instagram/Facebook: Profile -> (...) -> Report -> Harassment/Blackmail or Nudity.',
      ],
      sourceId: 'whatsapp-faq',
    },
    {
      id: 'takeitdown-sex',
      name: 'Take It Down (if targeted person is under 18)',
      category: 'support',
      url: 'https://takeitdown.ncmec.org/',
      jurisdictionLabel: 'International Non-Profit (NCMEC)',
      description: 'Creates a local hash of explicit media involving minors so participating platforms can block uploads.',
      eligibility: 'For minors under 18 (or media created under 18).',
      prepareBeforeReporting: ['Device containing the image/video (never upload the media itself).'],
      submissionSteps: ['Visit takeitdown.ncmec.org and follow local hash submission steps, paired with calling 1098.'],
      sourceId: 'take-it-down',
      appliesWhen: { age: ['minor'] },
    },
  ],
  fallbackRoutes: [
    {
      id: 'sex-fb-new-numbers',
      failureConditionLabel: 'Blackmailer keeps messaging from new phone numbers or fake accounts',
      failureSummary: 'You blocked them, but they switch numbers or create new profiles to threaten you.',
      primaryChannelRef: 'In-app block and report',
      primaryAction: 'Blocked and reported the first account',
      alternativeRouteTitle: 'Go silent on unknown callers/messages and lock profile visibility',
      alternativeSteps: [
        'Enable WhatsApp -> Settings -> Privacy -> Calls -> "Silence Unknown Callers" and set Groups to "My Contacts".',
        'Temporarily deactivate Instagram/Facebook (or switch to Private with Message Requests disabled) for 1–2 weeks.',
        'Screenshot each new number/account without replying, then report via Chakshu (sancharsaathi.gov.in).',
      ],
      alternativeUrl: 'https://sancharsaathi.gov.in/',
      escalationRouteTitle: 'Submit additional numbers under your cybercrime complaint',
      escalationSteps: [
        'Add the new numbers and screenshots to your local police / cyber cell file using your cybercrime.gov.in Acknowledgement Number.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: ['New phone numbers/handles', 'Screenshots showing repeated threats', 'Original Acknowledgement Number'],
      followUpInstructions: ['Warn close contacts briefly if needed: "Someone is running a scam/fake video account targeting me—please block and do not open links."'],
      caveat: 'Blocking stops individual accounts, while reducing visibility removes the blackmailer’s reach.',
      sourceId: 'sanchar-saathi-chakshu',
    },
    {
      id: 'sex-fb-no-police-action',
      failureConditionLabel: 'No response from cybercrime portal or overwhelmed by panic',
      failureSummary: 'Your online complaint shows pending status or you fear social fallout.',
      primaryChannelRef: 'cybercrime.gov.in',
      primaryAction: 'Submitted online sextortion complaint',
      alternativeRouteTitle: 'Use confidential crisis support & visit Cyber Cell with Acknowledgement Number',
      alternativeSteps: [
        'Call Tele-MANAS (14416, 24x7 toll-free) for immediate, confidential mental health support—sextortion causes intense panic, and you do not have to handle it alone.',
        'If you are a woman, call 181 or 14490 (NCW) or file at ncwapps.nic.in.',
        'If under 18, call 1098 (Child Helpline) immediately.',
      ],
      alternativePhone: '14416',
      escalationRouteTitle: 'Visit District Cyber Crime Police Station / Superintendent of Police',
      escalationSteps: [
        'Carry your printed Acknowledgement Number and demand/UPI screenshots directly to the District Cyber Crime Cell.',
      ],
      requiredEvidence: ['Acknowledgement Number', 'Threat screenshots', 'Suspect phone/UPI details'],
      followUpInstructions: ['Keep a printed copy of your complaint receipt in case scammers send fake "cyber police" threat calls.'],
      caveat: 'Automated video-call extortion rings often bluff about sending videos to all contacts; never pay out of panic.',
      sourceId: 'tele-manas',
    },
  ],
  secureYourself: [
    {
      id: 'sex-sec-whatsapp',
      domain: 'privacy',
      title: 'Turn on WhatsApp "Silence Unknown Callers" and Two-Step Verification',
      instruction:
        'Go to WhatsApp -> Settings -> Privacy -> Calls -> Silence Unknown Callers, and enable Settings -> Account -> Two-step verification.',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'sex-sec-social',
      domain: 'privacy',
      title: 'Hide followers/friends list and restrict who can tag or message you',
      instruction:
        'On Facebook, set Friends List visibility to "Only Me." On Instagram, switch to Private and disable Message Requests from non-followers.',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'sex-sec-fake-police',
      domain: 'financial',
      title: 'Watch out for "fake police / YouTube takedown" follow-up calls',
      instruction:
        'Scam rings often call victims pretending to be Delhi/Mumbai Cyber Police or YouTube staff asking for money to "delete the video." Real police never demand money over phone/UPI.',
      howToId: 'avoid-recovery-fake-police-scams',
    },
  ],
  nextSteps: [
    {
      id: 'sex-next-track',
      phase: 'complaint-tracking',
      title: 'Track your cybercrime.gov.in Acknowledgement Number',
      instruction: 'Check case assignment on cybercrime.gov.in and cooperate with the assigned Cyber Cell if needed.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'sex-next-support',
      phase: 'long-term-protection',
      title: 'Use StopNCII (18+) or Take It Down (under 18) if you hold any shared media',
      instruction:
        'If real private images exist on your device and you worry they might be uploaded later, generate a preventive hash at stopncii.org (18+) or takeitdown.ncmec.org (under 18).',
      sourceId: 'stopncii',
    },
  ],
  sourceIds: ['cybercrime-portal', 'sanchar-saathi-chakshu', 'whatsapp-faq', 'stopncii', 'take-it-down', 'tele-manas', 'ncw-crms'],
  lastReviewed: '2026-12-12',
}
