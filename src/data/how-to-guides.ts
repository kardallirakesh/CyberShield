import type { HowToGuide } from '../types/incident'

export const HOW_TO_GUIDES: Record<string, HowToGuide> = {
  'privacy-lockdown': {
    id: 'privacy-lockdown',
    title: 'Lock Down Social & Messaging Privacy Controls',
    summary:
      'Restrict who can view your profile, friend/follower lists, tags, and messages so harassers cannot reach your contacts.',
    platforms: [
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Profile (bottom-right)', 'Menu (≡ top-right)', 'Settings and activity'],
        steps: [
          'Go to Account privacy and turn ON Private account.',
          'Go back to Settings and activity → Messages and story replies → Message controls, and set message requests from non-followers to Don’t receive requests (or Only followers).',
          'Go to Tags and mentions → select Allow tags only from people you follow (or Don’t allow tags).',
          'If facing a surge of abuse, open Limit interactions and turn it ON temporarily for recent followers and non-followers.',
        ],
        verifyChange:
          'Your profile header shows a padlock icon next to your username, and Private account appears switched ON.',
        ifUnavailable:
          'Business or Creator accounts cannot be set to Private. Switch back via Settings and activity → Account type and tools → Switch to personal account first.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Privacy & Safety Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Menu (≡ / profile icon)', 'Settings & privacy', 'Settings', 'Audience and visibility'],
        steps: [
          'Tap How people find and contact you → Who can see your friends list? and change it to Only me.',
          'Under Audience and visibility → Posts, check Who can see your future posts and set it to Friends (and use Limit Past Posts if needed).',
          'Under Profile and tagging, set Who can post on your profile and Who can see posts you’re tagged in to Friends or Only me.',
        ],
        verifyChange:
          'Open your profile → tap (...) → View As to confirm strangers can no longer see your friends list or private posts.',
        ifUnavailable:
          'In India, Facebook also offers Lock Profile on your profile (...) menu in mobile apps—if visible, tap Lock Profile for one-step friend-only protection.',
        docUrl: 'https://www.facebook.com/help',
        docLabel: 'Facebook Privacy Help Center',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-help',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Settings (or ⋮ → Settings on Android)', 'Privacy'],
        steps: [
          'Tap Profile photo, About, and Last seen & online → set each to My contacts (or Nobody / My contacts except...).',
          'Tap Groups → select My contacts (or My contacts except...) so strangers cannot add you to random groups.',
          'Tap Calls → turn ON Silence unknown callers so calls from unsaved numbers do not ring.',
        ],
        verifyChange:
          'Under Settings → Privacy, Profile photo, About, and Groups show My contacts (or Nobody), and Silence unknown callers is toggled ON.',
        ifUnavailable:
          'If Silence unknown callers does not appear, update WhatsApp from Google Play Store or Apple App Store to the latest version.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Privacy Settings FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['More / Profile icon', 'Settings and privacy', 'Privacy and safety'],
        steps: [
          'Tap Audience and tagging → turn ON Protect your posts so only approved followers see your posts.',
          'In Audience and tagging → Photo tagging, turn tagging OFF or restrict it to Only people you follow.',
          'Go back to Privacy and safety → Direct messages → set Allow message requests from to No one (or Verified/People you follow only).',
        ],
        verifyChange:
          'A padlock icon appears next to your display name, and new posts cannot be reposted publicly.',
        ifUnavailable:
          'If menu labels differ slightly on web vs. mobile app, open x.com/settings/privacy_and_safety on a desktop or mobile browser.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Privacy & Safety Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Me (profile icon)', 'Settings & Privacy', 'Visibility'],
        steps: [
          'Under Visibility of your profile & network, tap Connections (Who can see your connections) and set it to Only you (or Your connections).',
          'Under Profile viewing options, choose Private mode if you do not want stalkers notified when you check or document profiles.',
          'Go to Data privacy → Who can reach you → Messages / Invitations to connect and tighten who can send you InMail or connection requests.',
        ],
        verifyChange:
          'Connections visibility reads Only you under Settings & Privacy → Visibility.',
        ifUnavailable:
          'If using the mobile app and an option is hidden, open linkedin.com/mypreferences/d/categories/visibility in your browser.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Visibility & Privacy Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'enable-2fa': {
    id: 'enable-2fa',
    title: 'Turn On Two-Factor Authentication (2FA / 2SV)',
    summary:
      'Add a second sign-in check (authenticator app, passkey, or PIN) so a stolen password alone cannot unlock your account.',
    platforms: [
      {
        platform: 'google',
        label: 'Google / Gmail',
        menuPath: ['myaccount.google.com', 'Security', 'How you sign in to Google', '2-Step Verification'],
        steps: [
          'Sign in at myaccount.google.com and select Security from the menu.',
          'Under How you sign in to Google, click 2-Step Verification and enter your password if asked.',
          'Follow the prompts to turn ON 2-Step Verification—prefer an Authenticator app (or Passkey) over SMS alone, and save your backup codes offline.',
        ],
        verifyChange:
          'Under Security → How you sign in to Google, 2-Step Verification shows a green "On" status with a date.',
        ifUnavailable:
          'If your account is a school or work Google Workspace account and 2-Step Verification is locked, contact your organization’s IT administrator immediately.',
        docUrl: 'https://support.google.com/accounts',
        docLabel: 'Google 2-Step Verification Guide',
        lastVerified: '2026-12-12',
        sourceId: 'google-accounts-help',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Profile', 'Menu (≡)', 'Settings and activity', 'Accounts Center', 'Password and security', 'Two-factor authentication'],
        steps: [
          'Open Accounts Center → Password and security → Two-factor authentication.',
          'Select your Instagram account.',
          'Choose Authentication app (recommended) or Text message / WhatsApp, complete the code check, and save your Recovery codes safely offline.',
        ],
        verifyChange:
          'Returning to Two-factor authentication shows Authentication app (or SMS) listed as On.',
        ifUnavailable:
          'If Accounts Center does not load in the app, update Instagram or manage Meta security from accountscenter.instagram.com.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Two-Factor Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Menu (≡)', 'Settings & privacy', 'Settings', 'Accounts Center', 'Password and security', 'Two-factor authentication'],
        steps: [
          'Open Settings → Accounts Center → Password and security → Two-factor authentication.',
          'Select your Facebook profile.',
          'Pick Authentication app (recommended) or Text message, confirm the verification code, and download/write down Recovery codes.',
        ],
        verifyChange:
          'Facebook shows Two-factor authentication is on under Password and security.',
        ifUnavailable:
          'If you just logged in from a brand-new device, Meta may temporarily block changing 2FA settings for security—retry from a previously used phone or computer.',
        docUrl: 'https://www.facebook.com/help',
        docLabel: 'Facebook Security Help',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-help',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Settings', 'Account', 'Two-step verification'],
        steps: [
          'Open WhatsApp → Settings → Account → Two-step verification.',
          'Tap Turn on (or Create PIN) and enter a 6-digit PIN you do not use for banking or phone unlock.',
          'Add a personal email address you control so you can reset the PIN if forgotten.',
        ],
        verifyChange:
          'Two-step verification displays "Two-step verification is on" with options to Change PIN or Change email address.',
        ifUnavailable:
          'If a hacker enabled an unknown PIN on your recovered number, you must wait 7 days after SMS verification before tapping Forgot PIN to reset it.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Two-Step Verification FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'apple',
        label: 'Apple / iCloud',
        menuPath: ['iPhone Settings', '[Your Name]', 'Sign-In & Security', 'Two-Factor Authentication'],
        steps: [
          'Open Settings on your iPhone/iPad and tap your name at the top.',
          'Tap Sign-In & Security.',
          'Check Two-Factor Authentication; if off, tap Turn On Two-Factor Authentication and confirm your trusted phone number.',
        ],
        verifyChange:
          'Under Sign-In & Security, Two-Factor Authentication shows "On".',
        ifUnavailable:
          'Most newer Apple Accounts already have 2FA permanently enabled; verify your Trusted Phone Numbers list under Sign-In & Security contains only numbers you control.',
        docUrl: 'https://support.apple.com/guide/personal-safety/welcome/web',
        docLabel: 'Apple Personal Safety Guide',
        lastVerified: '2026-12-12',
        sourceId: 'apple-personal-safety',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['More / Profile icon', 'Settings and privacy', 'Security and account access', 'Security', 'Two-factor authentication'],
        steps: [
          'Open Settings and privacy → Security and account access → Security → Two-factor authentication.',
          'Toggle ON Authentication app (free for all accounts) or Security key.',
          'Scan the QR code in your authenticator app, enter the 6-digit code, and save the single-use backup code offline.',
        ],
        verifyChange:
          'Authentication app shows checked/enabled inside the Two-factor authentication menu.',
        ifUnavailable:
          'Text message (SMS) 2FA on X may require X Premium—use Authentication app instead, which is free and stronger against SIM-swap attacks.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Two-Factor Authentication Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Me', 'Settings & Privacy', 'Sign in & security', 'Two-step verification'],
        steps: [
          'Tap your Me profile icon → Settings & Privacy → Sign in & security.',
          'Select Two-step verification (listed as Two-factor authentication) and tap Turn on.',
          'Choose Authenticator app (recommended) or Phone number (SMS) and confirm the code.',
        ],
        verifyChange:
          'Two-step verification status reads On under Sign in & security.',
        ifUnavailable:
          'Ensure a verified primary email or phone number is saved under Sign in & security first, or open linkedin.com/mypreferences/d/settings-sign-in-security.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Two-Step Verification Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'audit-devices-sessions': {
    id: 'audit-devices-sessions',
    title: 'Audit Connected Devices, Linked Sessions & Third-Party Apps',
    summary:
      'Check if someone else is silently logged into your cloud photos, email, messaging, or social accounts and sign them out immediately.',
    platforms: [
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Settings (or ⋮ on Android)', 'Linked devices'],
        steps: [
          'Open WhatsApp → tap ⋮ (Android) or Settings (iOS) → Linked devices.',
          'Check every listed browser (Chrome, Edge, Safari) or desktop/tablet session.',
          'Tap any unfamiliar or unused device and select Log out.',
        ],
        verifyChange:
          'Only devices you actively recognize remain under Linked devices (or none are listed).',
        ifUnavailable:
          'Also check Settings → Account → Two-step verification → Trusted devices if available, and re-register via SMS if you suspect unauthorized access.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Linked Devices FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'google',
        label: 'Google / Gmail / Google Photos',
        menuPath: ['myaccount.google.com', 'Security', 'Your devices → Manage all devices'],
        steps: [
          'Open myaccount.google.com → Security → scroll to Your devices → click Manage all devices.',
          'Click any unfamiliar phone, laptop, or unknown browser session and click Sign out.',
          'Return to Security → scroll to Data sharing with third-party apps & services (or Manage third-party access) and remove any app you do not recognize.',
        ],
        verifyChange:
          'Only your own phones/computers show as signed in under Your devices.',
        ifUnavailable:
          'If an unknown device keeps reappearing after signing out, change your Google password immediately and check for unknown browser extensions on your PC.',
        docUrl: 'https://support.google.com/accounts',
        docLabel: 'Google Devices & Third-Party Access Help',
        lastVerified: '2026-12-12',
        sourceId: 'google-accounts-help',
      },
      {
        platform: 'apple',
        label: 'Apple / iCloud',
        menuPath: ['iPhone Settings', '[Your Name]', 'Devices list (scroll down)'],
        steps: [
          'Open iPhone/iPad Settings and tap your name at the top.',
          'Scroll down to the list of devices signed into your Apple Account.',
          'Tap any unfamiliar iPhone, iPad, or Mac and tap Remove from Account, then change your Apple Account password.',
        ],
        verifyChange:
          'The unfamiliar device disappears from your Apple Account list.',
        ifUnavailable:
          'If you do not own an Apple device right now, sign in at account.apple.com on a browser to inspect and remove devices.',
        docUrl: 'https://support.apple.com/guide/personal-safety/welcome/web',
        docLabel: 'Apple Account Devices & Safety Check',
        lastVerified: '2026-12-12',
        sourceId: 'apple-personal-safety',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Settings and activity', 'Accounts Center', 'Password and security', 'Where you’re logged in'],
        steps: [
          'Open Settings and activity → Accounts Center → Password and security.',
          'Tap Where you’re logged in and select your Instagram account.',
          'Tap Select devices to log out and remove every unfamiliar location or device.',
        ],
        verifyChange:
          'Only your current device and expected locations appear under Where you’re logged in.',
        ifUnavailable:
          'Immediately change your Instagram password inside Password and security—changing password also invalidates stolen sessions.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Security Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Settings & privacy', 'Settings', 'Accounts Center', 'Password and security', 'Where you’re logged in'],
        steps: [
          'Open Settings → Accounts Center → Password and security → Where you’re logged in.',
          'Select your Facebook account and review active devices/cities.',
          'Select unfamiliar sessions and tap Log out.',
        ],
        verifyChange:
          'Unknown sessions no longer appear in Where you’re logged in.',
        ifUnavailable:
          'Also check Settings → Your activity → Apps and websites to remove third-party logins connected to Facebook.',
        docUrl: 'https://www.facebook.com/help',
        docLabel: 'Facebook Active Sessions Help',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-help',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['Settings and privacy', 'Security and account access', 'Apps and sessions', 'Sessions'],
        steps: [
          'Go to Settings and privacy → Security and account access → Apps and sessions.',
          'Open Sessions and tap Log out of all other sessions if any unknown login appears.',
          'Open Connected apps and revoke access for unfamiliar third-party apps.',
        ],
        verifyChange:
          'Only your current active session remains listed under Sessions.',
        ifUnavailable:
          'Change your X password immediately under Your account → Change your password to force-close active tokens.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Apps and Sessions Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Me', 'Settings & Privacy', 'Sign in & security', 'Where you’re signed in'],
        steps: [
          'Open Settings & Privacy → Sign in & security → Where you’re signed in.',
          'Review every active session’s city and browser.',
          'Click Sign out next to unfamiliar sessions (or Sign out of all sessions).',
        ],
        verifyChange:
          'Only your current browser/device session remains active.',
        ifUnavailable:
          'Open linkedin.com/mypreferences/d/settings-sign-in-security directly and change your password.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Sign-In & Security Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'password-hygiene': {
    id: 'password-hygiene',
    title: 'Reset Reused Passwords & Check Hidden Email Rules',
    summary:
      'Replace compromised or reused passwords with unique passphrases and ensure attackers did not leave email forwarding rules behind.',
    platforms: [
      {
        platform: 'google',
        label: 'Google / Gmail',
        menuPath: ['Gmail (web)', 'Settings gear (⚙)', 'See all settings', 'Forwarding and POP/IMAP'],
        steps: [
          'First change your Google password at myaccount.google.com → Security → Password (use a unique 12+ character passphrase never used elsewhere).',
          'Open Gmail on a browser → click the Settings gear (⚙) → See all settings.',
          'Open the Forwarding and POP/IMAP tab and verify no unknown email address is set under Forwarding (select Disable forwarding and click Save Changes if found).',
          'Also check the Filters and Blocked Addresses tab for any filter auto-deleting or forwarding bank/security emails.',
        ],
        verifyChange:
          'Forwarding shows Disabled (or no unknown address), and no suspicious filter exists.',
        ifUnavailable:
          'Gmail Forwarding and Filters settings are easiest to inspect on a desktop browser or by requesting Desktop Site in your mobile browser.',
        docUrl: 'https://support.google.com/accounts',
        docLabel: 'Google Account & Gmail Security Help',
        lastVerified: '2026-12-12',
        sourceId: 'google-accounts-help',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Settings and activity', 'Accounts Center', 'Password and security', 'Change password'],
        steps: [
          'Open Accounts Center → Password and security → Change password.',
          'Select your Instagram account, enter your current password, and set a brand-new unique password.',
          'Also check Accounts Center → Personal details → Contact info to ensure no unfamiliar email or phone number was added.',
        ],
        verifyChange:
          'Contact info lists only your own email and phone number.',
        ifUnavailable:
          'If you forgot or lost your current password, use "Forgot password?" on the login screen instead.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Password Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Settings & privacy', 'Settings', 'Accounts Center', 'Password and security', 'Change password'],
        steps: [
          'Open Accounts Center → Password and security → Change password and select Facebook.',
          'Enter a unique password not used on Gmail, banking, or Instagram.',
          'Check Accounts Center → Personal details → Contact info and remove any unknown email/phone added by an intruder.',
        ],
        verifyChange:
          'Only your verified email and mobile number appear under Contact info.',
        ifUnavailable:
          'If your password was already changed by someone else, go directly to facebook.com/hacked.',
        docUrl: 'https://www.facebook.com/hacked',
        docLabel: 'Facebook Hacked Account Flow',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-hacked',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['Settings and privacy', 'Your account', 'Change your password'],
        steps: [
          'Open Settings and privacy → Your account → Change your password.',
          'Set a unique password not shared with any other site.',
          'Check Your account → Account information to confirm your email and phone number have not been altered.',
        ],
        verifyChange:
          'Account information shows your own email and phone number.',
        ifUnavailable:
          'If locked out, use "Forgot password?" on x.com/i/flow/password_reset.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Password & Account Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Me', 'Settings & Privacy', 'Sign in & security', 'Change password'],
        steps: [
          'Open Settings & Privacy → Sign in & security → Change password.',
          'Create a unique password and check the box to sign out of other sessions if offered.',
          'Verify Email addresses and Phone numbers under Sign in & security contain only yours.',
        ],
        verifyChange:
          'Only your email and phone appear under Sign in & security.',
        ifUnavailable:
          'Use Forgot Password from linkedin.com/login if your current password no longer works.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Account Security Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'stop-location-sharing': {
    id: 'stop-location-sharing',
    title: 'Turn Off Live Location Sharing & Run Safety Check',
    summary:
      'Immediately stop real-time GPS location sharing across phones, messaging apps, and maps.',
    platforms: [
      {
        platform: 'apple',
        label: 'Apple / iPhone (Safety Check)',
        menuPath: ['Settings', 'Privacy & Security', 'Safety Check'],
        steps: [
          'Open iPhone Settings → Privacy & Security → Safety Check.',
          'Tap Emergency Reset (stops sharing with ALL people and apps immediately) OR Manage Sharing & Access to review individual people and apps.',
          'Confirm stopping Find My location sharing, Shared Albums, and any unfamiliar app location permissions.',
        ],
        verifyChange:
          'Open the Find My app → People tab to confirm "No location shared" or only trusted family remain.',
        ifUnavailable:
          'On iOS 15 or older (before Safety Check), open Settings → Privacy → Location Services → Share My Location and toggle OFF Find My / individual contacts.',
        docUrl: 'https://support.apple.com/guide/personal-safety/welcome/web',
        docLabel: 'Apple Safety Check Guide',
        lastVerified: '2026-12-12',
        sourceId: 'apple-personal-safety',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Settings', 'Privacy', 'Live location'],
        steps: [
          'Open WhatsApp → Settings → Privacy → Live location.',
          'Review every chat currently receiving your live location.',
          'Tap Stop sharing.',
        ],
        verifyChange:
          'Live location screen reads "You aren’t sharing live location in any chats."',
        ifUnavailable:
          'You can also open an individual chat showing a live location map and tap Stop Sharing directly inside the message bubble.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Live Location Help',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'google',
        label: 'Google Maps & Android',
        menuPath: ['Google Maps', 'Profile picture (top-right)', 'Location sharing'],
        steps: [
          'Open Google Maps → tap your profile icon in the top-right → tap Location sharing.',
          'For each person listed as receiving your location, tap their icon and select Stop.',
          'Also check Android Settings → Location → App permissions to revoke Always Allow location from suspicious apps.',
        ],
        verifyChange:
          'Google Maps → Location sharing shows no active shares.',
        ifUnavailable:
          'You can also manage location sharing from a browser at maps.google.com under Menu (≡) → Location sharing.',
        docUrl: 'https://support.google.com/accounts',
        docLabel: 'Google Account & Location Help',
        lastVerified: '2026-12-12',
        sourceId: 'google-accounts-help',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Phone Settings', 'Apps / Privacy', 'Instagram → Location'],
        steps: [
          'In your phone’s Settings (Android or iOS), open Location permissions for Instagram and set it to Never (or Ask Next Time).',
          'In Instagram DMs / Notes map (if enabled in your region), check Map settings and switch location sharing to No one / Hidden.',
        ],
        verifyChange:
          'Phone Settings confirms Location permission for Instagram is Never.',
        ifUnavailable:
          'Avoid tagging specific cafés, gyms, or home neighborhoods in Stories until 24+ hours after leaving.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Privacy Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
    ],
  },

  'platform-reporting-abuse': {
    id: 'platform-reporting-abuse',
    title: 'Report Abuse, Harassment, Blackmail or Private Media In-App',
    summary:
      'Submit an official platform report BEFORE blocking so moderators receive the offending post/message context.',
    platforms: [
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Offending Post / Profile / Message', 'Three dots (⋯)', 'Report'],
        steps: [
          'Save screenshots and copy the profile/post URL first (⋯ → Copy link).',
          'Tap ⋯ on the post, profile, or hold down on the abusive DM → tap Report.',
          'Choose Nudity or sexual activity (for intimate images), Bullying or harassment, or Scam/Extortion and submit.',
          'Tap Block on the next screen.',
        ],
        verifyChange:
          'You receive an on-screen confirmation ("Thanks for letting us know") and can check status under Settings and activity → Support Requests → Reports.',
        ifUnavailable:
          'If you do not have an Instagram account or the account blocked you, ask a trusted friend to open the URL and submit the report, or use help.instagram.com.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Reporting Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Offending Post / Profile', 'Three dots (⋯)', 'Find support or report'],
        steps: [
          'Copy the post or profile URL and screenshot threats first.',
          'Tap ⋯ on the post or profile → Find support or report.',
          'Select Harassment, Nudity / Sharing private images, or Threatening to share private images and click Submit.',
        ],
        verifyChange:
          'Track report progress in Menu → Help & support → Support Inbox.',
        ifUnavailable:
          'Use facebook.com/help if you cannot access the post directly or need to report without logging in.',
        docUrl: 'https://www.facebook.com/help',
        docLabel: 'Facebook Abuse Reporting Help',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-help',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Open Chat', 'Tap Contact Name / Number', 'Report (and Block)'],
        steps: [
          'Screenshot threatening chats and note the sender’s phone number first.',
          'Tap the contact name/number at the top of the chat → scroll to the bottom.',
          'Tap Report (WhatsApp automatically receives the last 5 messages from that user) and confirm Report and block.',
        ],
        verifyChange:
          'The chat shows "You blocked this contact" and the sender can no longer call or message you.',
        ifUnavailable:
          'To report an individual message specifically, press and hold the message → tap Report.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Reporting FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['Post / Profile / DM', 'Three dots (⋯)', 'Report post / Report @user'],
        steps: [
          'Copy the post link (Share → Copy link) and screenshot before reporting.',
          'Tap ⋯ on the offending post or profile → tap Report.',
          'Choose Abuse & Harassment or Non-consensual nudity / Intimate media and follow the prompts.',
        ],
        verifyChange:
          'X displays a report confirmation and lets you mute or block the account immediately.',
        ifUnavailable:
          'If locked out or reporting without an account, search "Report a violation" on help.x.com.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Abuse Reporting Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Message / Profile / Post', 'More (⋯)', 'Report / Block'],
        steps: [
          'Screenshot threatening messages or copy the profile URL first.',
          'On a profile, click More → Report / Block → Report this profile. Inside a message, click ⋯ → Report.',
          'Select Harassment or inappropriate content and submit.',
        ],
        verifyChange:
          'LinkedIn confirms your report and hides/blocks further messages from that user.',
        ifUnavailable:
          'If reporting a fake or abusive profile while signed out, use LinkedIn Help Center support forms.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Safety Reporting Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'platform-impersonation-report': {
    id: 'platform-impersonation-report',
    title: 'Report a Fake / Impersonating Account',
    summary:
      'Report clones using your name or photos so the platform takes them down and warns contacts.',
    platforms: [
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Fake Profile', 'Three dots (⋯)', 'Report', 'Something about this account', 'Pretending to be someone else'],
        steps: [
          'Copy the fake profile URL (⋯ → Copy profile URL) and screenshot its bio and stolen photo.',
          'Tap ⋯ → Report → Something about this account → Pretending to be someone else → Me.',
          'Post a brief Story/status on your real account warning contacts not to accept requests or send money to the clone.',
        ],
        verifyChange:
          'Report confirmation appears under Settings and activity → Support Requests → Reports.',
        ifUnavailable:
          'If the fake account blocked you or you do not have an Instagram account, use the impersonation web form documented on help.instagram.com (you may be asked for an ID photo).',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Impersonation Help',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['Fake Profile', 'Three dots (⋯)', 'Find support or report', 'Pretending to be someone'],
        steps: [
          'Copy the fake profile link and screenshot it first.',
          'Tap ⋯ below the cover photo → Find support or report → Pretending to be someone → Me.',
          'Submit and optionally block the profile.',
        ],
        verifyChange:
          'Check status in Help & support → Support Inbox.',
        ifUnavailable:
          'If you do not use Facebook, open facebook.com/help and search "Report an imposter account" to file via web form.',
        docUrl: 'https://www.facebook.com/help',
        docLabel: 'Facebook Impersonation Help',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-help',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['Impersonator Chat', 'Contact Name', 'Report & Block'],
        steps: [
          'Ask contacts who received messages from the fake number using your photo to screenshot the chat and phone number.',
          'Open the chat with the impersonator (or ask your contact to) → tap the number → Report and Block.',
          'Warn your contacts via your real number’s Status or broadcast list.',
        ],
        verifyChange:
          'Reported chats send the last 5 messages to WhatsApp for account ban review.',
        ifUnavailable:
          'If the impersonator is calling people from an Indian mobile number, also report the number via Chakshu at sancharsaathi.gov.in.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Impersonation FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
      {
        platform: 'x',
        label: 'X (Twitter)',
        menuPath: ['Fake Profile', 'Three dots (⋯)', 'Report @username', 'Impersonation'],
        steps: [
          'Copy the fake handle and URL first.',
          'Tap ⋯ on the fake profile → Report → Pretending to be me or someone else.',
          'Complete the steps (or follow help.x.com impersonation form if ID verification is requested).',
        ],
        verifyChange:
          'X emails or notifies you in Support notifications once reviewed.',
        ifUnavailable:
          'Use the impersonation form at help.x.com if you do not have an X account.',
        docUrl: 'https://help.x.com/',
        docLabel: 'X Impersonation Policy & Help',
        lastVerified: '2026-12-12',
        sourceId: 'x-help',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        menuPath: ['Fake Profile', 'More (⋯)', 'Report / Block', 'This person is impersonating someone'],
        steps: [
          'Copy the fake LinkedIn profile URL and screenshot it.',
          'Click More → Report / Block → Report this profile → Pretending to be someone else / Fake profile.',
        ],
        verifyChange:
          'LinkedIn sends a case confirmation email to your registered address.',
        ifUnavailable:
          'If you cannot view the profile because they blocked you, ask a colleague to copy the URL and submit LinkedIn’s impersonation report via linkedin.com/help/linkedin.',
        docUrl: 'https://www.linkedin.com/help/linkedin',
        docLabel: 'LinkedIn Fake Profile Reporting Help',
        lastVerified: '2026-12-12',
        sourceId: 'linkedin-help',
      },
    ],
  },

  'account-recovery-flow': {
    id: 'account-recovery-flow',
    title: 'Recover a Hacked Account Using Official Flows',
    summary:
      'Use only official platform recovery portals from a familiar device and Wi-Fi network—never pay third-party "recovery agents."',
    platforms: [
      {
        platform: 'google',
        label: 'Google / Gmail',
        menuPath: ['accounts.google.com/signin/recovery', 'Follow Verification Prompts'],
        steps: [
          'Use a phone or computer and home Wi-Fi network where you previously signed into this Google account.',
          'Open accounts.google.com/signin/recovery and enter your Gmail address.',
          'Answer every question carefully (try your best guess on previous passwords or recovery phone/email—do not skip unnecessarily).',
          'Once recovered, immediately change your password, remove unknown devices, and check Gmail Forwarding.',
        ],
        verifyChange:
          'You regain access and see your inbox and Security settings on myaccount.google.com.',
        ifUnavailable:
          'Google provides no phone, chat, or email support for consumer account recovery. Wait 24–48 hours and retry strictly from your most familiar device/Wi-Fi.',
        docUrl: 'https://accounts.google.com/signin/recovery',
        docLabel: 'Google Account Recovery Portal',
        lastVerified: '2026-12-12',
        sourceId: 'google-recovery',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        menuPath: ['Instagram Login Screen', 'Get help logging in / Forgot password?', 'Need more help?'],
        steps: [
          'First check your original email inbox for an alert from security@mail.instagram.com and tap "Secure my account" / revert email change if present.',
          'If that link expired, open the Instagram app login screen → tap Get help logging in (Android) or Forgot password? (iOS).',
          'Enter your username, email, or phone → tap Need more help? at the bottom.',
          'Follow prompts to confirm identity (including submitting a video selfie if the hacker changed your contact info).',
        ],
        verifyChange:
          'Instagram emails your verified address with a recovery/password-reset link.',
        ifUnavailable:
          'Check help.instagram.com ("Hacked Instagram account") from a previously used device, and ask friends to report the hijacked account as hacked/impersonation.',
        docUrl: 'https://help.instagram.com/',
        docLabel: 'Instagram Hacked Account Guide',
        lastVerified: '2026-12-12',
        sourceId: 'instagram-help',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        menuPath: ['facebook.com/hacked', 'My account is compromised'],
        steps: [
          'First check your original email inbox for a Facebook "Email changed" security alert and click the "This wasn’t me" link.',
          'Otherwise open facebook.com/hacked on a browser you previously used to log into Facebook.',
          'Follow the guided workflow to identify your account, reset your password, and review recent posts/devices.',
        ],
        verifyChange:
          'You regain access and complete Meta’s automated security review.',
        ifUnavailable:
          'If the hacker changed email, phone, and password, choose "No longer have access to these?" when prompted and follow ID verification steps via facebook.com/help.',
        docUrl: 'https://www.facebook.com/hacked',
        docLabel: 'Facebook Hacked Account Portal',
        lastVerified: '2026-12-12',
        sourceId: 'facebook-hacked',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp',
        menuPath: ['WhatsApp App', 'Enter Your Mobile Number', 'Enter 6-digit SMS Code'],
        steps: [
          'Open WhatsApp on your own phone with your SIM active.',
          'Enter your phone number and verify with the 6-digit SMS or voice call code—never share this code with anyone.',
          'Entering this code immediately logs out the attacker on any other phone.',
        ],
        verifyChange:
          'Your number connects to your phone; if asked for an unfamiliar Two-Step PIN, the attacker is already kicked out.',
        ifUnavailable:
          'If asked for an unknown Two-Step Verification PIN, wait 7 days from the SMS verification without uninstalling WhatsApp, then reset without PIN.',
        docUrl: 'https://faq.whatsapp.com/',
        docLabel: 'WhatsApp Stolen Account FAQ',
        lastVerified: '2026-12-12',
        sourceId: 'whatsapp-faq',
      },
    ],
  },

  'whatsapp-reregister': {
    id: 'whatsapp-reregister',
    title: 'Re-Register Your WhatsApp Number Immediately',
    summary:
      'Use the 6-digit SMS verification code to kick out unauthorized WhatsApp sessions right away.',
    generalSteps: [
      'Make sure your SIM card is active in your phone and can receive SMS or voice calls.',
      'Open WhatsApp, enter your mobile number, and request the 6-digit verification code.',
      'Enter the 6-digit code as soon as it arrives—this automatically signs out the unauthorized user.',
      'If prompted for a Two-Step Verification PIN you did not set, wait 7 days (the attacker is already signed out) and then tap Forgot PIN to reset it.',
      'Once inside, open Settings → Linked devices and log out any unfamiliar WhatsApp Web/Desktop connections.',
    ],
    verifyChange:
      'Your WhatsApp chats open on your phone, and Linked devices shows only sessions you recognize.',
    ifUnavailable:
      'If SMS codes are delayed due to repeated tries, wait for the countdown timer and choose "Call me" instead. If your mobile SIM suddenly shows "No Service", contact your telecom store immediately for a suspected SIM swap.',
    officialDocs: [
      {
        label: 'WhatsApp Compromised Accounts FAQ',
        url: 'https://faq.whatsapp.com/',
        sourceId: 'whatsapp-faq',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'stopncii-hash': {
    id: 'stopncii-hash',
    title: 'Create a Local Image Hash on StopNCII.org (18+)',
    summary:
      'Generate a digital fingerprint on your own device—your intimate photo or video is NEVER uploaded to the internet.',
    generalSteps: [
      'Confirm you are 18 or older and still have the intimate photo or video saved on your phone or computer.',
      'Open https://stopncii.org/ in your browser and select Create Your Case.',
      'Answer the short eligibility questions and select the photo/video from your device.',
      'Wait a few seconds while your browser generates a hash (digital fingerprint) locally on your device—only the hash is sent to participating platforms like Instagram and Facebook.',
      'Write down your Case Number and PIN somewhere safe offline—you need both to check status or withdraw later.',
    ],
    verifyChange:
      'StopNCII displays a confirmation screen with your unique Case Number and lets you set a PIN.',
    ifUnavailable:
      'If you do not possess the photo/video file, do NOT ask the blackmailer for it—report the exact offending URLs directly in-app and file on cybercrime.gov.in instead. If the person depicted was under 18, use Take It Down (takeitdown.ncmec.org).',
    officialDocs: [
      {
        label: 'StopNCII.org Official Portal (International NGO)',
        url: 'https://stopncii.org/',
        sourceId: 'stopncii',
        lastVerified: '2026-12-12',
      },
      {
        label: 'National Cyber Crime Portal (India Police Report)',
        url: 'https://cybercrime.gov.in/',
        sourceId: 'cybercrime-portal',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'takeitdown-hash': {
    id: 'takeitdown-hash',
    title: 'Use Take It Down (Under 18) & Child Helpline 1098',
    summary:
      'Protect minors without uploading or copying explicit media—combine local device hashing with Indian child protection.',
    generalSteps: [
      'Do NOT forward, screenshot, or copy any explicit photo/video involving a minor (under 18).',
      'Involve a trusted parent/guardian or call 1098 (24x7 Child Helpline, integrated with 112) for confidential guidance.',
      'From the device holding the original file, open https://takeitdown.ncmec.org/ and tap Get Started.',
      'Select the file locally so Take It Down creates a hash without uploading the image, and save your Case ID.',
      'File a report on cybercrime.gov.in under "Report Cyber Crime Related to Women/Children" using the perpetrator’s profile URLs, usernames, and threat screenshots (non-explicit).',
    ],
    verifyChange:
      'Take It Down displays your Case ID, and cybercrime.gov.in generates an Acknowledgement Number.',
    ifUnavailable:
      'If the minor no longer has the file on their device, report the exact URLs and perpetrator accounts immediately on cybercrime.gov.in, call 1098, and report the URL inside the platform.',
    officialDocs: [
      {
        label: 'Take It Down (NCMEC — International Non-Profit)',
        url: 'https://takeitdown.ncmec.org/',
        sourceId: 'take-it-down',
        lastVerified: '2026-12-12',
      },
      {
        label: 'National Cyber Crime Reporting Portal',
        url: 'https://cybercrime.gov.in/',
        sourceId: 'cybercrime-portal',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'capture-evidence-safely': {
    id: 'capture-evidence-safely',
    title: 'Capture URLs, Usernames & Threat Screenshots Safely',
    summary:
      'Save the exact proof police and platforms need before blocking or before the perpetrator deletes messages.',
    generalSteps: [
      'Open the perpetrator’s profile or offending post → tap Three dots (⋯) or Share → Copy Link / Copy Profile URL.',
      'Paste the URLs, usernames, phone numbers, or UPI IDs into a private note on your phone (accounts can rename handles later, URLs/IDs preserve proof).',
      'Take uncropped screenshots showing the sender’s handle/number, date, time, and threatening/extortion/fraud messages.',
      'If Telegram is involved, press and hold the specific message → Copy Link (t.me/...) so you can include it in an abuse@telegram.org report.',
      'Never forward or share intimate photos/videos while collecting evidence—only save threat texts, handles, and URLs.',
    ],
    verifyChange:
      'You have a dated folder or note with at least: (1) full URLs/phone numbers, (2) uncropped threat screenshots with timestamps.',
    ifUnavailable:
      'If the perpetrator already deleted messages or blocked you, ask a trusted friend who was in the chat/group or can view the public post to copy the URL and take screenshots for you.',
    officialDocs: [
      {
        label: 'National Cyber Crime Reporting Portal',
        url: 'https://cybercrime.gov.in/',
        sourceId: 'cybercrime-portal',
        lastVerified: '2026-12-12',
      },
      {
        label: 'Telegram Official FAQ & Abuse Guidelines',
        url: 'https://telegram.org/faq',
        sourceId: 'telegram-faq',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'block-mute-no-reply': {
    id: 'block-mute-no-reply',
    title: 'Cut Off Contact & Stop Responding Safely',
    summary:
      'Do not argue, pay, or negotiate—silence and blocking protect your peace and stop extortionists from escalating.',
    generalSteps: [
      'Do NOT reply to threats, insults, or blackmail messages—even to say "stop" or "leave me alone" after you have already saved screenshots.',
      'Never pay money, buy gift cards, or send "one more photo" to satisfy a blackmailer; paying confirms you can be pressured again.',
      'Report the offending profile/chat in-app first, then immediately tap Block (or Restrict/Mute).',
      'If they contact you from new numbers, screenshot without replying, block the new number, and report Indian scam numbers on Sanchar Saathi Chakshu.',
    ],
    verifyChange:
      'The account shows as Blocked, and unknown callers are silenced or filtered.',
    ifUnavailable:
      'If you feel panicked or pressured, step away from the phone for 15 minutes, tell one trusted person, or call Tele-MANAS (14416, 24x7 free confidential counseling).',
    officialDocs: [
      {
        label: 'Sanchar Saathi — Chakshu Fraud Reporting',
        url: 'https://sancharsaathi.gov.in/',
        sourceId: 'sanchar-saathi-chakshu',
        lastVerified: '2026-12-12',
      },
      {
        label: 'Tele-MANAS 24x7 Mental Health Portal',
        url: 'https://telemanas.mohfw.gov.in/',
        sourceId: 'tele-manas',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'financial-card-upi-lock': {
    id: 'financial-card-upi-lock',
    title: 'Block Cards, Lower UPI Limits & Contact Your Bank Officially',
    summary:
      'Stop any further money from leaving your bank account using only verified banking apps or numbers printed on your card.',
    generalSteps: [
      'Open your official bank mobile app → Card Controls / Manage Cards → temporarily Block/Freeze the affected debit or credit card and turn OFF International & Online/E-com transactions.',
      'Open your UPI app (or net banking) → Profile / Bank Accounts → Change UPI PIN and lower daily UPI/NEFT transfer limits if possible.',
      'Call your bank’s toll-free number printed on the back of your debit/credit card or inside the official banking app—NEVER search Google for customer care numbers.',
      'Ask the bank to log a formal Unauthorized Transaction / Fraud Dispute and give you a written Complaint / SR Reference Number.',
    ],
    verifyChange:
      'Your card status shows Blocked/Frozen in the banking app, and you have an SMS or email containing your Bank Complaint Reference Number.',
    ifUnavailable:
      'If your phone or banking app is compromised, turn off internet on that phone, go to your nearest bank branch in person (or call from a family member’s phone) with ID proof, and get a stamped complaint receipt.',
    officialDocs: [
      {
        label: 'RBI Complaint Management System (CMS)',
        url: 'https://cms.rbi.org.in/',
        sourceId: 'rbi-cms',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'financial-call-1930-portal': {
    id: 'financial-call-1930-portal',
    title: 'Call 1930 & File Online on cybercrime.gov.in',
    summary:
      'Report financial fraud immediately with your 12-digit UTR/Transaction ID so authorities can attempt to mark a hold on stolen funds.',
    generalSteps: [
      'Keep these details ready before dialing: your bank name, account number (or UPI ID), exact debit amount, date/time, and the 12-digit UTR / UPI Transaction Reference ID.',
      'Dial 1930 (24x7 across India) and share every fraudulent transaction ID clearly.',
      'Open https://cybercrime.gov.in/ → File a Complaint → Online Financial Fraud → verify your mobile number via OTP.',
      'Upload screenshots of debit SMS, UPI transaction receipts, and bank statement, then submit and save your Acknowledgement Number.',
    ],
    verifyChange:
      'You receive a 1930 Ticket / cybercrime.gov.in Acknowledgement Number via SMS and on screen.',
    ifUnavailable:
      'If 1930 is busy or drops, submit directly on cybercrime.gov.in first without waiting, AND report to your bank immediately. If the website is down, visit your nearest Cyber Crime Police Station with printed UTR receipts.',
    officialDocs: [
      {
        label: 'National Cyber Crime Reporting Portal',
        url: 'https://cybercrime.gov.in/',
        sourceId: 'cybercrime-portal',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'remove-remote-apps-apk': {
    id: 'remove-remote-apps-apk',
    title: 'Isolate Device & Remove Screen-Sharing / Unknown Apps',
    summary:
      'Stop scammers from watching your screen or reading OTP SMS messages through remote-access tools or malicious APKs.',
    generalSteps: [
      'Immediately turn OFF Wi-Fi and Mobile Data (or turn ON Airplane Mode) on the affected phone so remote control stops instantly.',
      'On Android: Open Settings → Apps → See all apps → look for AnyDesk, TeamViewer, QuickSupport, RustDesk, or any unfamiliar app named like "RTO / Bank KYC / Courier / Loan Support" and tap Uninstall.',
      'Also check Settings → Security / Privacy → Device admin apps (or Accessibility services) and turn OFF permissions for any unknown app before uninstalling.',
      'Use a DIFFERENT clean phone to call 1930 and your bank. If unsure whether malware remains, back up safe photos/contacts and Factory Reset the device.',
    ],
    verifyChange:
      'No remote-access or sideloaded APK remains in Settings → Apps, and Device admin / Accessibility shows no unknown apps.',
    ifUnavailable:
      'If an unknown app refuses to uninstall (grayed-out Uninstall button), first disable it under Settings → Security → Device admin apps, then uninstall—or restart in Safe Mode and uninstall.',
    officialDocs: [
      {
        label: 'Google Account Security Checkup',
        url: 'https://support.google.com/accounts',
        sourceId: 'google-accounts-help',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'check-sim-call-forwarding': {
    id: 'check-sim-call-forwarding',
    title: 'Check Unauthorized SIMs & Disable Call Forwarding',
    summary:
      'Verify no unknown mobile numbers are issued on your ID and no calls/OTPs are being forwarded.',
    generalSteps: [
      'Open https://sancharsaathi.gov.in/ → Citizen Centric Services → Know Your Mobile Connections (TAFCOP) and log in with your mobile number + OTP to check if any unknown SIMs exist under your name.',
      'Open your phone’s Dialer app → Settings → Calling accounts / Call forwarding (or check Android/iPhone Call Forwarding settings) and make sure all forwarding options are turned OFF.',
      'If your SIM suddenly loses signal completely ("No Service" / "Emergency Calls Only"), contact your telecom operator immediately to block a suspected SIM swap.',
    ],
    verifyChange:
      'TAFCOP shows only mobile numbers you recognize, and Call Forwarding settings are all disabled.',
    ifUnavailable:
      'If Sanchar Saathi is temporarily busy, call your mobile network’s official customer care or visit an official Airtel/Jio/Vi/BSNL store with Aadhaar/ID to verify active SIMs and disable forwarding.',
    officialDocs: [
      {
        label: 'Sanchar Saathi Portal (DoT, Govt. of India)',
        url: 'https://sancharsaathi.gov.in/',
        sourceId: 'sanchar-saathi-chakshu',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'avoid-recovery-fake-police-scams': {
    id: 'avoid-recovery-fake-police-scams',
    title: 'Spot Follow-Up "Fake Police / Recovery Agent" Scams',
    summary:
      'Scammers frequently re-contact victims pretending to be cyber police, YouTube staff, or refund agents demanding a fee or PIN.',
    generalSteps: [
      'Remember: Real Indian Police, Cyber Cell, RBI, and banks NEVER ask for UPI transfers, "case clearance fees," or "digital arrest" video calls.',
      'Never enter your UPI PIN, scan a QR code, or approve a "Collect Request" to receive a refund—PINs are only required to SEND money.',
      'Verify any caller claiming to be from a police station by hanging up and calling your local Cyber Cell or 1930 independently.',
      'Screenshot fake police/recovery messages and report the phone number on Sanchar Saathi Chakshu (sancharsaathi.gov.in).',
    ],
    verifyChange:
      'You have rejected all fee/PIN requests and verified official communication only through 1930 or cybercrime.gov.in.',
    ifUnavailable:
      'If someone is pressuring you live on a video call claiming "digital arrest" or threatening immediate arrest unless you stay on camera, hang up immediately and dial 112 or 1930.',
    officialDocs: [
      {
        label: 'Sanchar Saathi — Chakshu Portal',
        url: 'https://sancharsaathi.gov.in/',
        sourceId: 'sanchar-saathi-chakshu',
        lastVerified: '2026-12-12',
      },
      {
        label: 'National Cyber Crime Reporting Portal',
        url: 'https://cybercrime.gov.in/',
        sourceId: 'cybercrime-portal',
        lastVerified: '2026-12-12',
      },
    ],
  },

  'personal-safety-location-clues': {
    id: 'personal-safety-location-clues',
    title: 'Protect Offline Safety, Remove Clues & Reach Support',
    summary:
      'Take practical offline steps if someone knows your routine, publishes private details, or causes severe panic.',
    generalSteps: [
      'If anyone threatens physical harm, comes near your home/work, or tracks you offline, move to a safe public/occupied space and call 112 immediately.',
      'Review your public Instagram, LinkedIn, Facebook, and X bios and recent posts—remove workplace/college names, building photos, vehicle plates, and daily check-ins.',
      'Tell one trusted person (family member, friend, hostel warden, or workplace HR/security) so you are not dealing with threats alone.',
      'For free, confidential 24x7 emotional support in English or 20+ Indian languages, call Tele-MANAS at 14416 (or 1800-891-4416). Women can also call 181; minors under 18 can call 1098.',
    ],
    verifyChange:
      'Offline location clues are removed from public bios, and trusted support or helplines are alerted if needed.',
    ifUnavailable:
      'If 14416 is temporarily busy, dial the alternate toll-free number 1800-891-4416 or 181 (Women Helpline) / 1098 (Child Helpline).',
    officialDocs: [
      {
        label: 'Tele-MANAS Official Portal (MoHFW)',
        url: 'https://telemanas.mohfw.gov.in/',
        sourceId: 'tele-manas',
        lastVerified: '2026-12-12',
      },
      {
        label: 'National Commission for Women (NCW)',
        url: 'https://ncwapps.nic.in/',
        sourceId: 'ncw-crms',
        lastVerified: '2026-12-12',
      },
    ],
  },
}

export function getHowToGuide(howToId?: string): HowToGuide | undefined {
  if (!howToId) return undefined
  return HOW_TO_GUIDES[howToId]
}
