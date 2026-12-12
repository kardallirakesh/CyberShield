import type { IncidentGuide } from '../../types/incident'

export const accountHackingGuide: IncidentGuide = {
  id: 'account-hacking',
  slug: 'account-hacking',
  shortTitle: 'Account Hacking',
  title: 'Social Media and Email Account Hacking',
  cardDescription:
    'Locked out of Instagram, Facebook, Gmail/Google, or WhatsApp, password/email changed, or scam posts sent from your account.',
  severity: 'high',
  urgentBanner: {
    headline: 'Act from a clean device and NEVER pay "account recovery agents" on social media.',
    subtext:
      'Use only official recovery portals and security-alert emails to revert unauthorized email/password changes.',
  },
  triageQuestions: [
    {
      id: 'platform',
      question: 'Which account was compromised?',
      options: [
        { value: 'google', label: 'Google / Gmail Account' },
        { value: 'instagram', label: 'Instagram' },
        { value: 'facebook', label: 'Facebook' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
    },
    {
      id: 'access',
      question: 'Can you still sign in?',
      options: [
        { value: 'locked-out', label: 'Locked out (password/email/phone changed)' },
        { value: 'still-in', label: 'Still signed in, but suspicious activity or hacker active' },
      ],
    },
  ],
  triageAdvisories: [
    {
      id: 'ah-google',
      appliesWhen: { platform: ['google'] },
      tone: 'info',
      title: 'Google Account Recovery Tip',
      summary:
        'Run accounts.google.com/signin/recovery from a phone/laptop and Wi-Fi network you regularly used before the hack—Google does not offer phone or email support for consumer account recovery.',
      highlightedChannelIds: ['google-recovery-channel'],
    },
    {
      id: 'ah-whatsapp',
      appliesWhen: { platform: ['whatsapp'] },
      tone: 'warning',
      title: 'WhatsApp Takeover Rule',
      summary:
        'Changing your email password will NOT log a hacker out of WhatsApp. You must re-register your phone number in WhatsApp using the 6-digit SMS code to kick out the other session immediately.',
      highlightedActionIds: ['ah-wa-reregister'],
      highlightedChannelIds: ['whatsapp-recovery-channel'],
    },
    {
      id: 'ah-meta-email',
      appliesWhen: { platform: ['instagram', 'facebook'], access: ['locked-out'] },
      tone: 'warning',
      title: 'Check Your Original Email Inbox Immediately',
      summary:
        'When a hacker changes your Instagram or Facebook email, Meta sends a security alert (e.g., from security@mail.instagram.com) containing a "Secure my account" / "Revert this change" link.',
      highlightedActionIds: ['ah-revert-email'],
    },
  ],
  doNow: [
    {
      id: 'ah-secure-email',
      title: 'Secure your primary Gmail / email account first',
      instruction:
        'Your email is the master key to every other account. If you still have email access, change its password immediately, sign out unrecognized devices, and enable 2-Step Verification.',
      warning: 'If your Gmail itself was hacked, start recovery at accounts.google.com/signin/recovery from a familiar device and home Wi-Fi.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'google-recovery',
      howToId: 'password-hygiene',
    },
    {
      id: 'ah-revert-email',
      title: 'Check your previous email inbox for "Revert this change" security alerts',
      instruction:
        'Search your email inbox for alerts from Instagram (security@mail.instagram.com) or Facebook notifying you of an email/password change and click the official "Secure my account" / "This wasn’t me" link.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'instagram-help',
      howToId: 'account-recovery-flow',
      appliesWhen: { platform: ['instagram', 'facebook'] },
    },
    {
      id: 'ah-wa-reregister',
      title: 'For WhatsApp: Re-register your phone number with the 6-digit SMS code',
      instruction:
        'Open WhatsApp, enter your mobile number, and enter the 6-digit SMS verification code (NEVER share this code). This automatically logs out the attacker. If they set an unknown Two-Step Verification PIN, WhatsApp requires waiting 7 days after SMS verification to reset it.',
      isUrgent: true,
      kind: 'official-procedure',
      sourceId: 'whatsapp-faq',
      howToId: 'whatsapp-reregister',
      appliesWhen: { platform: ['whatsapp'] },
    },
    {
      id: 'ah-warn-contacts',
      title: 'Warn friends and family if the hacker is asking them for money',
      instruction:
        'Send a quick broadcast or status from another trusted channel warning contacts not to send UPI money, OTPs, or click links sent from your compromised account.',
      isUrgent: true,
      kind: 'safety-guidance',
      howToId: 'avoid-recovery-fake-police-scams',
    },
    {
      id: 'ah-official-recovery',
      title: 'Run the platform’s official hacked-account flow',
      instruction:
        'Use facebook.com/hacked (Facebook), Instagram login "Get help logging in" -> "Need more help?" (Instagram), or accounts.google.com/signin/recovery (Google).',
      kind: 'official-procedure',
      sourceId: 'facebook-hacked',
      howToId: 'account-recovery-flow',
    },
  ],
  evidenceChecklist: [
    {
      id: 'ah-ev-profile',
      label: 'Exact username, profile URL, and original email/phone linked to the account',
      detail: 'Copy your profile URL and original account details before the hacker renames the handle.',
      whyItMatters: 'Needed for impersonation reporting and cybercrime.gov.in filings.',
    },
    {
      id: 'ah-ev-alerts',
      label: 'Security alert emails showing login IP/location or credential changes',
      detail: 'Do not delete emails from Google/Meta saying "New login" or "Email changed"—keep headers and timestamps.',
      whyItMatters: 'Establishes unauthorized access timestamps for cyber police.',
    },
    {
      id: 'ah-ev-scams',
      label: 'Screenshots from friends showing scam posts or UPI demands sent by the hacker',
      detail: 'Ask trusted contacts to screenshot any fraudulent messages or crypto/UPI posts made from your account.',
      whyItMatters: 'Protects you legally if the hacker defrauds others using your identity.',
    },
  ],
  relevantHelplineIds: ['1930', '112'],
  reportingChannels: [
    {
      id: 'google-recovery-channel',
      name: 'Google Account Recovery & Security Help',
      category: 'platform',
      isPrimary: true,
      url: 'https://accounts.google.com/signin/recovery',
      jurisdictionLabel: 'Google LLC (Official)',
      description: 'Official automated recovery flow for compromised Gmail and Google accounts.',
      prepareBeforeReporting: ['A device and Wi-Fi network you previously used with the account, plus any backup phone/recovery email.'],
      submissionSteps: [
        'Visit accounts.google.com/signin/recovery.',
        'Answer every prompt as accurately as possible without skipping unnecessarily.',
        'Once back in, visit support.google.com/accounts guidance to revoke suspicious third-party app access and Gmail forwarding filters.',
      ],
      sourceId: 'google-recovery',
      appliesWhen: { platform: ['google'] },
    },
    {
      id: 'instagram-recovery-channel',
      name: 'Instagram Hacked Account Help & In-App Recovery',
      category: 'platform',
      isPrimary: true,
      url: 'https://help.instagram.com/',
      jurisdictionLabel: 'Meta Platforms (Official)',
      description: 'Official recovery documentation including video-selfie identity verification when email/phone are changed.',
      prepareBeforeReporting: ['Your original username, email, phone number, and access to the device you used previously.'],
      submissionSteps: [
        'On the Instagram login screen tap "Get help logging in" (Android) or "Forgot password?" (iOS) -> enter username -> tap "Need more help?".',
        'Follow prompts to submit a video selfie if the attacker changed both email and phone.',
        'Check help.instagram.com for updated hacked-account workflows.',
      ],
      sourceId: 'instagram-help',
      appliesWhen: { platform: ['instagram'] },
    },
    {
      id: 'facebook-recovery-channel',
      name: 'Facebook Hacked Account Portal (facebook.com/hacked)',
      category: 'platform',
      isPrimary: true,
      url: 'https://www.facebook.com/hacked',
      jurisdictionLabel: 'Meta Platforms (Official)',
      description: 'Official Meta flow to secure a compromised Facebook account, review logins, and revert unauthorized changes.',
      prepareBeforeReporting: ['Your registered email/phone or profile link and government ID if prompted during locked-out verification.'],
      submissionSteps: [
        'Open facebook.com/hacked on a browser you have previously logged in from.',
        'Follow the guided prompts to confirm unauthorized access and reset credentials.',
      ],
      sourceId: 'facebook-hacked',
      appliesWhen: { platform: ['facebook'] },
    },
    {
      id: 'whatsapp-recovery-channel',
      name: 'WhatsApp Compromised Account Support',
      category: 'platform',
      isPrimary: true,
      url: 'https://faq.whatsapp.com/',
      jurisdictionLabel: 'WhatsApp LLC (Official)',
      description: 'Official instructions for recovering stolen WhatsApp accounts and contacting support.',
      prepareBeforeReporting: ['Your SIM card active in your phone to receive the 6-digit SMS/call verification code.'],
      submissionSteps: [
        'Re-register your number in WhatsApp immediately using the 6-digit SMS code.',
        'Check Settings -> Linked Devices and log out any unfamiliar WhatsApp Web/Desktop sessions.',
        'If you need direct support, use the Contact Us form at faq.whatsapp.com.',
      ],
      sourceId: 'whatsapp-faq',
      appliesWhen: { platform: ['whatsapp'] },
    },
    {
      id: 'cybercrime-hacking',
      name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
      category: 'government',
      url: 'https://cybercrime.gov.in/',
      phone: '1930',
      jurisdictionLabel: 'Government of India (MHA / I4C)',
      description:
        'File a formal report—especially critical if the hacker is extorting you, impersonating you to defraud contacts for money, or accessed sensitive personal data.',
      prepareBeforeReporting: ['Profile URLs, security alert email screenshots, and screenshots of scam posts sent from your account.'],
      submissionSteps: [
        'Open cybercrime.gov.in and select "Report Other Cyber Crime" (or "Women/Children" if harassment/intimate data is involved).',
        'Submit details and save your Acknowledgement Number—share it with friends if they were scammed so you have an official record.',
      ],
      sourceId: 'cybercrime-portal',
    },
  ],
  fallbackRoutes: [
    {
      id: 'ah-fb-recovery-fails',
      failureConditionLabel: 'Automated account recovery failed or hacker enabled 2FA',
      failureSummary: 'The hacker changed your email/phone and added their own 2FA authenticator, locking you out.',
      primaryChannelRef: 'Platform Self-Service Recovery',
      primaryAction: 'Attempted automated password reset / recovery form',
      alternativeRouteTitle: 'Retry from a previously trusted device + use identity verification / impersonation reporting',
      alternativeSteps: [
        'Retry recovery strictly from a phone/PC and home Wi-Fi network you used for months prior to the hack—new devices often fail risk checks.',
        'On Instagram, select "Need more help?" -> submit a video selfie if available. On Facebook, use facebook.com/help identity verification if offered.',
        'Ask multiple friends to report the hijacked profile as "Pretending to be someone else" or "Hacked / Scam" so the platform freezes it while you recover it.',
      ],
      alternativeUrl: 'https://www.facebook.com/help',
      escalationRouteTitle: 'File a cybercrime complaint to establish legal non-involvement and request takedown',
      escalationSteps: [
        'File a report on cybercrime.gov.in documenting the exact date/time you lost control—this protects you if the hacker sends fraud links to your contacts.',
        'If your hijacked account is actively defrauding contacts for UPI money, notify 1930 and warn contacts immediately.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: ['Original profile URL', 'Security alert emails', 'Screenshots of hacker’s scam messages'],
      followUpInstructions: [
        'NEVER pay anyone on Instagram, Telegram, or X claiming to be an "ethical hacker" or "Meta insider" who can recover your account—100% of those are scams.',
      ],
      caveat: 'Google does not offer live human support for consumer Gmail recovery; Meta recovery depends on passing automated/ID verification.',
      sourceId: 'google-accounts-help',
    },
    {
      id: 'ah-fb-whatsapp-7day',
      failureConditionLabel: 'WhatsApp asks for a Two-Step Verification PIN set by the hacker',
      failureSummary: 'You entered the 6-digit SMS code, so the attacker is logged out, but you cannot open chats for 7 days due to their PIN.',
      primaryChannelRef: 'WhatsApp Re-registration',
      primaryAction: 'Verified phone number via 6-digit SMS code',
      alternativeRouteTitle: 'Confirm attacker is already kicked out & wait out the 7-day reset safely',
      alternativeSteps: [
        'Once you enter the 6-digit SMS code, the attacker is already logged out of your WhatsApp account—they cannot continue sending messages while you wait.',
        'Do NOT uninstall or keep requesting codes excessively (which can trigger rate-limits). Wait the 7 days from SMS verification, then tap "Forgot PIN" -> reset without PIN.',
        'Meanwhile, notify contacts via SMS/phone call that your WhatsApp was temporarily compromised.',
      ],
      alternativeUrl: 'https://faq.whatsapp.com/',
      escalationRouteTitle: 'Enable SIM lock and check for call-forwarding / SIM-swap',
      escalationSteps: [
        'Verify with your mobile carrier that no unauthorized SIM swap or call forwarding was set up on your number.',
        'File on cybercrime.gov.in if the attacker defrauded any of your contacts.',
      ],
      escalationUrl: 'https://cybercrime.gov.in/',
      requiredEvidence: ['Screenshots of suspicious messages sent to contacts', 'Time of takeover'],
      followUpInstructions: ['Immediately set your own 6-digit Two-Step Verification PIN and add a recovery email once the 7 days finish.'],
      caveat: 'WhatsApp enforces the 7-day wait strictly for security; support cannot bypass it early.',
      sourceId: 'whatsapp-faq',
    },
  ],
  secureYourself: [
    {
      id: 'ah-sec-passwords',
      domain: 'password',
      title: 'Change reused passwords on banking, UPI, and other social accounts immediately',
      instruction:
        'If you reused the hacked password anywhere else, change every matching password immediately—starting with email, banking, and payment apps.',
      howToId: 'password-hygiene',
    },
    {
      id: 'ah-sec-sessions',
      domain: 'account',
      title: 'Log out all active sessions and check email forwarding / connected apps',
      instruction:
        'In Gmail/Outlook, check Settings -> Forwarding and POP/IMAP to ensure the attacker did not leave a hidden email-forwarding rule, and remove unknown third-party app permissions.',
      sourceId: 'google-accounts-help',
      howToId: 'audit-devices-sessions',
    },
    {
      id: 'ah-sec-2fa',
      domain: '2fa',
      title: 'Enable app-based Two-Factor Authentication (2FA) or Passkeys',
      instruction:
        'Use an authenticator app or passkey on Google, Instagram, and Facebook, and enable WhatsApp Two-Step Verification PIN.',
      howToId: 'enable-2fa',
    },
  ],
  nextSteps: [
    {
      id: 'ah-next-monitor',
      phase: 'immediate-followup',
      title: 'Review sent folders, archived posts, and linked bank/UPI apps',
      instruction: 'Check your email Sent/Trash folders and social DMs to see what data was accessed or who received phishing links.',
    },
    {
      id: 'ah-next-track',
      phase: 'complaint-tracking',
      title: 'Keep your cybercrime.gov.in Acknowledgement Number if scams occurred',
      instruction:
        'If contacts lost money via your hacked account, keep your Acknowledgement Number handy to share with investigating officers.',
      sourceId: 'cybercrime-portal',
    },
  ],
  sourceIds: ['google-recovery', 'google-accounts-help', 'instagram-help', 'facebook-hacked', 'facebook-help', 'whatsapp-faq', 'cybercrime-portal'],
  lastReviewed: '2026-12-12',
}
