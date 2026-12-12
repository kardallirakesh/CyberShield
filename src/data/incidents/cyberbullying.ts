import type { IncidentGuide } from '../../types/incident'

export const cyberbullyingGuide: IncidentGuide = {
  id: 'cyberbullying',
  slug: 'cyberbullying',
  shortTitle: 'Cyberbullying & Harassment',
  title: 'Cyberbullying and Online Harassment',
  cardDescription:
    'Abusive messages, coordinated trolling, defamation, hate campaigns, doxxing, or workplace/school online bullying.',
  severity: 'high',
  urgentBanner: {
    headline: 'Do not engage or argue with harassers—save proof first, then mute/block and report.',
    subtext:
      'Engaging feeds coordinated harassment. Preserve URLs and screenshots calmly, restrict incoming contact, and escalate threats or doxxing immediately.',
  },
  triageQuestions: [
    {
      id: 'doxxingOrThreat',
      question: 'Did the harasser share your home address/phone (doxxing) or threaten physical harm?',
      options: [
        { value: 'no', label: 'Abusive messages / trolling only' },
        { value: 'yes', label: 'Yes — personal address/phone leaked or physical threat made' },
      ],
    },
    {
      id: 'age',
      question: 'Is the person being targeted under 18 (school/college minor)?',
      options: [
        { value: 'adult', label: '18 or older' },
        { value: 'minor', label: 'Under 18' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'cb-doxx',
      appliesWhen: { doxxingOrThreat: ['yes'] },
      tone: 'critical',
      title: 'Physical Threat or Doxxing Detected',
      summary:
        'If anyone threatens physical violence or publishes your home address/phone number, call 112 if you feel unsafe, screenshot the exact post URL immediately, and file a tracked report on cybercrime.gov.in.',
      highlightedActionIds: ['cb-emergency-112'],
    },
    {
      id: 'cb-minor',
      appliesWhen: { age: ['minor'] },
      tone: 'warning',
      title: 'Under 18 Support: Involve a Trusted Adult & 1098',
      summary:
        'Tell a trusted parent, guardian, or school counselor. You can call Child Helpline 1098 (24x7) for confidential guidance and protection if bullying escalates into threats or exploitation.',
    },
  ],
  doNow: [
    {
      id: 'cb-emergency-112',
      title: 'If there is an active physical threat or doxxing, prioritize physical safety (112)',
      instruction:
        'If the harasser threatens offline harm or leaked your home address/workplace, call 112 and alert trusted family or building security.',
      isUrgent: true,
      kind: 'official-procedure',
      howToId: 'personal-safety-location-clues',
      appliesWhen: { doxxingOrThreat: ['yes'] },
    },
    {
      id: 'cb-save-first',
      title: 'Capture URLs and screenshots BEFORE muting, blocking, or deleting',
      instruction:
        'Screenshot abusive comments, DMs, and profiles showing the username, profile link, date, and time. Do not reply or retaliate.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'capture-evidence-safely',
    },
    {
      id: 'cb-restrict-comments',
      title: 'Turn on strict comment filters, private mode, and DM limits',
      instruction:
        'On Instagram/Facebook/X, switch to Private temporarily, limit comments to "Followers/Friends only," and hide offensive keyword filters.',
      kind: 'safety-guidance',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'cb-report-block',
      title: 'Report each abusive account/post in-app and block them',
      instruction:
        'Report under "Harassment or Bullying" (or "Hate Speech" / "Sharing Private Information") before blocking so the platform logs the offending messages.',
      kind: 'official-procedure',
      sourceId: 'instagram-help',
      howToId: 'platform-reporting-abuse',
    },
  ],
  evidenceChecklist: [
    {
      id: 'cb-ev-urls',
      label: 'Direct URLs of harassing posts, reels, tweets, or group chats',
      detail: 'Copy the exact link of each abusive post or profile—do not rely only on display names.',
      whyItMatters: 'Platforms and police identify accounts via permanent IDs and URLs even if handles change.',
    },
    {
      id: 'cb-ev-screens',
      label: 'Unedited screenshots with timestamps and visible sender handles',
      detail: 'Keep full-screen screenshots showing date, time, and conversation context.',
      whyItMatters: 'Demonstrates a repeated pattern of harassment rather than a single cropped remark.',
    },
    {
      id: 'cb-ev-doxx',
      label: 'Proof of leaked phone numbers, home address, or workplace details (if doxxed)',
      detail: 'Screenshot the post exposing private info along with any resulting spam/threat calls.',
      whyItMatters: 'Strengthens urgent takedown requests and criminal intimidation complaints.',
    },
  ],
  relevantHelplineIds: ['112', '181', '1098', '14490', '14416'],
  reportingChannels: [
    {
      id: 'cb-cybercrime',
      name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
      category: 'government',
      isPrimary: true,
      url: 'https://cybercrime.gov.in/',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'Report severe online harassment, threats, doxxing, or defamation—use "Women/Children Related Crime" (includes anonymous reporting option) or "Other Cyber Crime".',
      prepareBeforeReporting: ['Dates/times, suspect profile URLs, and organized screenshots of threats/harassment.'],
      submissionSteps: [
        'Open cybercrime.gov.in and select the matching complaint category.',
        'Attach screenshots and list every offending profile URL.',
        'Save your Acknowledgement Number.',
      ],
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'cb-platform-meta',
      name: 'Instagram / Facebook / WhatsApp Official Harassment Reporting',
      category: 'platform',
      isPrimary: true,
      url: 'https://help.instagram.com/',
      jurisdictionLabel: 'Meta / WhatsApp Official Help',
      description: 'Report bullying, hate speech, or coordinated harassment directly on the platform.',
      prepareBeforeReporting: ['Screenshots saved locally before blocking.'],
      submissionSteps: [
        'Use (...) -> Report -> "Bullying or harassment" on posts, comments, or profiles.',
        'For WhatsApp groups/chats, report inside chat info and exit/block abusive senders.',
      ],
      sourceId: 'instagram-help',
    },
    {
      id: 'cb-ncw',
      name: 'National Commission for Women (for women facing targeted harassment)',
      category: 'government',
      url: 'https://ncwapps.nic.in/',
      phone: '14490',
      jurisdictionLabel: 'Government of India (NCW)',
      description: 'Register an online complaint if you are a woman facing sustained cyberbullying, threats, or inaction.',
      prepareBeforeReporting: ['Threat screenshots, profile URLs, and cybercrime.gov.in Acknowledgement Number if filed.'],
      submissionSteps: ['Visit ncwapps.nic.in -> Register Complaint or call 14490.'],
      sourceId: 'ncw-crms',
    },
  ],
  fallbackRoutes: [
    {
      id: 'cb-fb-platform-dismissed',
      failureConditionLabel: 'Platform says content "does not violate guidelines" or accounts multiply',
      failureSummary: 'Automated moderation rejected your report or bullies are using multiple alt accounts.',
      primaryChannelRef: 'In-app Harassment Report',
      primaryAction: 'Reported post/account inside the social media app',
      alternativeRouteTitle: 'Use India Grievance Officer escalation + restrict all non-follower contact',
      alternativeSteps: [
        'Enable "Restrict" / "Hide Comments" / "Limit Interactions" (e.g., Instagram Limits temporarily blocks comments and DMs from non-followers or recent followers).',
        'Submit a written complaint to the platform’s India Grievance Officer (listed in the platform’s Help Center / Legal Terms) citing your exact URLs and India IT Rules violation.',
      ],
      alternativeUrl: 'https://help.instagram.com/',
      escalationRouteTitle: 'Escalate serious threats, defamation, or doxxing via cybercrime.gov.in',
      escalationSteps: [
        'File a tracked complaint on cybercrime.gov.in and attach screenshots showing that you already reported to the platform.',
        'If harassment involves a classmate or coworker, also submit the evidence packet to your school/college anti-ragging/disciplinary cell or workplace POSH / HR committee.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: ['Exact post/comment URLs', 'Platform "report closed" screenshots', 'Timeline of repeated incidents'],
      followUpInstructions: ['Have a trusted friend check notifications for you if reading messages triggers distress.'],
      caveat: 'Automated platform filters often miss context in regional Indian languages or coded slang; written Grievance Officer/police filings allow human review.',
      sourceId: 'instagram-help',
    },
    {
      id: 'cb-fb-mental-distress',
      failureConditionLabel: 'Harassment is overwhelming or local authorities haven’t responded',
      failureSummary: 'Your complaint is pending and the ongoing abuse is affecting your sleep, safety, or studies/work.',
      primaryChannelRef: 'cybercrime.gov.in',
      primaryAction: 'Submitted online harassment complaint',
      alternativeRouteTitle: 'Reach confidential crisis/women/child helplines while following up',
      alternativeSteps: [
        'Call Tele-MANAS at 14416 (24x7 free confidential mental health counseling in 20+ Indian languages).',
        'Women can call 181 or escalate at ncwapps.nic.in; minors can call 1098.',
      ],
      alternativePhone: '14416',
      escalationRouteTitle: 'Follow up at District Cyber Cell with Acknowledgement Number',
      escalationSteps: ['Visit your assigned police station / cyber cell with printed screenshots of threats or doxxing.'],
      requiredEvidence: ['Acknowledgement Number', 'Printed threat screenshots'],
      followUpInstructions: ['Step back from social apps for 48–72 hours after locking privacy settings; ask a trusted person to monitor urgent alerts if needed.'],
      caveat: 'Legal timelines vary; prioritize immediate digital boundaries and personal support.',
      sourceId: 'tele-manas',
    },
  ],
  secureYourself: [
    {
      id: 'cb-sec-limits',
      domain: 'privacy',
      title: 'Disable tagging, mentions, and message requests from strangers',
      instruction:
        'Turn off "Allow tags/mentions from everyone," enable hidden word filters for abusive slurs, and stop strangers from adding you to WhatsApp/Telegram groups.',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'cb-sec-location',
      domain: 'physical',
      title: 'Strip location clues from your public bio and future posts',
      instruction:
        'Remove college/office names, daily check-ins, vehicle number plates, or neighborhood landmarks from public bios and stories.',
      howToId: 'personal-safety-location-clues',
    },
    {
      id: 'cb-sec-2fa',
      domain: '2fa',
      title: 'Enable Two-Factor Authentication in case harassers try credential-stuffing',
      instruction:
        'Coordinated harassment often coincides with mass password-reset spam or login attempts. Enable app-based 2FA on all accounts.',
      howToId: 'enable-2fa',
    },
  ],
  nextSteps: [
    {
      id: 'cb-next-track',
      phase: 'complaint-tracking',
      title: 'Track your cybercrime.gov.in Acknowledgement Number',
      instruction: 'Check status updates periodically and keep all saved screenshots in one dated folder.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'cb-next-institution',
      phase: 'escalation',
      title: 'Report campus or workplace harassment internally where applicable',
      instruction:
        'If the harasser is a known student or colleague, present your evidence log to the institution’s Anti-Ragging Committee, Internal Complaints Committee (POSH), or HR.',
    },
  ],
  sourceIds: ['cybercrime-portal', 'instagram-help', 'facebook-help', 'whatsapp-faq', 'ncw-crms', 'tele-manas'],
  lastReviewed: '2026-12-12',
}
