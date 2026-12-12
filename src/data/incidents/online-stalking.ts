import type { IncidentGuide } from '../../types/incident'

export const onlineStalkingGuide: IncidentGuide = {
  id: 'online-stalking',
  slug: 'online-stalking',
  shortTitle: 'Stalking & Impersonation',
  title: 'Online Stalking and Impersonation',
  cardDescription:
    'Fake profiles using your name/photos, someone tracking your movements online, or persistent unwanted contact across apps.',
  severity: 'high',
  urgentBanner: {
    headline: 'Assess physical safety first. If a stalker knows your live location or follows you offline, call 112.',
    subtext:
      'Capture the fake profile URL or stalking log before reporting so you have proof even after the account is taken down.',
  },
  triageQuestions: [
    {
      id: 'type',
      question: 'What is happening?',
      options: [
        { value: 'impersonation', label: 'Fake profile pretending to be me (using my name/photos)' },
        { value: 'stalking', label: 'Persistent tracking, unwanted messages, or monitoring across accounts' },
        { value: 'both', label: 'Both fake accounts and persistent stalking' },
      ],
    },
    {
      id: 'locationRisk',
      question: 'Does the person know your physical home/workplace or track your location?',
      options: [
        { value: 'no', label: 'Online only / unknown stranger' },
        { value: 'yes', label: 'Yes — knows my offline routine or location' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'os-physical-risk',
      appliesWhen: { locationRisk: ['yes'] },
      tone: 'critical',
      title: 'Offline Safety & Device Location Check Required',
      summary:
        'Turn off live location sharing (WhatsApp, Instagram Snap/Map, Google Maps, Find My), check your phone for unknown tracking apps or shared Google/Apple logins, and call 112 or 181 if you feel physically unsafe.',
      highlightedActionIds: ['os-location-off', 'os-device-check'],
    },
    {
      id: 'os-impersonation',
      appliesWhen: { type: ['impersonation', 'both'] },
      tone: 'info',
      title: 'Impersonation Takedown Checklist',
      summary:
        'Report the fake account using "Pretending to be someone else -> Me", warn your contacts not to send money or personal info to the clone, and save the fake account’s exact URL before it is deleted.',
      highlightedActionIds: ['os-report-impersonation'],
    },
  ],
  doNow: [
    {
      id: 'os-safety-first',
      title: 'If you are in physical danger or being followed offline, call 112 immediately',
      instruction:
        'Reach a safe, populated place and dial 112 (or 181 Women Helpline). Tell trusted family, roommates, or workplace security.',
      isUrgent: true,
      kind: 'official-procedure',
      howToId: 'personal-safety-location-clues',
      appliesWhen: { locationRisk: ['yes'] },
    },
    {
      id: 'os-save-urls',
      title: 'Copy the fake profile URL and screenshot the impersonation or stalking logs',
      instruction:
        'Before blocking or reporting, copy the exact profile link (e.g., instagram.com/fake_handle) and screenshot the bio, stolen photos, and any messages sent to you or your contacts.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'capture-evidence-safely',
    },
    {
      id: 'os-location-off',
      title: 'Turn off live location sharing across all apps immediately',
      instruction:
        'Check WhatsApp Live Location, Google Maps Location Sharing, Apple Find My, and Snapchat Map—stop sharing location with anyone you do not completely trust.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'stop-location-sharing',
    },
    {
      id: 'os-report-impersonation',
      title: 'Report the fake profile for Impersonation and warn your contacts',
      instruction:
        'Report inside the platform as "Pretending to be someone else -> Me" (ask 2–3 trusted friends to report too if you do not use that platform) and post a short notice warning friends against fake requests/scams.',
      kind: 'official-procedure',
      sourceId: 'instagram-help',
      howToId: 'platform-impersonation-report',
    },
  ],
  evidenceChecklist: [
    {
      id: 'os-ev-fake-url',
      label: 'Exact URLs and usernames of every fake/impersonating account',
      detail: 'Copy full links—usernames can change, so include screenshots showing the handle and stolen profile photo.',
      whyItMatters: 'Required for platform impersonation forms and cybercrime.gov.in filings.',
    },
    {
      id: 'os-ev-log',
      label: 'Chronological log of stalking incidents, calls, and new alt accounts',
      detail: 'Record dates, times, phone numbers, and screenshots of repeated unwanted contact after you told them to stop or blocked them.',
      whyItMatters: 'Demonstrates persistent cyberstalking under Indian law.',
    },
    {
      id: 'os-ev-contact-scams',
      label: 'Screenshots from friends contacted by the impersonator',
      detail: 'If the fake profile messaged your followers asking for money or photos, get screenshots of those chats.',
      whyItMatters: 'Proves identity theft and fraudulent impersonation.',
    },
  ],
  relevantHelplineIds: ['112', '181', '1098', '14490', '1930'],
  reportingChannels: [
    {
      id: 'os-cybercrime',
      name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
      category: 'government',
      isPrimary: true,
      url: 'https://cybercrime.gov.in/',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'Report cyberstalking and identity impersonation under "Women/Children Related Crime" (supports anonymous reporting too) or "Other Cyber Crime".',
      prepareBeforeReporting: [
        'Exact URLs of fake profiles / stalker accounts.',
        'Timeline and screenshots showing repeated unwanted contact or impersonation.',
      ],
      submissionSteps: [
        'Open cybercrime.gov.in -> select Women/Children or Other Cyber Crime.',
        'Provide exact fake profile URLs, phone numbers, and attach screenshots.',
        'Save your Acknowledgement Number.',
      ],
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'os-meta-report',
      name: 'Instagram / Facebook / WhatsApp Impersonation Reporting',
      category: 'platform',
      isPrimary: true,
      url: 'https://www.facebook.com/help',
      jurisdictionLabel: 'Meta / WhatsApp Official Help',
      description: 'Official impersonation takedown flows across Instagram, Facebook, and WhatsApp.',
      prepareBeforeReporting: ['Fake profile URL and government ID if Meta’s impersonation web form requests identity verification.'],
      submissionSteps: [
        'Open the impersonating profile -> (...) -> Report -> "Pretending to be someone else" -> "Me".',
        'If you do not have an account on Instagram/Facebook, use the official impersonation reporting form in help.instagram.com or facebook.com/help.',
        'On WhatsApp, open the impersonator’s chat -> Contact Info -> Report and Block.',
      ],
      sourceId: 'facebook-help',
    },
    {
      id: 'os-ncw',
      name: 'National Commission for Women (NCW) & Women Helpline 181',
      category: 'government',
      url: 'https://ncwapps.nic.in/',
      phone: '181',
      jurisdictionLabel: 'Government of India (NCW / State WCD)',
      description: 'Dedicated support for women facing online or offline stalking.',
      prepareBeforeReporting: ['Cybercrime Acknowledgement Number (if filed), suspect details, and stalking log.'],
      submissionSteps: ['Call 181 (or 14490) or register an online complaint at ncwapps.nic.in.'],
      sourceId: 'ncw-crms',
    },
  ],
  fallbackRoutes: [
    {
      id: 'os-fb-clone-stays-up',
      failureConditionLabel: 'Impersonation report is rejected or new fake profiles keep appearing',
      failureSummary: 'The platform did not remove the clone account, or the stalker creates another account immediately.',
      primaryChannelRef: 'In-app Impersonation Report',
      primaryAction: 'Reported fake profile inside Instagram/Facebook/WhatsApp',
      alternativeRouteTitle: 'Submit official web impersonation form with ID verification + lock your own account',
      alternativeSteps: [
        'Use the platform’s Help Center web form for impersonation (help.instagram.com / facebook.com/help) where you can verify your real identity if in-app reporting failed.',
        'Set your real social accounts to Private, hide your followers/friends list (so they cannot scrape new contacts to message), and remove your profile photo temporarily if clones copy it.',
        'Enable WhatsApp Profile Photo privacy -> "My Contacts" (WhatsApp also blocks profile photo screenshots on mobile apps).',
      ],
      alternativeUrl: 'https://help.instagram.com/',
      escalationRouteTitle: 'File a tracked cybercrime complaint & visit local police/cyber cell',
      escalationSteps: [
        'File on cybercrime.gov.in using "Report & Track" and include every fake URL.',
        'If the stalker is sending money requests to friends using your photo/name, also flag the fraud aspect via 1930 if someone paid.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: ['Fake profile URLs', 'Screenshots of cloned bio/photos', 'Messages sent to your contacts'],
      followUpInstructions: ['Ask contacts to block and report fake profiles rather than engaging them.'],
      caveat: 'Platforms may ask for a masked/verified ID document on web forms to prove you are the real person being impersonated.',
      sourceId: 'facebook-help',
    },
    {
      id: 'os-fb-known-stalker',
      failureConditionLabel: 'Stalker is someone you know offline and police/portal response is slow',
      failureSummary: 'An ex-partner, classmate, or acquaintance continues harassing you across new SIMs/accounts.',
      primaryChannelRef: 'cybercrime.gov.in',
      primaryAction: 'Filed online cyberstalking report',
      alternativeRouteTitle: 'Combine 181 / NCW escalation with offline police station filing',
      alternativeSteps: [
        'Call 181 (Women Helpline) or 112 if there is any offline intimidation or surveillance.',
        'Register at ncwapps.nic.in (for women) or call 1098 (if under 18).',
        'Visit your local police station with your cybercrime.gov.in Acknowledgement Number and printed stalking log to request an FIR / preventive warning.',
      ],
      alternativePhone: '181',
      escalationUrl: 'https://ncwapps.nic.in/',
      escalationRouteTitle: 'Audit devices and shared accounts for hidden tracking',
      escalationSteps: [
        'Change passwords and log out all unknown sessions on Google/Apple ID—shared cloud accounts can leak real-time GPS location and call logs.',
      ],
      requiredEvidence: ['Chronological stalking log', 'Cybercrime Acknowledgement Number', 'Phone numbers/URLs'],
      followUpInstructions: ['Vary daily commute routines if you suspect physical surveillance and inform trusted family/security.'],
      caveat: 'CYBERSHIELD cannot verify whether spyware is on a device; if an abusive partner had physical access to your unlocked phone, consider a factory reset after backing up safe files.',
      sourceId: 'ncw-crms',
    },
  ],
  secureYourself: [
    {
      id: 'os-device-check',
      domain: 'device',
      title: 'Check Google / Apple account sessions and installed apps for stalkerware',
      instruction:
        'Check Google Account -> Security -> Your devices (or Apple ID device list) and sign out any unfamiliar device. Review installed apps and device permissions (Location, Microphone, Accessibility) for anything you did not install.',
      howToId: 'audit-devices-sessions',
    },
    {
      id: 'os-sec-privacy',
      domain: 'privacy',
      title: 'Hide friend/follower lists and restrict WhatsApp/Telegram profile visibility',
      instruction:
        'Restrict WhatsApp Profile Photo, About, Last Seen, and Status to "My Contacts" (or "My Contacts Except..."), and disable adding by strangers in Telegram/WhatsApp Groups.',
      sourceId: 'whatsapp-faq',
      howToId: 'privacy-lockdown',
    },
    {
      id: 'os-sec-2fa',
      domain: '2fa',
      title: 'Update passwords and turn on 2-Step Verification on email and cloud backups',
      instruction:
        'Ensure no old partner or acquaintance knows your recovery phone/email or PINs.',
      howToId: 'enable-2fa',
    },
  ],
  nextSteps: [
    {
      id: 'os-next-track',
      phase: 'complaint-tracking',
      title: 'Track your cybercrime.gov.in Acknowledgement Number and update new URLs',
      instruction:
        'Keep adding any new impersonation URLs or phone numbers to your evidence log for your Investigating Officer.',
      sourceId: 'cybercrime-portal',
    },
    {
      id: 'os-next-search',
      phase: 'long-term-protection',
      title: 'Check search results for your name & phone number periodically',
      instruction:
        'If fake profiles or leaked phone numbers show up on public search results, request removal via the platform and search engine help centers.',
    },
  ],
  sourceIds: ['cybercrime-portal', 'instagram-help', 'facebook-help', 'whatsapp-faq', 'ncw-crms', 'google-accounts-help'],
  lastReviewed: '2026-12-12',
}
