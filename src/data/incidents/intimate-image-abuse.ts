import type { IncidentGuide } from '../../types/incident'

export const intimateImageAbuseGuide: IncidentGuide = {
  id: 'intimate-image-abuse',
  slug: 'intimate-image-abuse',
  shortTitle: 'Intimate Image Abuse',
  title: 'Intimate Photos or Videos Leaked Without Consent',
  cardDescription:
    'Non-consensual sharing, threats to leak private photos/videos, or deepfake intimate media.',
  severity: 'critical',
  urgentBanner: {
    headline: 'Do NOT pay, negotiate, or send additional images. Do NOT delete the threat messages.',
    subtext:
      'CYBERSHIELD never asks you to upload or share any intimate photo or video. Keep evidence privately on your device and follow the steps below.',
  },
  triageQuestions: [
    {
      id: 'status',
      question: 'Has the content already been shared, or is someone threatening to share it?',
      helperText: 'Select one to highlight the most relevant removal vs. prevention steps.',
      options: [
        {
          value: 'shared',
          label: 'Already shared or posted online',
          description: 'Prioritizes platform takedown, hash-blocking, and cybercrime reporting.',
        },
        {
          value: 'threatening',
          label: 'Someone is threatening to share it',
          description: 'Prioritizes non-compliance, hash-blocking before upload, and blackmail evidence.',
        },
      ],
    },
    {
      id: 'platform',
      question: 'Which platform is primarily involved?',
      helperText: 'Shows platform-specific reporting and takedown instructions.',
      options: [
        { value: 'instagram-facebook', label: 'Instagram / Facebook' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'telegram', label: 'Telegram' },
        { value: 'other-site', label: 'Website / Other Platform' },
      ],
    },
    {
      id: 'age',
      question: 'Was the person depicted under 18 when the photo/video was taken?',
      helperText: 'Determines whether Take It Down (under 18) or StopNCII (18+) applies.',
      options: [
        { value: 'adult', label: '18 or older' },
        { value: 'minor', label: 'Under 18 (or unsure)' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'minor-protection',
      appliesWhen: { age: ['minor'] },
      tone: 'critical',
      title: 'Child Protection Priority (Under 18)',
      summary:
        'Use Take It Down (NCMEC) instead of StopNCII. Call 1098 (Child Helpline) or 112 for immediate local protection, and report under the Women & Children section on cybercrime.gov.in. Never copy, forward, or upload the explicit material anywhere—not even to show someone else.',
      highlightedActionIds: ['iia-minor-safe', 'iia-takeitdown'],
      highlightedChannelIds: ['take-it-down-channel', 'cybercrime-wc'],
    },
    {
      id: 'adult-hash',
      appliesWhen: { age: ['adult'] },
      tone: 'info',
      title: 'Adult Hash Protection (18+): StopNCII.org',
      summary:
        'If you still have the original photo or video on your device, StopNCII.org creates a digital fingerprint locally on your phone/computer without uploading the file, helping participating platforms like Instagram and Facebook block re-uploads.',
      highlightedActionIds: ['iia-stopncii'],
      highlightedChannelIds: ['stopncii-channel'],
    },
    {
      id: 'threat-only',
      appliesWhen: { status: ['threatening'] },
      tone: 'warning',
      title: 'Active Threat / Blackmail Safeguard',
      summary:
        'Paying or sending more images does not stop threats. Cut off communication after capturing threat screenshots, generate a proactive hash via StopNCII/Take It Down if you possess the file, and file a report immediately.',
      highlightedActionIds: ['iia-no-pay', 'iia-stopncii', 'iia-takeitdown'],
    },
    {
      id: 'telegram-channel',
      appliesWhen: { platform: ['telegram'] },
      tone: 'warning',
      title: 'Telegram Abuse Takedown Notice',
      summary:
        'Copy the exact t.me/... link of the message, channel, or group before blocking or leaving, so you can email abuse@telegram.org (or stopCA@telegram.org if involving a minor).',
      highlightedChannelIds: ['telegram-abuse'],
    },
  ],
  doNow: [
    {
      id: 'iia-no-pay',
      title: 'Stop all contact—never pay, negotiate, or send more images',
      instruction:
        'Do not pay money, do not beg, and do not send any additional photos or videos. Perpetrators frequently escalate demands after payment.',
      warning: 'If you feel in immediate physical danger or someone is coming to your home, call 112 immediately.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'block-mute-no-reply',
    },
    {
      id: 'iia-preserve-before-block',
      title: 'Capture threat details and exact URLs BEFORE blocking',
      instruction:
        'Screenshot threatening chats, the sender’s username, phone number, profile link, and the exact post/message URL before blocking them or before they delete the messages.',
      warning:
        'Never forward, share, or redistribute intimate images to friends or third parties—even to ask for help. Only record URLs, usernames, and threat messages.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'capture-evidence-safely',
    },
    {
      id: 'iia-minor-safe',
      title: 'If under 18: Contact Child Helpline 1098 and use Take It Down',
      instruction:
        'If the person depicted was under 18 when the image was taken, do not download or store extra copies of explicit content. Involve a trusted parent/guardian or call 1098 (24x7 Child Helpline) and use Take It Down (takeitdown.ncmec.org) to generate a local device hash.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'take-it-down',
      howToId: 'takeitdown-hash',
      appliesWhen: { age: ['minor'] },
    },
    {
      id: 'iia-stopncii',
      title: 'If 18+ and you have the file: Create a hash on StopNCII.org',
      instruction:
        'If you are 18 or older and still have the original image or video on your device, visit stopncii.org to generate a digital fingerprint (hash) directly on your device. Your image never leaves your device.',
      warning: 'StopNCII is an international NGO tool, not an Indian police report. You still need to report on cybercrime.gov.in for legal action in India.',
      kind: 'official-procedure',
      sourceId: 'stopncii',
      howToId: 'stopncii-hash',
      appliesWhen: { age: ['adult'] },
    },
    {
      id: 'iia-takeitdown',
      title: 'Submit a case on Take It Down (for images taken under age 18)',
      instruction:
        'Visit takeitdown.ncmec.org from the device holding the image/video to create a digital hash locally without uploading the file, so participating platforms can block or remove copies.',
      kind: 'official-procedure',
      sourceId: 'take-it-down',
      howToId: 'takeitdown-hash',
      appliesWhen: { age: ['minor'] },
    },
    {
      id: 'iia-platform-report',
      title: 'Report the post, account, or chat directly on the platform',
      instruction:
        'Use the platform’s in-app reporting feature (e.g., Nudity/Sexual Activity or Non-Consensual Intimate Content) right away, then block the perpetrator.',
      kind: 'official-procedure',
      sourceId: 'instagram-help',
      howToId: 'platform-reporting-abuse',
    },
    {
      id: 'iia-lock-socials',
      title: 'Lock down your accounts and mute unknown callers/messages',
      instruction:
        'Switch your Instagram, Facebook, and WhatsApp privacy settings to private/contacts-only so the perpetrator cannot message your friends, family, or followers.',
      kind: 'safety-guidance',
      howToId: 'privacy-lockdown',
    },
  ],
  evidenceGlobalWarning:
    'CRITICAL: Do NOT redistribute, forward, or upload intimate images to unsafe websites or group chats. For minors (under 18), do not download or store copies of explicit material—keep only threat text, usernames, URLs, and timestamps.',
  evidenceChecklist: [
    {
      id: 'iia-ev-urls',
      label: 'Exact URLs of posts, profiles, channels, or web pages',
      detail: 'Copy full profile URLs, post links, or Telegram t.me/... links where content appeared or threats originated.',
      whyItMatters: 'Platforms and cybercrime units need exact URLs to locate and remove content even if usernames change.',
    },
    {
      id: 'iia-ev-handles',
      label: 'Perpetrator usernames, display names, phone numbers, and IDs',
      detail: 'Write down exact handles, WhatsApp/Telegram phone numbers, email addresses, or UPI IDs if money was demanded.',
      whyItMatters: 'Accounts can be renamed or deleted quickly; saving raw identifiers preserves attribution.',
    },
    {
      id: 'iia-ev-threats',
      label: 'Screenshots of threat messages, blackmail demands, and timestamps',
      detail: 'Capture full-screen screenshots showing date, time, sender handle, and demand messages.',
      whyItMatters: 'Proves extortion, non-consent, and intent for FIRs and cybercrime complaints.',
    },
    {
      id: 'iia-ev-hash-pin',
      label: 'StopNCII Case Number & PIN (or Take It Down Case ID)',
      detail: 'Save your case number and PIN securely offline so you can check status or withdraw a hash later.',
      whyItMatters: 'Without the PIN, you cannot manage or verify your StopNCII case.',
    },
    {
      id: 'iia-ev-ack',
      label: 'Platform report confirmation & Cybercrime Acknowledgement Number',
      detail: 'Save screenshots/emails of platform report IDs and your cybercrime.gov.in Acknowledgement Number.',
      whyItMatters: 'Required for police follow-up, NCW escalation, or grievance officer escalation.',
    },
  ],
  relevantHelplineIds: ['112', '181', '1098', '14490', '14416'],
  reportingChannels: [
    {
      id: 'cybercrime-wc',
      name: 'National Cyber Crime Reporting Portal (Women / Children Section)',
      category: 'government',
      isPrimary: true,
      url: 'https://cybercrime.gov.in/',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'Official portal to report non-consensual intimate image sharing, sextortion, and cyber harassment. Includes an option to Report Anonymously under the Women/Children category.',
      eligibility: 'Available across all Indian states and Union Territories.',
      prepareBeforeReporting: [
        'Date, time, and brief factual summary of the incident.',
        'Exact URLs of offending profiles/posts and perpetrator phone number/username.',
        'Screenshots of threat messages or payment demands (avoid uploading explicit images if not required—upload threat chats and URLs).',
        'Mobile number for OTP if filing a tracked (non-anonymous) complaint.',
      ],
      submissionSteps: [
        'Open cybercrime.gov.in and select "Report Cyber Crime Related to Women/Children".',
        'Choose "Report & Track" (for police follow-up with OTP) or "Report Anonymously" if you want content flagged without filing a personal police case.',
        'Enter incident details, suspect handles/URLs, and attach non-explicit threat/URL evidence.',
        'Submit and save the Acknowledgement Number immediately.',
      ],
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'stopncii-channel',
      name: 'StopNCII.org (Hash-Based Prevention & Removal)',
      category: 'support',
      isPrimary: true,
      url: 'https://stopncii.org/',
      jurisdictionLabel: 'International NGO Service (SWGfL)',
      description:
        'Creates a cryptographic hash on your own device (the image is never uploaded) and shares only the hash with participating companies (such as Meta/Instagram/Facebook) to block uploads.',
      eligibility: 'For people aged 18+ who still have the intimate image/video on their device.',
      prepareBeforeReporting: [
        'The original image or video stored on your device (used locally in browser).',
        'A safe place to write down your Case Number and PIN.',
      ],
      submissionSteps: [
        'Open stopncii.org and click "Create Your Case".',
        'Confirm age (18+) and answer the brief eligibility prompts.',
        'Select the image/video from your device to generate its hash locally.',
        'Write down your Case Number and PIN to check status later.',
      ],
      sourceId: 'stopncii',
      appliesWhen: { age: ['adult'] },
    },
    {
      id: 'take-it-down-channel',
      name: 'Take It Down (NCMEC) — Under 18 Protection',
      category: 'support',
      isPrimary: true,
      url: 'https://takeitdown.ncmec.org/',
      jurisdictionLabel: 'International Non-Profit (NCMEC)',
      description:
        'Helps remove or stop the spread of online nude, partially nude, or sexually explicit images/videos taken when the person was under 18, using local device hashing without uploading the file.',
      eligibility: 'For minors under 18, or adults reporting images taken when they were under 18.',
      prepareBeforeReporting: [
        'Access to the device holding the image/video (or involvement of a trusted parent/guardian).',
      ],
      submissionSteps: [
        'Visit takeitdown.ncmec.org and click "Get Started".',
        'Select the file locally on your device—only the digital fingerprint is submitted.',
        'Save your case confirmation ID and pair this with calling 1098 / reporting on cybercrime.gov.in.',
      ],
      sourceId: 'take-it-down',
      appliesWhen: { age: ['minor'] },
    },
    {
      id: 'meta-report',
      name: 'Instagram & Facebook Official Reporting',
      category: 'platform',
      url: 'https://help.instagram.com/',
      jurisdictionLabel: 'Meta Platforms (Official Help Center)',
      description:
        'Report non-consensual intimate images, threats, or impersonation directly inside Instagram or Facebook; a friend can report on your behalf if you do not have an account.',
      prepareBeforeReporting: [
        'Direct link to the post, reel, profile, or message.',
        'Screenshot of the profile URL before blocking.',
      ],
      submissionSteps: [
        'Open the offending post, message, or profile and tap the three dots (...) -> Report.',
        'Select "Nudity or sexual activity" -> "Sharing private images" (or closest non-consensual/harassment option).',
        'Follow help.instagram.com or facebook.com/help instructions if you need to report without an account.',
      ],
      sourceId: 'instagram-help',
      appliesWhen: { platform: ['instagram-facebook'] },
    },
    {
      id: 'whatsapp-report',
      name: 'WhatsApp In-App Reporting & Support',
      category: 'platform',
      url: 'https://faq.whatsapp.com/',
      jurisdictionLabel: 'WhatsApp LLC (Official Help Center)',
      description:
        'Reporting a chat sends the last 5 messages received from that contact to WhatsApp for review before you block them.',
      prepareBeforeReporting: ['Screenshots of threats and the sender’s phone number saved separately.'],
      submissionSteps: [
        'Open the WhatsApp chat -> tap the contact name or number -> scroll down and tap "Report" (and choose "Block").',
        'Adjust Settings -> Privacy so Profile Photo, About, and Groups are restricted to "My Contacts" or "Nobody".',
      ],
      sourceId: 'whatsapp-faq',
      appliesWhen: { platform: ['whatsapp'] },
    },
    {
      id: 'telegram-abuse',
      name: 'Telegram Abuse Takedown Email',
      category: 'platform',
      url: 'https://telegram.org/faq',
      email: 'abuse@telegram.org',
      jurisdictionLabel: 'Telegram FZ-LLC (Official FAQ)',
      description:
        'Report non-consensual intimate content or blackmail channels on Telegram using direct t.me links. For minor exploitation, email stopCA@telegram.org.',
      prepareBeforeReporting: ['Exact t.me/... links to the specific offending message, channel, or bot.'],
      submissionSteps: [
        'Tap and hold the offending message in Telegram -> Copy Link (t.me/...).',
        'Use the in-app Report button on the message/channel.',
        'Send an email to abuse@telegram.org (or stopCA@telegram.org if involving a minor) containing the exact t.me links and a brief statement of non-consensual sharing.',
      ],
      sourceId: 'telegram-faq',
      appliesWhen: { platform: ['telegram'] },
    },
    {
      id: 'ncw-portal',
      name: 'National Commission for Women (NCW) Online Complaint Portal',
      category: 'government',
      url: 'https://ncwapps.nic.in/',
      phone: '14490',
      jurisdictionLabel: 'Government of India (NCW)',
      description: 'Official complaint portal for women facing online harassment, image abuse, or police inaction.',
      eligibility: 'For women complainants in India.',
      prepareBeforeReporting: ['Cybercrime Acknowledgement Number (if already filed), suspect details, and threat screenshots.'],
      submissionSteps: [
        'Open ncwapps.nic.in and select "Register Complaint".',
        'Fill in incident summary and attach non-explicit proof (threats/URLs/acknowledgement).',
        'Or call 14490 for assistance registering your complaint.',
      ],
      sourceId: 'ncw-crms',
    },
  ],
  fallbackRoutes: [
    {
      id: 'iia-fb-platform-ignores',
      failureConditionLabel: 'Platform did not remove content or account is still active',
      failureSummary: 'In-app reporting was rejected, ignored, or content is re-uploaded from new accounts.',
      primaryChannelRef: 'In-app platform reporting',
      primaryAction: 'Reported post/profile inside Instagram, Facebook, Telegram, or WhatsApp',
      alternativeRouteTitle: 'Deploy hash-blocking + re-report with exact URLs',
      alternativeSteps: [
        'Generate a local hash via StopNCII.org (18+) or Take It Down (under 18) so participating platforms block future re-uploads automatically.',
        'For Telegram, email abuse@telegram.org directly with exact t.me/... message links (not just usernames).',
        'Under India’s IT Rules, look up the platform’s India Grievance Officer in its Help Center / Legal page and submit your cybercrime.gov.in Acknowledgement Number.',
      ],
      alternativeUrl: 'https://stopncii.org/',
      escalationRouteTitle: 'Escalate via National Cyber Crime Portal & Local Cyber Cell',
      escalationSteps: [
        'File a tracked ("Report & Track") complaint on cybercrime.gov.in—do not rely only on anonymous flagging if the content remains live.',
        'Visit your nearest Cyber Crime Police Station or local police station with printed URLs, threat screenshots, and your Acknowledgement Number to request an official Section 91/79 takedown notice to the platform.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: [
        'Exact offending URLs',
        'Platform report confirmation IDs / timestamps',
        'Screenshots of threat messages',
        'StopNCII / Take It Down Case ID',
      ],
      followUpInstructions: [
        'Check your cybercrime.gov.in portal status regularly using your Acknowledgement Number.',
        'If you are a woman and police/platform action stalls, escalate on ncwapps.nic.in or call 14490.',
      ],
      caveat: 'Takedown timelines vary by platform and jurisdiction; no third-party service can guarantee instant removal across the open web.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'iia-fb-portal-down',
      failureConditionLabel: 'cybercrime.gov.in is unavailable or OTP fails',
      failureSummary: 'The portal times out, shows an error, or you cannot receive the OTP right now.',
      primaryChannelRef: 'cybercrime.gov.in portal',
      primaryAction: 'Attempted to file an online cybercrime complaint',
      alternativeRouteTitle: 'Use emergency/women/child helplines and file in person',
      alternativeSteps: [
        'Call 181 (Women Helpline) or 1098 (Child Helpline if under 18) for immediate intervention and assistance.',
        'Call 112 if there is an active threat to your physical safety or if blackmailers are contacting your family.',
        'Visit the nearest local Police Station or District Cyber Crime Cell directly—police are required to receive complaints without waiting for the web portal.',
      ],
      alternativePhone: '112',
      escalationRouteTitle: 'Register with NCW & re-attempt portal during off-peak hours',
      escalationSteps: [
        'For women complainants, submit a parallel complaint via ncwapps.nic.in or call 14490.',
        'Save all evidence offline in a password-protected folder and retry cybercrime.gov.in later to link a digital Acknowledgement Number.',
      ],
      escalationUrl: 'https://ncwapps.nic.in/',
      requiredEvidence: [
        'Written timeline of incident',
        'Suspect phone numbers, handles, and URLs',
        'Printed screenshots of blackmail or threats',
      ],
      followUpInstructions: [
        'Always obtain a stamped receipt or DD/GD entry number if reporting in person at a police station.',
      ],
      caveat: 'CYBERSHIELD cannot submit police reports on your behalf or verify portal uptime.',
      sourceId: 'ncw-crms',
    },
    {
      id: 'iia-fb-no-original-file',
      failureConditionLabel: 'You do not have the original photo/video for StopNCII / Take It Down',
      failureSummary: 'StopNCII and Take It Down require the image/video file on your device to compute a local hash.',
      primaryChannelRef: 'StopNCII.org / Take It Down',
      primaryAction: 'Attempted to create a proactive image hash',
      alternativeRouteTitle: 'Focus on URL-based takedowns and legal reporting',
      alternativeSteps: [
        'Do NOT ask the perpetrator or anyone else to send the image back to you just to hash it.',
        'Report the specific post/profile URLs directly inside the platform where it was posted.',
        'File a complaint on cybercrime.gov.in using the exact URLs, account IDs, and threat messages.',
      ],
      alternativeUrl: 'https://cybercrime.gov.in/',
      escalationRouteTitle: 'Request law enforcement takedown + search engine de-indexing',
      escalationSteps: [
        'Provide the exact URLs to your local Cyber Crime Police Station so they can issue a legal takedown order to the host or platform.',
        'Use Google Search’s official "Remove non-consensual explicit images" form (via support.google.com) if links appear in search results.',
      ],
      requiredEvidence: ['Exact webpage/post URLs', 'Profile handle of uploader', 'Screenshots of threats (non-explicit)'],
      followUpInstructions: ['Monitor search results for your name periodically without saving explicit copies.'],
      caveat: 'Only participating platforms support StopNCII/Take It Down hash matching; independent websites require direct host or police takedown notices.',
      sourceId: 'stopncii',
    },
  ],
  secureYourself: [
    {
      id: 'iia-sec-privacy',
      domain: 'privacy',
      title: 'Lock down friend lists, tagged photos, and message requests',
      instruction:
        'Set Instagram, Facebook, X, and LinkedIn profiles to Private, hide your followers/friends list where possible, and restrict who can message or tag you.',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'iia-sec-2fa',
      domain: '2fa',
      title: 'Change passwords and enable app-based Two-Factor Authentication (2FA)',
      instruction:
        'If the perpetrator ever had access to your phone, Google/iCloud backup, or social accounts, immediately change passwords and enable 2FA from a clean device.',
      howToId: 'enable-2fa',
    },
    {
      id: 'iia-sec-cloud',
      domain: 'device',
      title: 'Audit Google Photos, iCloud, and WhatsApp Linked Devices',
      instruction:
        'Check WhatsApp -> Linked Devices and Google/Apple active sessions to remove any unrecognized device that may be syncing your photos or chats.',
      howToId: 'audit-devices-sessions',
    },
    {
      id: 'iia-sec-support',
      domain: 'physical',
      title: 'Tell a trusted person or call 14416 (Tele-MANAS) for support',
      instruction:
        'Isolation helps blackmailers pressure victims. Confide in one trusted family member, friend, or call Tele-MANAS (14416, 24x7 toll-free) for confidential emotional support.',
      howToId: 'personal-safety-location-clues',
    },
  ],
  nextSteps: [
    {
      id: 'iia-next-track',
      phase: 'complaint-tracking',
      title: 'Track your cybercrime.gov.in Acknowledgement Number',
      instruction:
        'Log in to cybercrime.gov.in -> "Check Status" with your Acknowledgement Number to see which local police station or cyber cell was assigned your case.',
      referenceTip: 'Keep your Cybercrime Acknowledgement Number, StopNCII/Take It Down PIN, and platform ticket IDs in one offline note.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'iia-next-police',
      phase: 'escalation',
      title: 'Follow up with the assigned Cyber Crime Cell / Police Station',
      instruction:
        'If your complaint shows no movement or the content remains live, visit the assigned police station with your printed Acknowledgement Number and evidence dossier.',
    },
    {
      id: 'iia-next-ncw',
      phase: 'escalation',
      title: 'Escalate inaction through NCW (for women) or DCPUs (for minors)',
      instruction:
        'Women can escalate delayed investigations at ncwapps.nic.in (or 14490). Cases involving minors can be escalated via Child Helpline 1098 to the District Child Protection Unit.',
      sourceId: 'ncw-crms',
    },
    {
      id: 'iia-next-longterm',
      phase: 'long-term-protection',
      title: 'Keep StopNCII / Take It Down hashes active',
      instruction:
        'Do not withdraw your StopNCII or Take It Down case unless you intentionally wish to stop automated hash matching across participating platforms.',
    },
  ],
  sourceIds: [
    'cybercrime-portal',
    'stopncii',
    'take-it-down',
    'instagram-help',
    'facebook-help',
    'whatsapp-faq',
    'telegram-faq',
    'ncw-crms',
    'tele-manas',
  ],
  lastReviewed: '2026-12-12',
}
