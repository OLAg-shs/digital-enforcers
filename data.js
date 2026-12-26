// Digital Enforcers - content data
const SITE_NAME = "Digital Enforcers";

/* ---------- Modules & Lessons ---------- */
const modules = [
  { id: "passwords", icon: "🔑", title: "Passwords & Accounts", desc: "Build strong passwords and protect your accounts.", videoId: "vKPGZHoHX8k", lessons: [
    { title: "Why passwords matter", body: `<h1>Why passwords matter</h1><p>Your password is the key to your digital life. If someone gets it, they can read your email, steal your money, and lock you out.</p><div class="warn-box">Most people use the same password everywhere. One leak = all accounts gone.</div><h2>The 3 rules of safe passwords</h2><ol><li><strong>Long</strong> — at least 12 characters.</li><li><strong>Unique</strong> — never reuse a password.</li><li><strong>Random</strong> — mix letters, numbers, symbols.</li></ol><div class="good-box">A password manager creates and remembers strong passwords for you. Use one.</div>`, realWorld: "In 2024, millions of accounts were taken over because people reused passwords leaked in older breaches. Attackers tried the same password on email, bank, and social apps." },
    { title: "Two-factor authentication (2FA)", body: `<h1>Two-factor authentication</h1><p>2FA means you need two things to log in: your password AND a code from your phone.</p><p>Even if a hacker steals your password, they cannot get in without your phone.</p><h2>How to turn on 2FA</h2><ul><li>Go to account settings of email, bank, social media.</li><li>Find "Security" or "Two-step verification".</li><li>Use an app like Authy or Google Authenticator. Avoid SMS when possible.</li></ul><div class="callout">Tip: Save backup codes in a safe place. If you lose your phone, you need them.</div>`, realWorld: "Colonial Pipeline (2021): a single leaked VPN password with no 2FA let attackers shut down the largest US fuel pipeline for days." },
    { title: "Password managers", body: `<h1>Password managers</h1><p>A password manager is an app that creates and stores strong, unique passwords for every site.</p><ul><li>You remember one master password.</li><li>It fills passwords for you.</li><li>It warns you about reused or weak passwords.</li></ul><div class="good-box">Top options: Bitwarden (free), 1Password, Apple Keychain, Google Password Manager.</div><div class="warn-box">Never share your master password. Write it down and keep it in a safe place, not on your phone.</div>`, realWorld: "LastPass (2022): a developer's home computer was compromised, exposing encrypted vault backups. Users with weak master passwords were at risk." },
    { title: "Credential stuffing", body: `<h1>Credential stuffing</h1><p>Attackers take leaked username/password pairs and try them on many sites automatically.</p><ul><li>If you reuse passwords, one leak exposes many accounts.</li><li>Use unique passwords and a manager.</li><li>Enable 2FA so stolen passwords are not enough.</li></ul><div class="warn-box">Billions of leaked credentials are available online. Reuse is the real danger.</div>`, realWorld: "In 2019, Disney+ accounts were taken over within hours of launch using passwords reused from older breaches." },
    { title: "Recovery and reset safety", body: `<h1>Recovery and reset safety</h1><p>Account recovery is often the weakest link. Attackers target your email and phone.</p><ul><li>Secure your email account first — it resets everything else.</li><li>Use strong recovery questions that are not public.</li><li>Keep backup codes offline.</li><li>Watch for SIM swap attacks on your phone number.</li></ul><div class="callout">If you lose access, recovery speed depends on how well you prepared.</div>`, realWorld: "Many account takeovers happen through password reset flows that rely on SMS codes, which can be stolen via SIM swap." }
  ]},
  { id: "phishing", icon: "🎣", title: "Phishing & Scams", desc: "Spot fake emails, links, and messages.", videoId: "XBkzBrXlle0", lessons: [
    { title: "What is phishing?", body: `<h1>What is phishing?</h1><p>Phishing is a fake message that looks real. It asks you to click a link or share info.</p><h2>Red flags</h2><ul><li>Urgent language: "Your account will be closed in 24 hours!"</li><li>Strange sender address.</li><li>Links that look odd when you hover.</li><li>Asking for passwords or card numbers.</li><li>Bad spelling or grammar.</li></ul><div class="warn-box">Never click links in unexpected emails. Go to the site yourself by typing the address.</div>`, realWorld: "Twitter Bitcoin scam (2020): employees were tricked by phone into giving admin access; attackers took over accounts of Obama, Biden, Musk and ran a Bitcoin scam." },
    { title: "Safe clicking habits", body: `<h1>Safe clicking habits</h1><p>Most hacks start with one click. Build these habits:</p><ol><li>Hover before you click. Check the real URL.</li><li>Never open attachments from strangers.</li><li>Use a link checker or preview.</li><li>When in doubt, delete it.</li></ol><div class="good-box">If a deal sounds too good to be true, it is a scam.</div>`, realWorld: "One click on a bad link can install malware that steals banking credentials silently." },
    { title: "Smishing and vishing", body: `<h1>Smishing and vishing</h1><p><strong>Smishing</strong> is phishing by SMS. <strong>Vishing</strong> is phishing by phone call.</p><ul><li>Smishing: fake delivery texts, bank alerts, prize texts.</li><li>Vishing: fake bank or tech support calls asking for codes.</li></ul><div class="warn-box">A real bank never asks for your PIN, password, or 2FA code on the phone.</div><div class="callout">Hang up and call the company back on the number on your card or their official site.</div>`, realWorld: "MGM Resorts (2023): attackers found an employee on LinkedIn and vished the IT help desk, causing ~$100M loss and days of outage." },
    { title: "Email spoofing", body: `<h1>Email spoofing</h1><p>Attackers can forge the "From" address. The display name may look right while the real address is wrong.</p><ul><li>Check the full sender address, not just the name.</li><li>Be wary of reply-to addresses that differ.</li><li>Use email providers with strong spam filtering.</li></ul><div class="callout">Display names lie. Addresses tell the truth.</div>`, realWorld: "Business email compromise (BEC) scams use spoofed executive addresses to trick staff into wiring money." },
    { title: "Quishing (QR phishing)", body: `<h1>Quishing</h1><p>Malicious QR codes redirect to phishing sites or trigger payments.</p><ul><li>Check the URL after scanning before acting.</li><li>Don't scan codes from unknown sources.</li><li>Use your camera's preview, not auto-open.</li></ul><div class="warn-box">A QR code is just a link in disguise. Treat it like one.</div>`, realWorld: "Fake QR stickers on parking meters redirect drivers to payment pages that steal card details." }
  ]},
  { id: "malware", icon: "🦠", title: "Malware & Viruses", desc: "Keep bad software off your devices.", videoId: "n8mbzU0X2nQ", lessons: [
    { title: "Types of malware", body: `<h1>Types of malware</h1><ul><li><strong>Virus</strong> — spreads between files.</li><li><strong>Ransomware</strong> — locks your files and demands money.</li><li><strong>Spyware</strong> — watches what you type.</li><li><strong>Trojan</strong> — hides inside a normal-looking app.</li><li><strong>Keylogger</strong> — records every keystroke.</li><li><strong>RAT</strong> — remote access tool that gives full control.</li></ul><div class="warn-box">Ransomware can destroy years of photos and work. Backups are your best defense.</div>`, realWorld: "WannaCry (2017): unpatched Windows systems with SMB exposed were encrypted worldwide, including hospitals." },
    { title: "How to stay clean", body: `<h1>How to stay clean</h1><ol><li>Keep your system and apps updated.</li><li>Install apps only from official stores.</li><li>Use antivirus and keep it on.</li><li>Back up your files to the cloud or a drive.</li><li>Don't plug in unknown USB drives.</li><li>Don't download pirated software or cracks.</li></ol><div class="good-box">Updates fix security holes. Turn on auto-update.</div>`, realWorld: "Pirated software and cracks are a top delivery method for trojans and keyloggers." },
    { title: "Ransomware", body: `<h1>Ransomware</h1><p>Ransomware encrypts your files and demands payment. Even if you pay, you may not get them back.</p><h2>How it spreads</h2><ul><li>Phishing emails with bad attachments.</li><li>Unsafe downloads and pirated software.</li><li>Unpatched systems and exposed services.</li></ul><h2>Defense</h2><ul><li>Backups that are offline or immutable.</li><li>Keep systems patched.</li><li>Don't open unexpected attachments.</li></ul><div class="callout">The best ransomware defense is a backup you can restore in minutes.</div>`, realWorld: "NotPetya (2017): malware spread via a compromised accounting software update, paralyzing global shipping and pharma. Billions in damages." },
    { title: "Spyware and keyloggers", body: `<h1>Spyware and keyloggers</h1><p>These tools watch what you type and steal passwords, messages, and photos.</p><ul><li>Install apps only from trusted sources.</li><li>Keep devices updated.</li><li>Use antivirus and review permissions.</li><li>Avoid jailbreaking or rooting devices.</li></ul><div class="warn-box">A keylogger can capture every password you type.</div>`, realWorld: "Commercial spyware has been used to target journalists and activists through malicious links." }
  ]},
  { id: "social", icon: "🕵️", title: "Social Engineering", desc: "Don't let strangers trick you.", videoId: "uvKTMgWRPw4", lessons: [
    { title: "How scammers trick you", body: `<h1>How scammers trick you</h1><p>Social engineering is about people, not code. Scammers play on trust, fear, and urgency.</p><h2>Common tricks</h2><ul><li>Pretending to be your bank or tech support.</li><li>Pretending to be a friend in trouble.</li><li>Offering a job or prize you never applied for.</li><li>Impersonating a boss or CEO.</li></ul><div class="callout">Real companies never ask for your password. Ever.</div>`, realWorld: "Scammers use urgency ('act now') so you skip verification." },
    { title: "Verify before you trust", body: `<h1>Verify before you trust</h1><ol><li>Hang up and call the company back on its official number.</li><li>Ask a friend a question only they would know.</li><li>Slow down. Scammers want you to rush.</li><li>Check the email address and URL carefully.</li></ol><div class="good-box">Taking 30 seconds to verify can save you thousands.</div>`, realWorld: "Most fraud succeeds because victims act fast. Slowing down is a defense." },
    { title: "Pretexting", body: `<h1>Pretexting</h1><p>Attackers invent a story (pretext) to get info. They may pose as IT, HR, or a vendor.</p><ul><li>Always verify identity through a separate channel.</li><li>Don't share info just because someone sounds official.</li><li>Report suspicious requests to security.</li></ul><div class="warn-box">Authority and urgency are the attacker's favorite tools.</div>`, realWorld: "Help desk vishing uses pretexting to reset passwords and bypass MFA." }
  ]},
  { id: "browsing", icon: "🌐", title: "Safe Browsing", desc: "Browse the web without getting trapped.", videoId: "jgpOTPVlCq8", lessons: [
    { title: "HTTPS and the lock icon", body: `<h1>HTTPS and the lock icon</h1><p>HTTPS means the connection is encrypted. Look for the lock icon in the address bar.</p><div class="warn-box">The lock only means the connection is private. It does NOT mean the site is honest.</div><p>Scammers can also use HTTPS. Always check the full domain name.</p>`, realWorld: "Phishing sites now use HTTPS routinely. The lock is not a trust badge." },
    { title: "Public Wi-Fi dangers", body: `<h1>Public Wi-Fi dangers</h1><p>Free Wi-Fi in cafes and airports can be unsafe. Attackers can read your traffic.</p><ol><li>Avoid banking or shopping on public Wi-Fi.</li><li>Use a VPN if you must.</li><li>Turn off auto-connect to Wi-Fi.</li><li>Forget networks after use.</li></ol>`, realWorld: "Evil twin Wi-Fi networks mimic real ones to capture traffic and logins." },
    { title: "Browser extensions and safety", body: `<h1>Browser extensions and safety</h1><p>Extensions can read everything you do in the browser. Only install ones you trust.</p><ul><li>Remove extensions you don't use.</li><li>Check permissions before installing.</li><li>Keep your browser updated.</li><li>Use a reputable ad blocker.</li></ul><div class="good-box">Fewer extensions = smaller attack surface.</div>`, realWorld: "Malicious extensions have stolen cookies and session tokens from thousands of users." }
  ]},
  { id: "mobile", icon: "📱", title: "Mobile Security", desc: "Protect your phone and apps.", videoId: "LsNNGxnXON8", lessons: [
    { title: "App permissions", body: `<h1>App permissions</h1><p>Apps ask for access to your camera, contacts, location. Give only what they need.</p><ul><li>A flashlight app does not need your contacts.</li><li>Review permissions in settings.</li><li>Delete apps you don't use.</li></ul><div class="good-box">Fewer permissions = less risk if the app is hacked.</div>`, realWorld: "Over-permissioned apps have leaked contact lists and location history." },
    { title: "Lost or stolen phone", body: `<h1>Lost or stolen phone</h1><ol><li>Use a strong screen lock (PIN, fingerprint, face).</li><li>Turn on "Find My Device".</li><li>Enable remote wipe.</li><li>Keep backups of photos and contacts.</li><li>Don't store passwords in plain notes.</li></ol>`, realWorld: "A lost phone with no screen lock gives instant access to email and banking apps." },
    { title: "Mobile banking safety", body: `<h1>Mobile banking safety</h1><ul><li>Download banking apps only from official stores.</li><li>Never share your PIN or OTP.</li><li>Lock your SIM with a PIN.</li><li>Beware of fake banking apps.</li></ul><div class="warn-box">SIM swap attacks can steal your phone number. Add a PIN to your carrier account.</div>`, realWorld: "Fake banking apps in app stores have stolen credentials from thousands." },
    { title: "SIM swap attacks", body: `<h1>SIM swap attacks</h1><p>An attacker convinces your phone carrier to move your number to their SIM. Then they receive your SMS codes and reset your accounts.</p><h2>Defense</h2><ul><li>Add a PIN to your carrier account.</li><li>Use authenticator apps, not SMS, for 2FA.</li><li>Watch for sudden loss of cell service.</li></ul><div class="warn-box">SMS-based 2FA is the weakest. Prefer an authenticator app.</div>`, realWorld: "Crypto users have lost millions after SIM swaps bypassed SMS 2FA." }
  ]},
  { id: "privacy", icon: "🕵️", title: "Privacy & Data", desc: "Control what you share online.", videoId: "JKxWh2QZo3Q", lessons: [
    { title: "What data you leak", body: `<h1>What data you leak</h1><p>Every post, search, and click can reveal who you are. Hackers use this to guess passwords and target you.</p><ul><li>Birthday posts help guess security questions.</li><li>Location tags show where you live.</li><li>Public profiles reveal family names.</li></ul>`, realWorld: "Security question answers are often found in public social media profiles." },
    { title: "Lock down your privacy", body: `<h1>Lock down your privacy</h1><ol><li>Set social media profiles to private.</li><li>Turn off location sharing.</li><li>Use a separate email for sign-ups.</li><li>Review and delete old accounts.</li><li>Limit what apps can access.</li></ol><div class="good-box">Less data online = less for hackers to use.</div>`, realWorld: "Old unused accounts are a common source of leaked credentials." },
    { title: "Data brokers", body: `<h1>Data brokers</h1><p>Companies collect and sell personal data. You can request removal.</p><ul><li>Search your name and remove listings.</li><li>Use privacy-focused browsers and search.</li><li>Limit sign-ups with alias emails.</li></ul><div class="callout">Your data is valuable. Treat it like money.</div>`, realWorld: "Data broker profiles are used to craft targeted phishing and impersonation." }
  ]},
  { id: "network", icon: "📡", title: "Wi-Fi & Networks", desc: "Secure your home network.", videoId: "wbmeNJfvMKU", lessons: [
    { title: "Secure your router", body: `<h1>Secure your router</h1><ol><li>Change the default admin password.</li><li>Use WPA3 or WPA2 with a strong passphrase.</li><li>Update router firmware.</li><li>Disable WPS and remote management.</li><li>Use a guest network for visitors.</li></ol><div class="good-box">A strong Wi-Fi password protects everyone on your network.</div>`, realWorld: "Default router passwords are public and exploited by botnets." },
    { title: "VPN basics", body: `<h1>VPN basics</h1><p>A VPN encrypts your traffic and hides your IP. Useful on public Wi-Fi.</p><ul><li>Choose a reputable paid VPN.</li><li>Free VPNs may sell your data.</li><li>A VPN does not make you anonymous or safe from scams.</li></ul><div class="callout">A VPN protects the connection, not your choices. Still think before you click.</div>`, realWorld: "VPNs protect traffic on public Wi-Fi but cannot stop phishing clicks." }
  ]},
  { id: "payments", icon: "💳", title: "Shopping & Payments", desc: "Pay safely online.", videoId: "CDhAOvsyw2s", lessons: [
    { title: "Safe online shopping", body: `<h1>Safe online shopping</h1><ul><li>Shop on HTTPS sites with a known domain.</li><li>Use a credit card, not debit, for fraud protection.</li><li>Avoid saving card details on every site.</li><li>Watch for fake stores and too-good deals.</li><li>Check reviews and return policies.</li></ul><div class="warn-box">If a price is 80% off with no reason, it is likely a scam.</div>`, realWorld: "Magecart (2018): malicious scripts on payment pages stole card details from 380,000 British Airways customers." },
    { title: "Gift card and crypto scams", body: `<h1>Gift card and crypto scams</h1><p>Scammers ask for payment in gift cards or crypto because it is hard to reverse.</p><ul><li>No real company or government asks for gift cards.</li><li>Crypto transfers cannot be reversed.</li><li>Never pay a "fee" to release a package or prize.</li></ul><div class="warn-box">Gift cards are for gifts, not payments. Anyone asking for them is a scammer.</div>`, realWorld: "BEC scams often demand gift cards, costing businesses billions." }
  ]},
  { id: "identity", icon: "🪪", title: "Identity Theft & Fraud", desc: "Protect your identity.", videoId: "64p_WkYc9d0", lessons: [
    { title: "Identity theft basics", body: `<h1>Identity theft basics</h1><p>Identity theft is when someone uses your personal info to open accounts or steal money.</p><ul><li>Shred sensitive mail.</li><li>Monitor your credit reports.</li><li>Use fraud alerts or credit freezes.</li><li>Don't share your SSN or national ID lightly.</li></ul><div class="good-box">A credit freeze is free and stops most new-account fraud.</div>`, realWorld: "Equifax (2017): 147 million people's SSNs stolen due to an unpatched vulnerability." },
    { title: "SIM swap attacks", body: `<h1>SIM swap attacks</h1><p>An attacker convinces your phone carrier to move your number to their SIM. Then they receive your SMS codes and reset your accounts.</p><h2>Defense</h2><ul><li>Add a PIN to your carrier account.</li><li>Use authenticator apps, not SMS, for 2FA.</li><li>Watch for sudden loss of cell service.</li></ul><div class="warn-box">SMS-based 2FA is the weakest. Prefer an authenticator app.</div>`, realWorld: "SIM swaps have drained crypto and bank accounts by intercepting SMS 2FA codes." }
  ]},
  { id: "socialmedia", icon: "📣", title: "Social Media Safety", desc: "Stay safe on social platforms.", videoId: "lczewNvAnZk", lessons: [
    { title: "Oversharing risks", body: `<h1>Oversharing risks</h1><p>Posts can reveal where you live, when you are away, and who your family is.</p><ul><li>Don't post travel plans in real time.</li><li>Hide your birthday and location.</li><li>Be careful with "get to know me" quizzes that ask security answers.</li></ul><div class="warn-box">Quizzes like "What is your pet's name?" collect answers to security questions.</div>`, realWorld: "Burglars have used vacation posts to target empty homes." },
    { title: "Account takeover", body: `<h1>Account takeover</h1><p>Attackers steal social accounts to scam your friends or spread spam.</p><ul><li>Use unique passwords and 2FA.</li><li>Don't click "login" links in DMs.</li><li>Review logged-in devices.</li><li>Report and recover quickly if taken over.</li></ul>`, realWorld: "Taken-over accounts are used to send scam links to friends, exploiting trust." }
  ]},
  { id: "backup", icon: "💾", title: "Backups & Recovery", desc: "Prepare for the worst.", videoId: "D_yAYhjNE-0", lessons: [
    { title: "Backup basics", body: `<h1>Backup basics</h1><p>A good backup is automatic, versioned, and tested.</p><ul><li>Follow the 3-2-1 rule: 3 copies, 2 media, 1 offsite.</li><li>Test restores regularly.</li><li>Keep at least one backup offline.</li></ul><div class="good-box">A backup you have never tested is not a backup.</div>`, realWorld: "Ransomware destroyed small businesses because backups were on the same network and got encrypted too." },
    { title: "If you get hacked", body: `<h1>If you get hacked</h1><ol><li>Change passwords starting with email and bank.</li><li>Turn on 2FA everywhere.</li><li>Check account activity and log out other sessions.</li><li>Scan devices for malware.</li><li>Notify your bank and freeze credit if needed.</li><li>Report to local authorities if money was lost.</li></ol><div class="callout">Act fast. The first hour matters most.</div>`, realWorld: "Fast action in the first hour can limit damage from account takeover." }
  ]},
  { id: "work", icon: "🏢", title: "Work & Remote", desc: "Stay safe at work.", videoId: "GxFK7miFTLI", lessons: [
    { title: "Business email compromise (BEC)", body: `<h1>Business email compromise</h1><p>BEC is when attackers impersonate a boss or vendor to trick employees into sending money or data.</p><ul><li>Verify payment requests by phone.</li><li>Check sender addresses carefully.</li><li>Be suspicious of urgent money requests.</li></ul><div class="warn-box">BEC causes billions in losses every year. Always verify out of band.</div>`, realWorld: "BEC is one of the costliest cybercrimes, often using spoofed executive emails." },
    { title: "Remote work safety", body: `<h1>Remote work safety</h1><ul><li>Use a VPN on untrusted networks.</li><li>Lock your screen when away.</li><li>Keep work and personal accounts separate.</li><li>Don't use personal USB drives on work machines.</li><li>Report suspicious emails to IT.</li></ul>`, realWorld: "Remote work expanded the attack surface; untrusted networks are a risk." }
  ]},
  { id: "scamencyclopedia", icon: "📚", title: "Scam Encyclopedia", desc: "Every common scam in one place.", videoId: "CDhAOvsyw2s", lessons: [
    { title: "Common scams A-Z", body: `<h1>Common scams</h1><ul><li><strong>Advance fee:</strong> pay a fee to get a bigger prize. You never get it.</li><li><strong>Romance:</strong> fake love, then money requests.</li><li><strong>Tech support:</strong> fake warnings, pay to "fix" your PC.</li><li><strong>Grandparent:</strong> fake relative in trouble.</li><li><strong>Job:</strong> fake jobs that steal money or identity.</li><li><strong>Investment/crypto:</strong> guaranteed returns, then rug pull.</li><li><strong>Lottery:</strong> you won a contest you never entered.</li><li><strong>Charity:</strong> fake disasters, fake charities.</li><li><strong>Impersonation:</strong> fake bank, IRS, police, or company.</li><li><strong>Quishing:</strong> malicious QR codes.</li></ul>`, realWorld: "Scam types overlap; the defense is always to slow down and verify." },
    { title: "Emerging scams", body: `<h1>Emerging scams</h1><ul><li><strong>Pig butchering:</strong> long-term romance + fake investment.</li><li><strong>Deepfake voice:</strong> cloned voice of a loved one.</li><li><strong>AI phishing:</strong> better-written, personalized emails.</li><li><strong>Fake airdrops:</strong> connect wallet, lose funds.</li><li><strong>Sextortion:</strong> threats using old or fake images.</li><li><strong>Job task scams:</strong> small tasks, then deposit demands.</li></ul><div class="callout">Scams evolve. The defense is the same: slow down and verify.</div>`, realWorld: "Pig butchering scams have cost victims billions globally." }
  ]},
  { id: "kids", icon: "👨‍👩‍👧", title: "Kids & Family", desc: "Protect your family online.", videoId: "JlQovysQBn0", lessons: [
    { title: "Kids online safety", body: `<h1>Kids online safety</h1><ul><li>Use parental controls and safe search.</li><li>Teach them not to share personal info.</li><li>Review apps and games they use.</li><li>Talk about strangers and grooming.</li><li>Set screen time rules.</li></ul><div class="good-box">Open conversation beats secret monitoring.</div>`, realWorld: "Grooming often starts in games and social apps with chat features." },
    { title: "Elderly and vulnerable users", body: `<h1>Protecting vulnerable users</h1><ul><li>Simplify devices and accounts.</li><li>Set up fraud alerts.</li><li>Teach them to hang up and call back.</li><li>Never share codes or passwords.</li><li>Review statements together monthly.</li></ul><div class="callout">The most targeted group is often the least prepared. Help them.</div>`, realWorld: "Elderly users are heavily targeted by tech support and grandparent scams." }
  ]},
  { id: "cloud", icon: "☁️", title: "Cloud & Accounts", desc: "Secure your cloud and online accounts.", videoId: "_fx7SvAOBLI", lessons: [
    { title: "Cloud account security", body: `<h1>Cloud account security</h1><p>Your cloud account holds email, files, and photos. Protect it like a bank account.</p><ul><li>Use a strong unique password and 2FA.</li><li>Review connected apps and revoke unused.</li><li>Check login activity.</li><li>Keep recovery info updated.</li></ul><div class="good-box">Your email account is the master key. Secure it first.</div>`, realWorld: "Cloud account takeovers often start with a reused password from a breach." },
    { title: "Sharing and permissions", body: `<h1>Sharing and permissions</h1><ul><li>Share files only with needed people.</li><li>Set expiry on shared links.</li><li>Review public links regularly.</li><li>Don't store sensitive data in shared folders.</li></ul><div class="warn-box">Public share links can leak data for years.</div>`, realWorld: "Misconfigured cloud storage has exposed millions of records." },
    { title: "OAuth and connected apps", body: `<h1>OAuth and connected apps</h1><p>Third-party apps can access your account. Review and remove unused connections.</p><ul><li>Check "Connected apps" in settings.</li><li>Remove apps you no longer use.</li><li>Grant least privilege.</li></ul><div class="callout">Every connected app is a potential door. Close unused ones.</div>`, realWorld: "Malicious OAuth apps have been used to read email and steal data." }
  ]},
  { id: "ai", icon: "🤖", title: "AI & Deepfakes", desc: "Spot AI-powered scams.", videoId: "gLoI9hAX9dw", lessons: [
    { title: "Deepfake voice and video", body: `<h1>Deepfake voice and video</h1><p>AI can clone a voice or face. Scammers use it to impersonate loved ones or executives.</p><ul><li>Verify requests through a separate channel.</li><li>Use a family code word.</li><li>Don't trust voice alone for money transfers.</li></ul><div class="warn-box">A familiar voice is no longer proof of identity.</div>`, realWorld: "Deepfake voice scams have tricked employees into wiring millions." },
    { title: "AI phishing", body: `<h1>AI phishing</h1><p>AI writes perfect, personalized emails at scale. Polish is no longer a signal of safety.</p><ul><li>Verify senders out of band.</li><li>Check links and addresses.</li><li>Slow down on urgent requests.</li></ul><div class="callout">Don't trust polish alone. Verify.</div>`, realWorld: "AI-powered phishing is harder to spot because grammar and spelling are perfect." },
    { title: "Synthetic identity", body: `<h1>Synthetic identity</h1><p>Fake identities built from real and fake data are used to open accounts and commit fraud.</p><ul><li>Monitor your credit.</li><li>Freeze credit for children.</li><li>Report unknown accounts.</li></ul><div class="good-box">Credit freezes protect against new-account fraud.</div>`, realWorld: "Synthetic identity fraud costs billions annually." }
  ]},
  { id: "iot", icon: "🏠", title: "Smart Home & IoT", desc: "Secure devices in your home.", videoId: "SfFSxThtzhE", lessons: [
    { title: "IoT device security", body: `<h1>IoT device security</h1><p>Smart devices are small computers. They can be hacked and used to spy or attack.</p><ul><li>Change default passwords.</li><li>Update firmware.</li><li>Put IoT on a guest network.</li><li>Disable unused features.</li></ul><div class="warn-box">A hacked camera or doorbell is a privacy nightmare.</div>`, realWorld: "Botnets of hacked IoT devices have launched massive DDoS attacks." },
    { title: "Smart cameras and doorbells", body: `<h1>Smart cameras and doorbells</h1><ul><li>Use strong passwords and 2FA.</li><li>Limit cloud storage and sharing.</li><li>Review who has access.</li><li>Keep firmware updated.</li></ul><div class="callout">Physical security meets digital security.</div>`, realWorld: "Weak camera passwords have let strangers watch private homes." }
  ]},
  { id: "incident", icon: "🚨", title: "Incident Response", desc: "What to do when things go wrong.", videoId: "eyyogKy3tW0", lessons: [
    { title: "First 24 hours", body: `<h1>First 24 hours</h1><ol><li>Isolate affected devices.</li><li>Change critical passwords.</li><li>Enable 2FA.</li><li>Notify bank and freeze credit.</li><li>Scan for malware.</li><li>Document everything.</li></ol><div class="callout">Speed limits damage. Stay calm and follow steps.</div>`, realWorld: "Fast response in the first hour reduces losses dramatically." },
    { title: "Reporting and recovery", body: `<h1>Reporting and recovery</h1><ul><li>Report fraud to bank and authorities.</li><li>Use identitytheft.gov or local equivalent.</li><li>Restore from clean backups.</li><li>Review and harden defenses.</li></ul><div class="good-box">Recovery is a process, not an event.</div>`, realWorld: "Reporting helps track attackers and may recover funds." }
  ]},
  { id: "crypto", icon: "₿", title: "Crypto & Web3", desc: "Stay safe with crypto and wallets.", videoId: "CDhAOvsyw2s", lessons: [
    { title: "Wallet safety", body: `<h1>Wallet safety</h1><p>Your seed phrase is the master key. Anyone with it controls your funds.</p><ul><li>Never share or store seed phrase online.</li><li>Write it down and keep offline.</li><li>Use hardware wallets for large amounts.</li><li>Beware of fake airdrops and approvals.</li></ul><div class="warn-box">No support agent will ever ask for your seed phrase.</div>`, realWorld: "Fake airdrop sites have drained wallets after users approved malicious contracts." },
    { title: "Common crypto scams", body: `<h1>Common crypto scams</h1><ul><li><strong>Rug pulls:</strong> project disappears with funds.</li><li><strong>Impersonation:</strong> fake support or influencers.</li><li><strong>Phishing:</strong> fake wallet sites.</li><li><strong>Pump and dump:</strong> hype then crash.</li></ul><div class="callout">If it promises guaranteed returns, it is a scam.</div>`, realWorld: "Pig butchering scams often route victims to fake crypto investment platforms." }
  ]}
];

/* ---------- Quiz ---------- */
const quizQuestions = [
  { q: "What is the minimum recommended password length?", options: ["6 characters", "8 characters", "12 characters", "4 characters"], answer: 2, videoId: "26NlT1eT-U4", realWorld: "Short passwords are cracked in seconds by modern tools." },
  { q: "What does 2FA stand for?", options: ["Two-file access", "Two-factor authentication", "Twice-fast approval", "Two-firewall access"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "2FA stopped the Colonial Pipeline attackers from re-entering after the password leak." },
  { q: "Which of these is a sign of phishing?", options: ["A message with perfect spelling", "Urgent threats to close your account", "A link to a site you know", "A normal newsletter"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Urgency is the most common phishing tactic." },
  { q: "What is ransomware?", options: ["Software that speeds up your PC", "Malware that locks files for money", "A type of antivirus", "A password manager"], answer: 1, videoId: "eyyogKy3tW0", realWorld: "WannaCry encrypted hundreds of thousands of machines worldwide." },
  { q: "Is public Wi-Fi safe for banking?", options: ["Yes, always", "No, avoid it", "Only on weekends", "Yes with any browser"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Evil twin Wi-Fi networks steal banking sessions." },
  { q: "What does HTTPS mean?", options: ["The site is honest", "The connection is encrypted", "The site is free", "The site is fast"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Phishing sites use HTTPS too. Check the domain." },
  { q: "Should a flashlight app need your contacts?", options: ["Yes", "No", "Only at night", "Sometimes"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Over-permissioned apps leak data." },
  { q: "What should you do with unexpected email links?", options: ["Click to check", "Forward to friends", "Delete or verify first", "Reply asking if real"], answer: 2, videoId: "eyyogKy3tW0", realWorld: "One click can install malware." },
  { q: "What is social engineering?", options: ["Building social apps", "Tricking people into sharing secrets", "A coding style", "A network protocol"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "MGM Resorts was breached via vishing a help desk." },
  { q: "Best defense against ransomware?", options: ["No internet", "Regular backups", "Weak passwords", "Ignoring updates"], answer: 1, videoId: "eyyogKy3tW0", realWorld: "Offline backups saved businesses during NotPetya." },
  { q: "Which is safest for 2FA?", options: ["SMS text codes", "Authenticator app", "Email codes", "Security questions"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "SMS 2FA is vulnerable to SIM swap." },
  { q: "A password manager helps you...", options: ["Remember one password", "Create and store strong unique passwords", "Share passwords publicly", "Hack accounts"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Managers prevent reuse across sites." },
  { q: "What is smishing?", options: ["Phishing by email", "Phishing by SMS", "Phishing by phone call", "Phishing by mail"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Fake delivery texts are a top smishing lure." },
  { q: "What is a SIM swap attack?", options: ["Swapping SIM cards for fun", "Stealing your phone number to get codes", "A phone upgrade scam", "A Wi-Fi trick"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "SIM swaps have drained crypto accounts." },
  { q: "The lock icon in the address bar means...", options: ["The site is honest", "The connection is encrypted", "The site is free of malware", "The site is government-approved"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Lock does not mean trustworthy." },
  { q: "What is BEC?", options: ["Browser extension control", "Business email compromise", "Basic encryption code", "Backup email client"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "BEC costs billions yearly." },
  { q: "What is the 3-2-1 backup rule?", options: ["3 copies, 2 media, 1 offsite", "3 passwords, 2 devices, 1 cloud", "3 days, 2 weeks, 1 month", "3 files, 2 folders, 1 drive"], answer: 0, videoId: "eyyogKy3tW0", realWorld: "Offline copies survive ransomware." },
  { q: "A 'pig butchering' scam is...", options: ["A meat scam", "Long-term romance plus fake investment", "A phishing email", "A ransomware attack"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Victims lose life savings to fake investment platforms." },
  { q: "What should you do if a 'boss' emails asking for gift cards?", options: ["Buy them quickly", "Verify by phone first", "Forward to team", "Ignore it"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "BEC often demands gift cards." },
  { q: "Which is NOT a good password practice?", options: ["Using a password manager", "Reusing one strong password", "Using 16+ characters", "Mixing symbols"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Reuse lets one breach cascade." },
  { q: "What is quishing?", options: ["Phishing via QR codes", "Phishing via quizzes", "Phishing via questions", "Phishing via quick links"], answer: 0, videoId: "XBkzBrXlle0", realWorld: "Fake QR stickers on parking meters." },
  { q: "What does a credit freeze do?", options: ["Freezes your bank account", "Stops new accounts being opened in your name", "Locks your phone", "Blocks all payments"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Free freezes stop most new-account fraud." },
  { q: "Best response to a tech support pop-up warning?", options: ["Call the number shown", "Pay the fee", "Close the browser, don't call", "Restart and pay"], answer: 2, videoId: "XBkzBrXlle0", realWorld: "Fake tech support scams cost millions." },
  { q: "What is a deepfake voice scam?", options: ["A fake singer", "Cloned voice of a loved one asking for money", "A bad microphone", "A voice assistant bug"], answer: 1, videoId: "gLoI9hAX9dw", realWorld: "Deepfake voice has tricked employees into wiring millions." },
  { q: "Why avoid SMS for 2FA?", options: ["It is slow", "It can be intercepted via SIM swap", "It costs money", "It is ugly"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "SIM swaps bypass SMS 2FA." },
  { q: "What is credential stuffing?", options: ["Filling forms fast", "Using leaked passwords on other sites", "Stuffing data into databases", "A storage trick"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Disney+ accounts taken over via reused passwords." },
  { q: "What should you do after a data breach of a service you use?", options: ["Nothing", "Change that password and any reused ones", "Delete the app only", "Wait for email"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Breach fatigue leads to account takeover." },
  { q: "Which is safest on public Wi-Fi?", options: ["Banking directly", "Shopping with saved cards", "Using a VPN or mobile data", "Clicking all links"], answer: 2, videoId: "26NlT1eT-U4", realWorld: "Use mobile data for banking." },
  { q: "What is a watering hole attack?", options: ["Hacking a water company", "Compromising a site you trust to infect visitors", "A DDoS on a pool", "A phishing email"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Trusted sites can be compromised to infect visitors." },
  { q: "What is the first thing to do if hacked?", options: ["Post about it", "Change email and bank passwords", "Buy new device", "Wait"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "First hour matters most." },
  { q: "What is MFA fatigue?", options: ["Being tired of passwords", "Spamming push approvals until user accepts", "A slow login", "A browser bug"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Uber was breached via MFA fatigue." },
  { q: "What is a zero-day?", options: ["A bug fixed in 0 days", "A vulnerability unknown to vendor", "A free trial", "A password of length 0"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Zero-days are exploited before patches exist." },
  { q: "What is supply chain attack?", options: ["Attacking a supplier's software to reach customers", "Stealing packages", "A DDoS", "A phishing email"], answer: 0, videoId: "XBkzBrXlle0", realWorld: "SolarWinds compromised thousands via trusted update." },
  { q: "Which is a strong password?", options: ["Password123", "qwerty", "Tr0ub4dor&3x", "12345678"], answer: 2, videoId: "26NlT1eT-U4", realWorld: "Common passwords are tried first." },
  { q: "What is OAuth?", options: ["A password", "A way to grant apps access without sharing password", "A firewall", "A virus"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "OAuth consent phishing steals account access." },
  { q: "What is a botnet?", options: ["A network of hacked devices", "A chatbot", "A firewall", "A backup"], answer: 0, videoId: "XBkzBrXlle0", realWorld: "IoT botnets launch DDoS attacks." },
  { q: "What is shoulder surfing?", options: ["Surfing websites", "Watching someone type a password", "A network attack", "A phishing method"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Pins and passwords can be stolen in public." },
  { q: "What is tailgating in security?", options: ["Driving behind someone", "Following an authorized person through a secure door", "A network protocol", "A password attack"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Physical access bypasses digital controls." },
  { q: "What is the principle of least privilege?", options: ["Give everyone admin", "Give only needed access", "No passwords", "Share accounts"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Limiting access reduces breach impact." },
  { q: "What is defense in depth?", options: ["One strong password", "Multiple layers of security", "A firewall only", "Antivirus only"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Layers stop single points of failure." },
  { q: "What is a honeypot?", options: ["A trap to detect attackers", "A password", "A backup", "A firewall"], answer: 0, videoId: "XBkzBrXlle0", realWorld: "Honeypots reveal attacker tactics." },
  { q: "What is phishing-resistant MFA?", options: ["SMS codes", "Security keys / FIDO2", "Email codes", "Security questions"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "FIDO2 stops phishing and push fatigue." },
  { q: "What is an incident response plan?", options: ["A backup", "A documented process for handling breaches", "A firewall", "A password policy"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Plans reduce chaos during incidents." },
  { q: "What is data minimization?", options: ["Collecting all data", "Collecting only needed data", "Deleting backups", "Sharing data"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Less stored data means less breach impact." },
  { q: "What is encryption at rest?", options: ["Encrypting data in transit", "Encrypting stored data", "Hashing passwords", "Compressing files"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Encryption protects stolen drives." },
  { q: "What is a firewall?", options: ["A password", "A barrier controlling network traffic", "An antivirus", "A backup"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Firewalls block unauthorized access." },
  { q: "What is DNS?", options: ["A password", "System translating domain names to IPs", "A firewall", "A virus"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "DNS hijacking redirects to fake sites." },
  { q: "What is HTTPS certificate?", options: ["A guarantee of honesty", "Proof of identity for a site", "A password", "A virus"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Certificates can be misissued; check domain." },
  { q: "What is social media impersonation?", options: ["Copying a profile to scam followers", "A game", "A backup", "A firewall"], answer: 0, videoId: "XBkzBrXlle0", realWorld: "Impersonation scams exploit trust." },
  { q: "What is a secure password reset?", options: ["SMS only", "Verified email + 2FA", "Security questions only", "No verification"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Weak resets enable account takeover." }
];

/* ---------- Games data ---------- */
const phishEmails = [
  { from: "security@paypa1.com", subject: "Urgent: Your account will be closed", body: `Dear customer, we detected unusual activity. <span class="suspicious" data-bad="1">Click here to verify your account now</span> or your account will be suspended in 24 hours. <span class="suspicious" data-bad="1">Enter your password and card number</span> to confirm. Thanks, PayPal Security Team.` },
  { from: "hr@company.com", subject: "Updated payroll form", body: `Hi team, please fill the <span class="suspicious" data-bad="1">attached form (payroll_update.exe)</span> and reply with your <span class="suspicious" data-bad="1">bank details</span>. Urgent. - HR` },
  { from: "noreply@amaz0n-deals.com", subject: "You won a $500 gift card!", body: `Congratulations! <span class="suspicious" data-bad="1">Claim your prize now</span> by entering your <span class="suspicious" data-bad="1">credit card to pay shipping</span>. Offer expires in 1 hour. - Amazon Rewards` },
  { from: "it-support@yourcompany-helpdesk.net", subject: "Password reset required", body: `Your password expires today. <span class="suspicious" data-bad="1">Click to reset your password</span> and <span class="suspicious" data-bad="1">confirm your current password</span>. IT Department` },
  { from: "friend@gmail.com", subject: "Look at this photo", body: `Hey, check out <span class="suspicious" data-bad="1">this link (bit.ly/xyz123)</span>. Also <span class="suspicious" data-bad="1">download the viewer (photo_viewer.exe)</span> to see it.` },
  { from: "bank-alert@secure-chase-login.com", subject: "Suspicious login detected", body: `We blocked a login from Russia. <span class="suspicious" data-bad="1">Verify your identity here</span> or your account is locked. <span class="suspicious" data-bad="1">Enter your SSN and PIN</span>.` }
];

const scamScenarios = [
  { text: "You get a text: 'Your package is held. Pay $2.99 fee to release it.' Link included.", answer: "scam", why: "Unexpected fees and links are classic scams.", realWorld: "Fake delivery texts trick people into paying fees and entering card details." },
  { text: "Your bank calls you. They ask you to read back a code they just sent.", answer: "scam", why: "Banks never ask for codes. That code lets them in.", realWorld: "Vishing attacks capture 2FA codes." },
  { text: "A friend messages: 'I'm stuck abroad, can you send money?'", answer: "scam", why: "Could be a hacked account. Verify by calling.", realWorld: "Account takeover scams target friends." },
  { text: "You receive a receipt for a purchase you made, from the store's official domain.", answer: "safe", why: "Expected receipt from a known store.", realWorld: "Legitimate receipts are normal." },
  { text: "An email says you won a lottery you never entered. Claim your prize now.", answer: "scam", why: "You cannot win a lottery you did not enter.", realWorld: "Lottery scams are among the oldest." },
  { text: "Your antivirus warns you a downloaded file is unsafe and blocks it.", answer: "safe", why: "That is the antivirus doing its job.", realWorld: "Heed security warnings." },
  { text: "A pop-up says your PC is infected. Call this number for help.", answer: "scam", why: "Fake tech support. Close the browser; don't call.", realWorld: "Tech support scams cost millions." },
  { text: "Your coworker emails a normal meeting invite from the company domain.", answer: "safe", why: "Expected internal email.", realWorld: "Normal internal comms." },
  { text: "An investment promises 10% returns every month, guaranteed.", answer: "scam", why: "Guaranteed high returns are a red flag.", realWorld: "Pig butchering scams use this hook." },
  { text: "A QR code on a parking meter asks you to pay online.", answer: "scam", why: "Quishing: fake QR codes can steal payment info.", realWorld: "Fake QR stickers on meters." },
  { text: "You get a 2FA code you didn't request.", answer: "scam", why: "Someone is trying to log in. Don't share the code.", realWorld: "Unrequested codes mean attack in progress." },
  { text: "A recruiter offers a job but asks you to buy equipment with your own money first.", answer: "scam", why: "Job scams often ask for upfront money.", realWorld: "Job task scams are rising." },
  { text: "Your bank emails a monthly statement from its official domain.", answer: "safe", why: "Expected statement.", realWorld: "Normal bank comms." },
  { text: "A stranger on social media asks you to move the chat to WhatsApp quickly.", answer: "scam", why: "Moving platforms fast is a scam tactic.", realWorld: "Scammers move to less monitored channels." },
  { text: "A website asks for your password to 'verify your identity' before showing content.", answer: "scam", why: "Never enter passwords on unknown sites.", realWorld: "Credential harvesting pages." },
  { text: "You receive a package you actually ordered, with a tracking number you recognize.", answer: "safe", why: "Expected delivery.", realWorld: "Normal commerce." },
  { text: "An email from 'CEO' asks you to buy gift cards for a client urgently.", answer: "scam", why: "BEC scam. Verify by phone.", realWorld: "BEC demands gift cards." },
  { text: "Your phone carrier texts a one-time PIN you requested.", answer: "safe", why: "Expected code you requested.", realWorld: "Normal verification." }
];

const urlPairs = [
  { real: "https://www.paypal.com/login", fake: "https://www.paypa1.com/login", note: "The 'l' is a '1'. Check every character." },
  { real: "https://www.amazon.com/orders", fake: "https://www.amaz0n-deals.com/orders", note: "Extra words and a zero instead of 'o'." },
  { real: "https://accounts.google.com/signin", fake: "https://accounts.google.com.signin.evil.com", note: "The real domain is at the end; here it is evil.com." },
  { real: "https://www.apple.com/support", fake: "https://support-apple.com/help", note: "Brand name in subdomain, not the real domain." },
  { real: "https://www.microsoft.com", fake: "https://www.micros0ft.com", note: "Zero instead of 'o'." },
  { real: "https://www.netflix.com/login", fake: "https://www.netflix-secure-login.com", note: "Hyphens and extra words hide the real domain." },
  { real: "https://www.bankofamerica.com", fake: "https://bankofamerica.security-check.com", note: "Real brand is a subdomain of a different domain." },
  { real: "https://www.instagram.com", fake: "https://www.instagrarn.com", note: "rn looks like m." },
  { real: "https://www.linkedin.com", fake: "https://www.linkedln.com", note: "Lowercase L looks like I." },
  { real: "https://www.dropbox.com", fake: "https://www.dropboxx.com", note: "Extra letter." }
];

const wwydScenarios = [
  { text: "You get an email from your 'bank' with a link to verify your account. What do you do?", choices: ["Click the link and log in", "Delete it and call the bank on the number on your card", "Reply asking if it is real", "Forward to a friend"], answer: 1, why: "Never click. Call the official number.", realWorld: "Phishing links steal credentials." },
  { text: "A website asks for your password to 'verify your age'. What do you do?", choices: ["Enter it, it's just age", "Close the page", "Enter a fake password", "Ask support"], answer: 1, why: "Legitimate sites never ask for your password to verify age.", realWorld: "Credential harvesting pages." },
  { text: "You find a USB drive in the parking lot. What do you do?", choices: ["Plug it in to see who owns it", "Give it to IT/security", "Take it home and open files", "Throw it away"], answer: 1, why: "Unknown USBs can carry malware. Hand to IT.", realWorld: "USB drops are a physical attack vector." },
  { text: "Your phone suddenly has no service for hours. What might it be?", choices: ["Bad weather", "A SIM swap attack", "Carrier update", "Battery issue"], answer: 1, why: "Sudden service loss can be a SIM swap. Contact carrier.", realWorld: "SIM swaps bypass SMS 2FA." },
  { text: "A pop-up says your PC is infected and to call a number. What do you do?", choices: ["Call the number", "Pay the fee", "Close browser, don't call", "Restart PC"], answer: 2, why: "Fake tech support. Close and ignore.", realWorld: "Tech support scams." },
  { text: "You reused a password and that site was breached. What do you do?", choices: ["Nothing, it's fine", "Change it on that site only", "Change it everywhere you reused it", "Delete the account"], answer: 2, why: "Change it everywhere you reused it.", realWorld: "Credential stuffing exploits reuse." },
  { text: "A friend DMs a link saying 'Is this you in this video?'", choices: ["Click to check", "Ask the friend by another channel", "Forward to others", "Ignore completely"], answer: 1, why: "Likely account takeover. Verify out of band.", realWorld: "Compromised accounts spread malicious links." },
  { text: "You are on public Wi-Fi and need to check your bank balance.", choices: ["Use the bank app directly", "Wait until you are on mobile data or VPN", "Use the browser, it's fine", "Ask someone to check"], answer: 1, why: "Avoid banking on public Wi-Fi.", realWorld: "Public Wi-Fi eavesdropping." }
];

const breachScenarios = [
  { disaster: "A company lost millions because an employee clicked a phishing link and entered credentials. Attackers then accessed the CEO's email and tricked finance into wiring money.", options: ["Weak passwords only", "No 2FA on email + phishing click", "Outdated antivirus", "Slow internet"], answer: 1, realWorld: "Twitter (2020) vishing led to account takeovers and Bitcoin scam." },
  { disaster: "A hospital's patient records were locked and a ransom demanded. The entry point was an unpatched server exposed to the internet.", options: ["No backups", "Unpatched system + exposed service", "Weak Wi-Fi", "Too many users"], answer: 1, realWorld: "WannaCry (2017) hit unpatched systems." },
  { disaster: "A user's crypto was drained after they connected their wallet to a 'free airdrop' site.", options: ["Weak password", "Connecting wallet to untrusted site", "No antivirus", "Slow phone"], answer: 1, realWorld: "Fake airdrop sites steal wallet approvals." },
  { disaster: "A family lost savings after a scammer cloned a grandchild's voice and called asking for bail money.", options: ["No VPN", "Trusting a voice without verifying", "Weak Wi-Fi", "Old phone"], answer: 1, realWorld: "Deepfake voice scams are rising." },
  { disaster: "An employee's reused password from a breached forum let attackers into the company network.", options: ["No firewall", "Password reuse", "No backups", "Slow laptop"], answer: 1, realWorld: "Credential stuffing exploits reuse." },
  { disaster: "A shopper's card was stolen after buying from a fake store with a too-good price.", options: ["No antivirus", "Trusting an unknown store + saved card", "Weak password", "No 2FA"], answer: 1, realWorld: "Fake stores steal payment details." },
  { disaster: "A phone number was ported to a criminal who then reset the victim's email and bank accounts.", options: ["No carrier PIN", "Weak phone case", "No VPN", "Old OS"], answer: 0, realWorld: "SIM swaps bypass SMS 2FA." },
  { disaster: "Ransomware destroyed a small business because backups were on the same network and got encrypted too.", options: ["No 2FA", "Backups not isolated/offline", "Weak passwords", "No antivirus"], answer: 1, realWorld: "Offline backups are essential." }
];

const deepfakeScenarios = [
  { text: "A video shows a CEO announcing a merger. The lip sync looks slightly off and the lighting is inconsistent.", answer: "fake", why: "Visual artifacts and lighting mismatches are deepfake tells.", realWorld: "Deepfake videos have been used to move stock prices." },
  { text: "Your 'son' calls crying, says he's in jail, and needs bail money now. He sounds exactly like him.", answer: "fake", why: "Voice cloning can mimic loved ones. Verify with a callback or code word.", realWorld: "Deepfake voice scams target families." },
  { text: "A public figure's official verified account posts a routine product update with consistent branding.", answer: "real", why: "Verified official channels with consistent branding are usually real.", realWorld: "Always confirm via official site." },
  { text: "An email from your boss has perfect grammar and asks you to buy gift cards urgently.", answer: "fake", why: "AI-written phishing with urgency is a red flag. Verify by phone.", realWorld: "AI phishing is on the rise." },
  { text: "A short voice note from a colleague asking for a file, matching their usual tone and context.", answer: "real", why: "Context and tone match; still verify sensitive requests.", realWorld: "Context matters but verify sensitive asks." }
];

const incidentScenarios = [
  { text: "You receive an alert: your email password was found in a breach. What is your first action?", choices: ["Ignore it", "Change that password and any reused ones, enable 2FA", "Delete the account", "Post about it"], answer: 1, why: "Change passwords and enable 2FA immediately.", realWorld: "Breach response in first hour limits damage." },
  { text: "Your computer suddenly encrypts files and shows a ransom note. What do you do?", choices: ["Pay immediately", "Disconnect from network, restore from backup, report", "Restart and hope", "Email the attackers"], answer: 1, why: "Isolate, restore from clean backup, report.", realWorld: "Offline backups defeat ransomware." },
  { text: "You suspect a colleague clicked a phishing link. What should the company do first?", choices: ["Fire the employee", "Isolate the device, reset credentials, investigate", "Ignore it", "Buy new computers"], answer: 1, why: "Containment and credential reset come first.", realWorld: "Fast containment limits spread." },
  { text: "You lost your phone. What is the first step?", choices: ["Buy a new phone", "Use Find My Device to lock/wipe, change account passwords", "Wait", "Post on social media"], answer: 1, why: "Lock/wipe and secure accounts.", realWorld: "Lost phones give instant access if unlocked." }
];

const privacyScenarios = [
  { text: "Which of these is oversharing on social media?", choices: ["Posting a sunset photo", "Posting your home address and vacation dates", "Sharing a recipe", "Liking a friend's post"], answer: 1, why: "Address and travel dates aid burglary and targeting.", realWorld: "Burglars use vacation posts." },
  { text: "A quiz asks 'What is your mother's maiden name?' to 'see your future'. What do you do?", choices: ["Answer honestly", "Skip or lie", "Share with friends", "Screenshot it"], answer: 1, why: "Security answers should never be shared.", realWorld: "Quizzes harvest security answers." },
  { text: "Which permission is unnecessary for a weather app?", choices: ["Location", "Internet", "Contacts", "Notifications"], answer: 2, why: "Weather apps don't need contacts.", realWorld: "Over-permissioned apps leak data." }
];

const setupScenarios = [
  { text: "Best Wi-Fi security setting for home?", choices: ["WEP", "WPA2/WPA3 with strong passphrase", "Open network", "WPS enabled"], answer: 1, why: "WPA2/WPA3 with strong passphrase is safest.", realWorld: "Weak Wi-Fi exposes all devices." },
  { text: "Best browser setting for security?", choices: ["Allow all pop-ups", "Keep browser updated, block third-party cookies", "Disable updates", "Install many extensions"], answer: 1, why: "Updates and cookie blocking reduce risk.", realWorld: "Browsers are a primary attack surface." },
  { text: "Best account recovery setup?", choices: ["SMS only", "Authenticator app + backup codes offline", "Security questions with public answers", "No recovery"], answer: 1, why: "Authenticator + offline backup codes.", realWorld: "Recovery is often the weakest link." }
];

/* ---------- Case studies ---------- */
const caseStudies = [
  { title: "Twitter Bitcoin scam (2020)", year: "2020", mistake: "Employees were tricked by phone (vishing) into giving admin access.", disaster: "Attackers took over accounts of Barack Obama, Joe Biden, Elon Musk and others, and ran a Bitcoin scam. Over $100k stolen in hours.", lesson: "Limit admin access. Train staff to verify callers. Use phishing-resistant 2FA." , videoId: "uvKTMgWRPw4"},
  { title: "Colonial Pipeline ransomware (2021)", year: "2021", mistake: "A single leaked VPN password with no 2FA gave attackers access.", disaster: "The largest fuel pipeline in the US shut down for days. Fuel shortages and panic buying across the East Coast.", lesson: "Use 2FA on every remote access. Rotate leaked passwords. Segment networks." , videoId: "eyyogKy3tW0"},
  { title: "Equifax breach (2017)", year: "2017", mistake: "A known Apache Struts vulnerability was not patched for months.", disaster: "Personal data of 147 million people stolen, including SSNs. Massive fines and reputation damage.", lesson: "Patch fast. Track assets. Automate vulnerability scanning." , videoId: "jgpOTPVlCq8"},
  { title: "Target breach (2013)", year: "2013", mistake: "Attackers entered via a small HVAC vendor with weak security.", disaster: "40 million card numbers stolen. Cost over $200 million. CEO resigned.", lesson: "Vet vendors. Segment networks. Monitor third-party access." , videoId: "uvKTMgWRPw4"},
  { title: "SolarWinds supply chain (2020)", year: "2020", mistake: "Attackers inserted malware into a trusted software update.", disaster: "Thousands of organizations, including US government agencies, were compromised for months.", lesson: "Verify software updates. Monitor for unusual behavior. Zero trust." , videoId: "n8mbzU0X2nQ"},
  { title: "Uber breach (2022)", year: "2022", mistake: "An employee's credentials were stolen via MFA fatigue (push bombing).", disaster: "Full access to Uber's internal systems, including source code and Slack.", lesson: "Use number-matching MFA. Train on push fatigue. Limit access." , videoId: "xSGJQWxeflk"},
  { title: "LastPass breach (2022)", year: "2022", mistake: "A developer's home computer was compromised, exposing vault backups.", disaster: "Encrypted password vaults stolen. Users with weak master passwords at risk.", lesson: "Use a strong master password. Keep work and personal devices separate." , videoId: "vKPGZHoHX8k"},
  { title: "MGM Resorts (2023)", year: "2023", mistake: "Attackers found an employee on LinkedIn and vished the IT help desk.", disaster: "Casinos and hotels shut down. Slot machines, ATMs, and room keys failed for days. ~$100M loss.", lesson: "Verify help desk requests. Limit what social media reveals." , videoId: "uvKTMgWRPw4"},
  { title: "MOVEit breach (2023)", year: "2023", mistake: "Zero-day in a file transfer tool, exploited at scale.", disaster: "Data of hundreds of organizations and millions of people exposed.", lesson: "Patch zero-days fast. Reduce data stored. Monitor vendors." , videoId: "jgpOTPVlCq8"},
  { title: "NotPetya (2017)", year: "2017", mistake: "Malware spread via a compromised Ukrainian accounting software update.", disaster: "Global shipping and pharma companies paralyzed. Billions in damages. Wiper, not ransomware.", lesson: "Backups offline. Network segmentation. Patch updates." , videoId: "n8mbzU0X2nQ"},
  { title: "WannaCry (2017)", year: "2017", mistake: "Unpatched Windows systems with SMB exposed.", disaster: "Hospitals and businesses worldwide encrypted. Hundreds of thousands of machines.", lesson: "Patch promptly. Disable unused services. Keep backups." , videoId: "eyyogKy3tW0"},
  { title: "British Airways (2018)", year: "2018", mistake: "Attackers injected malicious script into the payment page (Magecart).", disaster: "380,000 customers' payment details stolen. £20M fine.", lesson: "Monitor website code. Use subresource integrity. Segment payment pages." , videoId: "jgpOTPVlCq8"},
  { title: "Disney+ account takeovers (2019)", year: "2019", mistake: "Users reused passwords leaked in other breaches.", disaster: "Thousands of accounts stolen and resold within hours of launch.", lesson: "Use unique passwords. Enable 2FA." , videoId: "vKPGZHoHX8k"},
  { title: "Uber MFA fatigue (2022)", year: "2022", mistake: "Push bombing until an employee approved.", disaster: "Full internal access including source code.", lesson: "Use number-matching MFA. Train on fatigue." , videoId: "xSGJQWxeflk"},
  { title: "Okta support breach (2023)", year: "2023", mistake: "Attacker used stolen support credentials.", disaster: "Customer environments accessed.", lesson: "Limit support access. Monitor sessions." , videoId: "jgpOTPVlCq8"},
  { title: "Reddit (2023)", year: "2023", mistake: "Phishing of an employee led to source code and data access.", disaster: "Internal documents and code stolen.", lesson: "Phishing-resistant MFA. Staff training." , videoId: "JlQovysQBn0"},
  { title: "Cl0p MOVEit (2023)", year: "2023", mistake: "Zero-day exploited at scale.", disaster: "Millions of records across hundreds of orgs.", lesson: "Patch fast. Reduce data retention." , videoId: "jgpOTPVlCq8"},
  { title: "23andMe (2023)", year: "2023", mistake: "Credential stuffing on accounts with reused passwords.", disaster: "Genetic and ancestry data exposed.", lesson: "Unique passwords and 2FA." , videoId: "vKPGZHoHX8k"}
];

/* ---------- News ---------- */
const newsItems = [
  { date: "2025-11", title: "Rise in AI-powered phishing", summary: "Attackers use AI to write perfect, personalized phishing emails at scale.", takeaway: "Slow down. Verify senders. Don't trust polish alone." , videoId: "XBkzBrXlle0"},
  { date: "2025-10", title: "QR code scams in parking lots", summary: "Fake QR stickers on meters and signs redirect to payment-stealing sites.", takeaway: "Check the URL after scanning. Use the official app." , videoId: "XBkzBrXlle0"},
  { date: "2025-09", title: "Deepfake voice fraud grows", summary: "Cloned voices of family members used to request urgent money transfers.", takeaway: "Always verify with a callback or a secret question." , videoId: "gLoI9hAX9dw"},
  { date: "2025-08", title: "SIM swap attacks target crypto users", summary: "Attackers port phone numbers to bypass SMS 2FA and drain accounts.", takeaway: "Use authenticator apps. Add a carrier PIN." , videoId: "64p_WkYc9d0"},
  { date: "2025-07", title: "Ransomware hits small businesses", summary: "Small firms with weak backups are prime targets.", takeaway: "Keep offline backups. Patch systems." , videoId: "eyyogKy3tW0"},
  { date: "2025-06", title: "MFA fatigue attacks increase", summary: "Attackers spam push notifications until a user approves.", takeaway: "Use number-matching MFA. Never approve unexpected prompts." , videoId: "xSGJQWxeflk"},
  { date: "2025-05", title: "Fake job scams on social media", summary: "Scammers post fake jobs and ask for fees or personal data.", takeaway: "Real employers never ask for upfront fees." , videoId: "CDhAOvsyw2s"},
  { date: "2025-04", title: "Password reuse still top cause of account takeover", summary: "Leaked passwords from old breaches are tried everywhere.", takeaway: "Use unique passwords with a manager." , videoId: "vKPGZHoHX8k"},
  { date: "2025-03", title: "IoT botnets expand", summary: "Compromised smart devices used in large DDoS attacks.", takeaway: "Change default passwords. Update firmware." , videoId: "jgpOTPVlCq8"},
  { date: "2025-02", title: "OAuth consent phishing", summary: "Malicious apps request account access via OAuth.", takeaway: "Review connected apps. Grant least privilege." , videoId: "JlQovysQBn0"},
  { date: "2025-01", title: "Rise in quishing", summary: "QR code phishing grows in public spaces.", takeaway: "Verify URLs after scanning." , videoId: "XBkzBrXlle0"},
  { date: "2024-12", title: "Deepfake video scams", summary: "Synthetic videos used to impersonate executives.", takeaway: "Verify out of band." , videoId: "gLoI9hAX9dw"}
];

/* ---------- Tips & Checklist ---------- */
const tips = [
  { icon: "🔑", title: "Use a password manager", text: "Let it create long, unique passwords for every site." },
  { icon: "🛡️", title: "Turn on 2FA", text: "Start with email and bank accounts." },
  { icon: "🔄", title: "Update everything", text: "Auto-update your OS, browser, and apps." },
  { icon: "💾", title: "Back up your files", text: "Keep a copy in the cloud or on a drive." },
  { icon: "🚫", title: "Don't click unknown links", text: "Hover first. When in doubt, delete." },
  { icon: "📶", title: "Avoid public Wi-Fi for banking", text: "Use mobile data or a VPN instead." },
  { icon: "📱", title: "Review app permissions", text: "Remove access apps don't need." },
  { icon: "🕵️", title: "Keep profiles private", text: "Hide birthday, location, and family info." },
  { icon: "🧊", title: "Freeze your credit", text: "A free freeze stops most new-account fraud." },
  { icon: "📞", title: "Verify by phone", text: "Call back on an official number before acting." }
];

const checklistItems = [
  "I use a different password for every important account",
  "I use a password manager",
  "2FA is on for my email",
  "2FA is on for my bank",
  "My phone has a strong screen lock",
  "Find My Device is turned on",
  "My files are backed up",
  "Auto-update is on for my devices",
  "I don't click links in unexpected emails",
  "My social media is set to private",
  "I have a PIN on my carrier account",
  "I know how to freeze my credit",
  "I shred sensitive mail",
  "I verify payment requests by phone"
];

const badgesDef = [
  { id: "first_lesson", name: "First Step", desc: "Complete your first lesson", icon: "🌱" },
  { id: "halfway", name: "Halfway", desc: "Complete 50% of lessons", icon: "⚡" },
  { id: "graduate", name: "Graduate", desc: "Complete all lessons", icon: "🎓" },
  { id: "quiz_ace", name: "Quiz Ace", desc: "Score 100% on the quiz", icon: "🧠" },
  { id: "phish_spotter", name: "Phish Spotter", desc: "Win the phishing game", icon: "🎣" },
  { id: "scam_slayer", name: "Scam Slayer", desc: "Win the scam game", icon: "🛡️" },
  { id: "pw_pro", name: "Password Pro", desc: "Create a strong password", icon: "🔑" },
  { id: "streak_3", name: "On Fire", desc: "3-day streak", icon: "🔥" },
  { id: "url_detective", name: "URL Detective", desc: "Win the URL game", icon: "🔍" },
  { id: "decision_maker", name: "Decision Maker", desc: "Win the scenario game", icon: "🧭" },
  { id: "breach_matcher", name: "Breach Matcher", desc: "Win the breach game", icon: "🧩" },
  { id: "exam_pass", name: "Certified", desc: "Pass the final exam", icon: "📜" },
  { id: "game_master", name: "Game Master", desc: "Win all games", icon: "🏆" }
];

/* ---------- E-books ---------- */
const ebooks = [
  { title: "The Web Application Hacker's Handbook", author: "Dafydd Stuttard", desc: "Deep dive into web app security testing.", link: "https://www.google.com/search?tbm=bks&q=The+Web+Application+Hacker's+Handbook+Dafydd+Stuttard" },
  { title: "Hacking: The Art of Exploitation", author: "Jon Erickson", desc: "Programming and exploitation fundamentals.", link: "https://www.google.com/search?tbm=bks&q=Hacking:+The+Art+of+Exploitation+Jon+Erickson" },
  { title: "Social Engineering: The Art of Human Hacking", author: "Christopher Hadnagy", desc: "How attackers manipulate people.", link: "https://www.google.com/search?tbm=bks&q=Social+Engineering:+The+Art+of+Human+Hacking+Christopher+Hadnagy" },
  { title: "The Basics of Hacking and Penetration Testing", author: "Patrick Engebretson", desc: "Intro to ethical hacking.", link: "https://www.google.com/search?tbm=bks&q=The+Basics+of+Hacking+and+Penetration+Testing+Patrick+Engebretson" },
  { title: "Cybersecurity for Beginners", author: "Raef Meeuwisse", desc: "Plain-language cybersecurity overview.", link: "https://www.google.com/search?tbm=bks&q=Cybersecurity+for+Beginners+Raef+Meeuwisse" },
  { title: "Ghost in the Wires", author: "Kevin Mitnick", desc: "True story of a famous hacker.", link: "https://www.google.com/search?tbm=bks&q=Ghost+in+the+Wires+Kevin+Mitnick" },
  { title: "Countdown to Zero Day", author: "Kim Zetter", desc: "The story of Stuxnet.", link: "https://www.google.com/search?tbm=bks&q=Countdown+to+Zero+Day+Kim+Zetter" },
  { title: "Spam Nation", author: "Brian Krebs", desc: "Inside the global spam and malware economy.", link: "https://www.google.com/search?tbm=bks&q=Spam+Nation+Brian+Krebs" },
  { title: "Data and Goliath", author: "Bruce Schneier", desc: "Surveillance and data collection.", link: "https://www.google.com/search?tbm=bks&q=Data+and+Goliath+Bruce+Schneier" },
  { title: "The Cuckoo's Egg", author: "Clifford Stoll", desc: "Classic true cyber espionage story.", link: "https://www.google.com/search?tbm=bks&q=The+Cuckoo's+Egg+Clifford+Stoll" },
  { title: "Sandworm", author: "Andy Greenberg", desc: "Russian hackers and global cyberwar.", link: "https://www.google.com/search?tbm=bks&q=Sandworm+Andy+Greenberg" },
  { title: "This Is How They Tell Me the World Ends", author: "Nicole Perlroth", desc: "The cyber weapons arms race.", link: "https://www.google.com/search?tbm=bks&q=This+Is+How+They+Tell+Me+the+World+Ends+Nicole+Perlroth" }
];

/* ---------- Videos (search queries) ---------- */
const videoList = [
  { title: "Passwords, 2FA and Passkeys explained", id: "xSGJQWxeflk" },
  { title: "How hackers steal passwords (5 methods)", id: "vKPGZHoHX8k" },
  { title: "Phishing explained in 6 minutes", id: "XBkzBrXlle0" },
  { title: "Recognize and report phishing (CISA)", id: "JlQovysQBn0" },
  { title: "Ransomware attacks explained", id: "eyyogKy3tW0" },
  { title: "Malware: viruses, worms and trojans", id: "n8mbzU0X2nQ" },
  { title: "What is social engineering?", id: "uvKTMgWRPw4" },
  { title: "Every social engineering trick explained", id: "lczewNvAnZk" },
  { title: "Free Wi-Fi trap: how hackers steal your data", id: "wbmeNJfvMKU" },
  { title: "SIM swapping explained (and how to avoid it)", id: "64p_WkYc9d0" },
  { title: "How scammers take over your phone", id: "LsNNGxnXON8" },
  { title: "It is getting harder to spot a deepfake", id: "gLoI9hAX9dw" },
  { title: "10 common internet scams and how to avoid them", id: "CDhAOvsyw2s" },
  { title: "Privacy and security changes you must make", id: "JKxWh2QZo3Q" },
  { title: "Do VPNs really protect your privacy?", id: "zMahtD8TIwc" },
  { title: "Every type of cyber attack explained", id: "jgpOTPVlCq8" },
  { title: "Complete cybersecurity fundamentals", id: "GxFK7miFTLI" },
  { title: "Cybersecurity expert answers hacking questions", id: "yAkdi07egzc" }
];

/* ---------- Exam questions ---------- */
const examQuestions = quizQuestions.slice(0, 30).concat([
  { q: "Which action best prevents ransomware damage?", options: ["Paying ransom", "Offline backups", "Ignoring updates", "Weak passwords"], answer: 1, videoId: "eyyogKy3tW0", realWorld: "Offline backups saved businesses during NotPetya." },
  { q: "Best way to verify a suspicious money request?", options: ["Reply to email", "Call official number", "Click link", "Forward to friend"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "BEC often demands gift cards or wire transfers." },
  { q: "What makes a password strong?", options: ["Short and common", "Long, unique, random", "Your birthday", "Reused everywhere"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Long unique passwords resist cracking." },
  { q: "Which MFA is phishing-resistant?", options: ["SMS", "Security key (FIDO2)", "Email code", "Security question"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Security keys resist phishing." },
  { q: "What is the first step after a breach?", options: ["Post online", "Change email/bank passwords", "Buy device", "Wait"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "First hour matters most." },
  { q: "Which HTTP header helps prevent clickjacking?", options: ["X-Frame-Options", "Content-Type", "Accept-Language", "User-Agent"], answer: 0, videoId: "gWGhUdHItto", realWorld: "X-Frame-Options blocks framing." },
  { q: "What is a passkey?", options: ["A long password", "A cryptographic key bound to a device", "A 2FA code", "A security question"], answer: 1, videoId: "26NlT1eT-U4", realWorld: "Passkeys resist phishing." },
  { q: "What does DMARC do?", options: ["Encrypts email", "Authenticates email sender domain", "Blocks spam words", "Scans attachments" ], answer: 1, videoId: "XBkzBrXlle0", realWorld: "DMARC reduces spoofing." },
  { q: "Which is a sign of a compromised account?", options: ["Faster login", "Unknown sent messages", "More storage", "Better battery"], answer: 1, videoId: "XBkzBrXlle0", realWorld: "Unknown sent messages indicate takeover." }
]);
// mark realWorld and videoId optional
examQuestions.forEach(q => { if (!q.realWorld) q.realWorld = ""; if (!q.videoId) q.videoId = "XBkzBrXlle0"; });

/* ---------- Game metadata ---------- */
const gameMeta = [
  { id: "phish", name: "Spot the phish" },
  { id: "scam", name: "Scam or safe?" },
  { id: "pw", name: "Password lab" },
  { id: "url", name: "URL detective" },
  { id: "wwyd", name: "What would you do?" },
  { id: "breach", name: "Breach match" },
  { id: "deepfake", name: "Deepfake or real?" },
  { id: "incident", name: "Incident response" },
  { id: "privacy", name: "Privacy leak" },
  { id: "setup", name: "Secure setup" }
];