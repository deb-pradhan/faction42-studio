"""Generates the legal pages + 404 for the Faction42 site. Run from site/."""
HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — Faction42 Studio</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://faction42.studio/{slug}">
<meta name="robots" content="{robots}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Faction42 Studio">
<meta property="og:title" content="{title} — Faction42 Studio"><meta property="og:description" content="{desc}">
<meta property="og:url" content="https://faction42.studio/{slug}"><meta property="og:image" content="https://faction42.studio/img/og.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://faction42.studio/img/og.jpg">
<meta name="theme-color" content="#070707">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/css/legal.css">
</head>
<body>
<header class="top"><a href="/" aria-label="Faction42 Studio home"><span data-logo="h"></span></a><a class="back" href="/">Back to site</a></header>
<main>
'''
FOOT = '''
</main>
<footer><span>© 2026 Faction42 Studio. Human vision. Machine scale.</span><nav><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/ai-policy">AI &amp; likeness policy</a><a href="mailto:hello@faction42.studio">hello@faction42.studio</a></nav></footer>
<script src="/js/logo.js" defer></script>
</body></html>
'''
CSS = ''':root{--ink:#070707;--paper:#f4f4f2;--red:#D3141F;--mid:#6b6b6b;--line:rgba(7,7,7,.12)}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.65 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}
.top{display:flex;justify-content:space-between;align-items:center;padding:20px clamp(16px,4vw,48px);border-bottom:1px solid var(--line);position:sticky;top:0;background:rgba(244,244,242,.92);backdrop-filter:blur(10px);z-index:5}
.top .f42{height:38px;width:auto}.top .f42-wrap{display:inline-flex}
.top .back{font-weight:600;font-size:15px;text-decoration:none;padding:10px 16px;border-radius:99px;background:var(--ink);color:var(--paper);transition:background .3s}
.top .back:hover{background:var(--red)}
main{max-width:780px;margin:0 auto;padding:64px clamp(16px,4vw,24px) 80px}
.eyebrow{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--red)}
h1{font-weight:800;font-size:clamp(40px,7vw,72px);line-height:.92;letter-spacing:-.05em;text-transform:uppercase;margin:14px 0 18px}
.meta{font-family:"JetBrains Mono",monospace;font-size:12px;color:var(--mid);letter-spacing:.03em;text-transform:uppercase;margin-bottom:36px}
.lead{font-size:20px;line-height:1.55;color:#333;margin-bottom:36px}
h2{font-weight:800;font-size:clamp(22px,3vw,28px);letter-spacing:-.03em;margin:48px 0 10px;padding-top:24px;border-top:1px solid var(--line)}
h3{font-size:18px;margin:24px 0 6px;letter-spacing:-.01em}
p,li{color:#2a2a2a}ul{padding-left:20px}li{margin:6px 0}
.toc{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px 22px;margin:0 0 20px}
.toc ol{margin:6px 0 0;padding-left:20px;columns:2;column-gap:28px;font-size:15px}
table{width:100%;border-collapse:collapse;font-size:15px;margin:12px 0}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}th{font-weight:700}
.cta{display:inline-block;background:var(--red);color:var(--paper);padding:14px 22px;border-radius:99px;font-weight:700;text-decoration:none}
footer{border-top:1px solid var(--line);padding:28px clamp(16px,4vw,48px);display:flex;flex-wrap:wrap;gap:18px;justify-content:space-between;font-size:14px;color:var(--mid)}
footer nav{display:flex;gap:18px;flex-wrap:wrap}
@media (max-width:640px){.toc ol{columns:1}}
'''
LAWS = "India, the EU/UK, UAE, Thailand and the US"


def page(slug, title, desc, body, robots="index, follow"):
    with open(f"{slug}.html", "w") as f:
        f.write(HEAD.format(title=title, desc=desc, slug=slug, robots=robots) + body + FOOT)


with open("css/legal.css", "w") as f:
    f.write(CSS)

page("privacy", "Privacy Policy",
     f"How Faction42 Studio collects, uses and protects personal data, with rights for visitors and clients in {LAWS}.", '''
<span class="eyebrow">[ Legal ]</span>
<h1>Privacy Policy</h1>
<div class="meta">Effective 29 November 2026 &middot; Version 1.0</div>
<p class="lead">We keep this simple: this website does not use tracking cookies, analytics or advertising pixels. We only collect what you choose to send us, and what we need to run a film production for you.</p>
<div class="toc"><strong>On this page</strong><ol>
<li><a href="#who">Who we are</a></li><li><a href="#collect">What we collect</a></li><li><a href="#use">How and why we use it</a></li><li><a href="#cookies">Cookies and embeds</a></li><li><a href="#share">Who we share it with</a></li><li><a href="#transfer">International transfers</a></li><li><a href="#keep">How long we keep it</a></li><li><a href="#security">Security</a></li><li><a href="#rights">Your rights by region</a></li><li><a href="#children">Children</a></li><li><a href="#changes">Changes</a></li><li><a href="#contact">Contact and grievances</a></li></ol></div>

<h2 id="who">1. Who we are</h2>
<p>Faction42 Studio ("Faction42", "we", "us") is an AI film studio based in India that works with brands, founders and filmmakers in India, the United Arab Emirates, Thailand, the United States, the United Kingdom, the European Union and elsewhere. For the laws listed below, Faction42 Studio is the data controller (a "data fiduciary" under Indian law) for the personal data described in this policy.</p>

<h2 id="collect">2. What we collect</h2>
<h3>Information you give us</h3>
<ul>
<li><strong>Enquiries:</strong> your name, email address, company, role, and anything you write when you email us or book a call.</li>
<li><strong>Project materials:</strong> briefs, scripts, brand assets, footage and product images, and, only with written consent, images, video or voice recordings of a person whose likeness will appear in a film.</li>
<li><strong>Greenlight applications:</strong> your name, contact details, script or treatment, and creative background.</li>
<li><strong>Billing details:</strong> company name, billing address and tax identifiers needed to invoice you. We do not store card numbers.</li>
</ul>
<h3>Information collected automatically</h3>
<ul>
<li><strong>Server logs:</strong> our hosting provider records standard request data (IP address, browser type, page requested, date and time) to keep the site secure and running. We do not use these logs to profile you.</li>
<li><strong>No analytics, no ad trackers:</strong> we do not run analytics scripts, advertising pixels or third-party tracking on this website. Fonts and scripts are served from our own server.</li>
</ul>

<h2 id="use">3. How and why we use it</h2>
<table><tr><th>Purpose</th><th>Legal basis (GDPR / UK GDPR)</th></tr>
<tr><td>Reply to your enquiry and prepare a proposal</td><td>Steps at your request before a contract; legitimate interests</td></tr>
<tr><td>Produce, deliver and support your project</td><td>Performance of a contract</td></tr>
<tr><td>Create content using a real person's likeness or voice</td><td>Explicit, written consent from that person</td></tr>
<tr><td>Review Greenlight applications</td><td>Steps at your request before a contract; consent</td></tr>
<tr><td>Invoicing, tax and accounting</td><td>Legal obligation</td></tr>
<tr><td>Keep the website secure</td><td>Legitimate interests</td></tr>
</table>
<p>Under India's Digital Personal Data Protection Act, 2023, we process personal data on the basis of your consent or for legitimate uses permitted by the Act, such as where you voluntarily provide data for a specified purpose. We do not sell personal data, and we do not use it for targeted advertising.</p>

<h2 id="cookies">4. Cookies and embedded video</h2>
<p>This website does not set cookies. Some films on this site are hosted on YouTube. To protect your privacy, the YouTube player is <strong>not loaded until you click play</strong>, and we use YouTube's privacy-enhanced mode (youtube-nocookie.com). When you choose to play a film, YouTube (Google) may set cookies or similar storage and process data under <a href="https://policies.google.com/privacy" rel="noopener" target="_blank">Google's Privacy Policy</a>. Because we use no non-essential cookies ourselves, we do not show a cookie banner.</p>

<h2 id="share">5. Who we share it with</h2>
<p>We share personal data only with service providers that help us run the studio, and only as much as they need:</p>
<ul>
<li><strong>Hosting and infrastructure</strong> (for example, our website host and cloud storage) to serve the site and store project files.</li>
<li><strong>Email and productivity tools</strong> to communicate with you and manage projects.</li>
<li><strong>AI model and media providers</strong> used to produce your films. We send only the materials a shot requires and, where a provider offers the option, choose settings that stop your materials being used to train their models.</li>
<li><strong>Professional advisers</strong> (lawyers, accountants) and <strong>authorities</strong> where the law requires it.</li>
</ul>
<p>Our providers act on our instructions under contracts that require them to protect your data.</p>

<h2 id="transfer">6. International transfers</h2>
<p>We are based in India and some of our providers process data in other countries, including the United States and the European Union. Where data from the EU, UK, UAE or Thailand is transferred abroad, we rely on safeguards recognised by the relevant law, such as Standard Contractual Clauses or the recipient's own compliance commitments.</p>

<h2 id="keep">7. How long we keep it</h2>
<ul>
<li>Enquiries that do not become projects: up to 24 months, then deleted.</li>
<li>Project materials and deliverables: for the contract term plus up to 3 years, unless your contract says otherwise.</li>
<li>Likeness and voice materials: only as long as the written consent allows; deleted or returned when consent ends.</li>
<li>Invoices and accounting records: as long as tax law requires (in India, generally 8 years).</li>
<li>Server logs: kept by our host for a short period for security.</li>
</ul>

<h2 id="security">8. Security</h2>
<p>We use encrypted connections (HTTPS), access controls, and reputable providers with their own security programmes. No system is perfectly secure; if a breach affects your data, we will notify you and the relevant authorities as the law requires.</p>

<h2 id="rights">9. Your rights by region</h2>
<p>Contact us to exercise any of these rights. We respond within the time the applicable law sets (usually 30 days).</p>
<h3>India: Digital Personal Data Protection Act, 2023</h3>
<p>You can request a summary of the personal data we process and who we share it with, ask us to correct, complete, update or erase it, withdraw consent at any time, nominate another person to exercise your rights, and raise a grievance with us (see section 12). If you are not satisfied, you may complain to the Data Protection Board of India.</p>
<h3>European Union and United Kingdom: GDPR / UK GDPR</h3>
<p>You have the right to access, rectify, erase, restrict or object to processing, to data portability, and to withdraw consent at any time. You can complain to your local supervisory authority (in the UK, the Information Commissioner's Office).</p>
<h3>United Arab Emirates: Federal Decree-Law No. 45 of 2021 (PDPL)</h3>
<p>You have the right to obtain information about the processing of your data, to request correction or erasure, to restrict or object to processing, and to withdraw consent.</p>
<h3>Thailand: Personal Data Protection Act B.E. 2562 (PDPA)</h3>
<p>You have the right to access and obtain a copy of your data, to data portability, to object, to request erasure, restriction or correction, and to withdraw consent. You may complain to the Personal Data Protection Committee.</p>
<h3>United States, including California (CCPA / CPRA)</h3>
<p>You have the right to know what personal information we collect and how we use it, to request deletion or correction, and not to be discriminated against for exercising your rights. <strong>We do not sell or share personal information</strong> for cross-context behavioural advertising, and we do not use sensitive personal information to infer characteristics about you.</p>

<h2 id="children">10. Children</h2>
<p>This website and our services are for businesses and adults. We do not knowingly collect personal data from anyone under 18. Any project involving a minor's likeness requires verifiable written consent from a parent or legal guardian.</p>

<h2 id="changes">11. Changes to this policy</h2>
<p>We may update this policy as our services or the law change. We will post the new version here with a new effective date, and tell active clients about material changes.</p>

<h2 id="contact">12. Contact and grievances</h2>
<p>For privacy questions, requests or complaints (including as our grievance contact under Indian law), email <a href="mailto:hello@faction42.studio?subject=Privacy%20request">hello@faction42.studio</a> with the subject "Privacy request". Tell us which country you are in so we can apply the right law.</p>
''')

page("terms", "Terms of Use",
     "Terms for using the Faction42 Studio website, including portfolio, intellectual property and the separate agreements that govern client projects.", '''
<span class="eyebrow">[ Legal ]</span>
<h1>Terms of Use</h1>
<div class="meta">Effective 29 November 2026 &middot; Version 1.0</div>
<p class="lead">These terms cover your use of faction42.studio. Client work is governed by a separate signed agreement, which takes priority over anything on this website.</p>

<h2>1. About these terms</h2>
<p>By using this website you agree to these terms. If you do not agree, please do not use the site. "Faction42", "we" and "us" mean Faction42 Studio.</p>

<h2>2. Our services and client agreements</h2>
<p>The packages described on this site (Hero Film, Visibility Retainer, Brand World, Founder Studio, Launch Sprint and the 42 Greenlight tiers) are summaries. Scope, deliverables, timelines, fees, deposits, revision rounds, usage rights and licensing are set out in a written proposal and services agreement for each engagement. Nothing on this website is an offer capable of acceptance; prices and availability are confirmed in writing.</p>

<h2>3. Intellectual property</h2>
<ul>
<li>The website, its design, code and text, the Faction42 name and logo, the "Kaaka" character, and the studio's pipelines, tools and trained models belong to Faction42 Studio or its licensors.</li>
<li>Rights in client deliverables are granted to clients under their services agreement. Writers and filmmakers keep the rights to their own scripts and stories.</li>
<li>You may share links to this site and to our films. You may not copy, scrape, reproduce or reuse site content, films or code for commercial purposes without our written permission.</li>
</ul>

<h2>4. Portfolio, concept and fan work</h2>
<p>Some films shown on this site and our channels are <strong>unofficial concept or fan tributes</strong> made to demonstrate craft. They are fictional, are labelled as AI-generated, and are not endorsed by, affiliated with, or sponsored by any person, film, studio, brand or political party depicted or referenced. All trademarks and names belong to their owners. Some demonstration frames on this site use publicly available AI example footage, credited in our source records. If you believe any content infringes your rights or misrepresents you, contact us and we will review it promptly and remove it where appropriate (see section 8).</p>

<h2>5. Acceptable use</h2>
<p>Do not use this website to break the law, to attempt unauthorised access to our systems, to introduce malware, to overload the site, or to harvest data. Do not use our name, logo or films in a way that suggests a relationship with us that does not exist.</p>

<h2>6. Third-party links and embeds</h2>
<p>The site links to and embeds third-party services such as YouTube, Instagram and LinkedIn. Their own terms and privacy policies apply, and we are not responsible for their content or practices.</p>

<h2>7. Disclaimers and liability</h2>
<p>The website and its content are provided "as is" for general information. Statistics such as view counts reflect public platform data at the time of publishing and may change. To the fullest extent permitted by law, we are not liable for indirect or consequential loss arising from your use of the website. Nothing in these terms limits liability that cannot be limited by law, including any rights you have as a consumer where you live.</p>

<h2>8. Takedown and complaints</h2>
<p>To report content, request removal of a likeness, or raise an intellectual-property concern, email <a href="mailto:hello@faction42.studio?subject=Takedown%20request">hello@faction42.studio</a> with the subject "Takedown request", the content's link, and your reason. We aim to respond within 5 working days.</p>

<h2>9. Governing law</h2>
<p>These website terms are governed by the laws of India, and the courts of India have jurisdiction, without affecting any mandatory consumer protections available to you where you live. Client engagements may specify a different governing law in the signed agreement.</p>

<h2>10. Changes</h2>
<p>We may update these terms. The version on this page, with its effective date, is the one that applies.</p>
''')

page("ai-policy", "AI, Disclosure and Likeness Policy",
     "How Faction42 Studio uses AI in film production: disclosure by default, written consent for any real person's likeness or voice, ownership, data and takedowns.", '''
<span class="eyebrow">[ Policy ]</span>
<h1>AI, disclosure &amp; likeness</h1>
<div class="meta">Effective 29 November 2026 &middot; Version 1.0</div>
<p class="lead">AI is our camera, not our author. Directors write, board and direct every film; machines render it. These are the commitments we make to clients, audiences and the people who appear in our work.</p>

<h2>1. We disclose AI by default</h2>
<p>Films we produce with generative AI are labelled as AI-generated or AI-assisted when we publish them, and we advise clients to keep that disclosure. We track platform rules (such as YouTube, Meta, TikTok and X) and advertising regulators' guidance on labelling synthetic or altered media in the markets we serve, including India, the UAE, Thailand, the US, the UK and the EU, and we build the required labels into deliverables.</p>

<h2>2. Real people need written consent</h2>
<ul>
<li>For client and commercial work, we only create content using a real person's face, body, voice or other identifying features with that person's <strong>explicit, written consent</strong>, covering the specific use, duration and territories.</li>
<li>Founder Studio series are made only with the founder's own signed likeness consent. Consent can be withdrawn for future use at any time.</li>
<li>We do not make sexual, defamatory, deceptive or harassing content of real people, and we do not make political persuasion ads that impersonate real candidates or officials.</li>
<li>Content involving a minor requires verifiable consent from a parent or legal guardian.</li>
</ul>

<h2>3. Concept and fan tributes</h2>
<p>Our own channels include unofficial concept films and fan tributes that reference public figures and existing films. They are clearly labelled as AI-generated fiction, are not sold or used to advertise any product, and are not endorsed by the people or rights holders referenced. We remove such work promptly if the person depicted or the rights holder asks us to.</p>

<h2>4. Ownership and licensing</h2>
<ul>
<li><strong>Clients</strong> receive the usage rights set out in their services agreement for the final deliverables.</li>
<li><strong>Writers and filmmakers</strong> keep the rights to their scripts and stories; Greenlight agreements spell out any co-producer credit or backend points.</li>
<li><strong>The studio</strong> keeps its pipelines, tools, workflows and trained models. Brand Worlds (characters and styles trained for a client) are licensed for that client's use as agreed.</li>
<li>The copyright status of AI-generated material is still developing in many countries. We tell clients where this affects their plans, and we position Greenlight films as proof-of-concept pitch material.</li>
</ul>

<h2>5. Your materials and model training</h2>
<p>We use client materials only to make that client's work. We do not use your brand assets, footage, scripts or likeness to train models for anyone else. Where third-party providers offer settings that prevent customer data being used for training, we use them.</p>

<h2>6. Safety and quality</h2>
<p>Every film is reviewed by a human director before delivery. We check for unintended likenesses, trademarks, unsafe content and factual claims, and we write revision limits and approval steps into every package.</p>

<h2>7. Report a concern</h2>
<p>If you see your likeness, voice or work in our content without permission, or you believe a film is misleading, email <a href="mailto:hello@faction42.studio?subject=AI%20content%20concern">hello@faction42.studio</a> with the subject "AI content concern". We aim to respond within 5 working days and will remove content where appropriate.</p>
''')

page("404", "Page not found", "This page does not exist.", '''
<span class="eyebrow">[ 404 &middot; Lost frame ]</span>
<h1>Cut. This scene<br>doesn't exist.</h1>
<p class="lead">The page you're looking for was moved, renamed or never shot. Let's get you back to the film.</p>
<p><a class="cta" href="/">Back to Faction42</a></p>
''', robots="noindex")
print("pages written")
