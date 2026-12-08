(function () { const a = document.createElement("link").relList; if (a && a.supports && a.supports("modulepreload")) return; for (const o of document.querySelectorAll('link[rel="modulepreload"]')) l(o); new MutationObserver(o => { for (const n of o) if (n.type === "childList") for (const u of n.addedNodes) u.tagName === "LINK" && u.rel === "modulepreload" && l(u) }).observe(document, { childList: !0, subtree: !0 }); function d(o) { const n = {}; return o.integrity && (n.integrity = o.integrity), o.referrerPolicy && (n.referrerPolicy = o.referrerPolicy), o.crossOrigin === "use-credentials" ? n.credentials = "include" : o.crossOrigin === "anonymous" ? n.credentials = "omit" : n.credentials = "same-origin", n } function l(o) { if (o.ep) return; o.ep = !0; const n = d(o); fetch(o.href, n) } })(); (function () {
  const c = "https://github.com/Adityaa-100x", a = "https://github.com/Adityaa-100x", d = [["Second-year student at IIT Jodhpur", "Undergrad Computer Science builder"], ["specialising in Applied AI and Data Science", "focusing on SaaS platforms and applied AI"], ["specialising in Applied AI & Data Science", "focusing on SaaS platforms and applied AI"], ["Applied AI and Data Science", "Computer Science & AI Systems"], ["Applied AI & Data Science", "Computer Science & AI Systems"], ["AI and Data Science", "Computer Science & AI Systems"], ["AI & Data Science", "Computer Science & AI Systems"], ["IIT Jodhpur", "UG"], ["IIT-J", "UG"], ["PSIT Kanpur, Uttar Pradesh", "India (Delhi & UG Campus)"], ["PSIT Kanpur", "UG"], ["adityarajIITj", "Adityaa-100x"], ["b25bs1020@iitj.ac.in", "github.com/Adityaa-100x"], ["honey—", "aditya—"], ["Honey", "Aditya"], ["©2025", "©2026"], ["hello@withhoney.com", "github.com/Adityaa-100x"], ["NEWSLETTER ACCESS", "GITHUB"], ["NEWSLETTER\u2028ACCESS", "GITHUB"], ["HIRE US", "CONTACT"], ["LINKEDIN", "GITHUB"], ["Move like a startup ", "Build at the frontier "], ["even if you aren't one.", "shipping things that matter."], ["even if you aren’t one.", "shipping things that matter."], ["PARTNERS IN CRIME", "TECH STACK"], ["escape velocity", "view work"], ["Honey is a hyper-nimble, fully-embedded design and growth wing", "Second-year student at PSIT Kanpur, specialising in Computer Science. My journey started with one question: how efficient and helpful technological solutions can be?"], ["Software engineer passionate about building scalable backends and modern web systems.", "Computer Science student at PSIT Kanpur."], ["SERVICES", "SKILLS"], ["We write, design and build for billion dollar brands.", "Technical toolkit."], ["Strategy", "React.js"], ["Campaigns", "Node.js / Express"], ["Copywriting", "JavaScript / Python"], ["Art Direction", "Tailwind CSS"], ["ArtDirection", "Tailwind CSS"], ["Branding", "PostgreSQL / MongoDB"], ["UI/UX", "Docker & AWS"], ["Video", "Redis & WebSockets"], ["Web Design", "Nginx & Architecture"], ["WebDesign", "Nginx & Architecture"], ["Landing pages that make your customers weak in the knees. Design worthy of a museum wall. Copy that reads like poetry and sells like Ogilvy. UX/UI as sticky as hot tar in North Carolina. Paid ads that sell like a Florida Snow Cone Vendor on the hottest day of the year. Pitch decks that writes checks. Advertising campaigns that give Don Draper a run for his money. And a whole lot of other shit we’re not allowed to talk about here.", "A versatile arsenal spanning modern full-stack web architecture and applied AI systems — React, Node.js, Python, PostgreSQL, REST APIs, Docker, and LLM integrations. Engineered for scalability, reliability, and shipping intelligent end-to-end solutions."], ["A growing arsenal focused on AI/ML with a solid systems foundation — Python, PyTorch, NLP, Linux, and transformer architectures. Learn by building; every project is an opportunity to grow.", "A versatile arsenal spanning modern full-stack web architecture and applied AI systems — React, Node.js, Python, PostgreSQL, REST APIs, Docker, and LLM integrations. Engineered for scalability, reliability, and shipping intelligent end-to-end solutions."], ["A robust software engineering toolkit spanning frontend, backend, databases, and DevOps. Focused on building reliable, maintainable systems that scale.", "A versatile arsenal spanning modern full-stack web architecture and applied AI systems — React, Node.js, Python, PostgreSQL, REST APIs, Docker, and LLM integrations. Engineered for scalability, reliability, and shipping intelligent end-to-end solutions."], ["MUM’S THE WORD", "VIEW GITHUB"], ["HOW WE WORK", "MY JOURNEY"], ["(Our process is as easy as 1… 2… 3…)", "(Three milestones and counting.)"], ["(Four milestones and counting.)", "(Three milestones and counting.)"], ["It’s not a deal with the devil", "Driven by curiosity, powered by code."], ["It’s not a deal with", "Driven by curiosity,"], ["the devil.", "powered by code."], ["One Problem", "Delhi & The Grind"], ["Joined PSIT Kanpur", "Delhi & The Grind"], ["Foundations & Core CS", "Delhi & The Grind"], ["We don’t solve problems. We overwhelm them. We focus on the biggest baddest wolf plaguing your enterprise and we throw all of our resources, expertise and creative powers at taking it down.", "BORN AND RAISED IN DELHI — AN EXTROVERTED EXPLORER WHO THRIVES ON TALKING TO PEOPLE AND COLLABORATING. FROM BOWLING LONG SPELLS IN TEST MATCHES AND PRODUCING MUSICAL BEATS TO STUDYING MECHANICS DAY AND NIGHT TO CRACK JEE MAINS, MY EARLY PATH WAS DEFINED BY GRIT, CREATIVE CURIOSITY, AND UNSTOPPABLE DRIVE."], ["Deep dive into computer science fundamentals — algorithms, data structures, computer networks, and operating systems.", "BORN AND RAISED IN DELHI — AN EXTROVERTED EXPLORER WHO THRIVES ON TALKING TO PEOPLE AND COLLABORATING. FROM BOWLING LONG SPELLS IN TEST MATCHES AND PRODUCING MUSICAL BEATS TO STUDYING MECHANICS DAY AND NIGHT TO CRACK JEE MAINS, MY EARLY PATH WAS DEFINED BY GRIT, CREATIVE CURIOSITY, AND UNSTOPPABLE DRIVE."], ["B.Tech in Computer Science at PSIT Kanpur begins. PSIT Kanpur '29 — where theory meets terminals, papers, and late-night experiments.", "BORN AND RAISED IN DELHI — AN EXTROVERTED EXPLORER WHO THRIVES ON TALKING TO PEOPLE AND COLLABORATING. FROM BOWLING LONG SPELLS IN TEST MATCHES AND PRODUCING MUSICAL BEATS TO STUDYING MECHANICS DAY AND NIGHT TO CRACK JEE MAINS, MY EARLY PATH WAS DEFINED BY GRIT, CREATIVE CURIOSITY, AND UNSTOPPABLE DRIVE."], ["Two Weeks", "Hacking & Winning"], ["First Python Project", "Hacking & Winning"], ["Like your dev teams, we work in two-week sprints. Once we’ve honed in on a problem, we spend two weeks solving it. Then, we move on to the next.", "ENTERED COMPUTER SCIENCE AND FELL IN LOVE WITH BUILDING AT RAPID SPEED. DIVED HEADFIRST INTO COMPETITIVE HACKATHONS — TURNING COMPLEX PROBLEMS INTO PRODUCTION-READY SYSTEMS UNDER 36-HOUR PRESSURE, COMPETING AGAINST TOP MINDS, AND CLINCHING WINS WITH COLD-BLOODED EXECUTION."], ["Built automation scripts and data pipelines — my first hands-on taste of turning ideas into running code.", "ENTERED COMPUTER SCIENCE AND FELL IN LOVE WITH BUILDING AT RAPID SPEED. DIVED HEADFIRST INTO COMPETITIVE HACKATHONS — TURNING COMPLEX PROBLEMS INTO PRODUCTION-READY SYSTEMS UNDER 36-HOUR PRESSURE, COMPETING AGAINST TOP MINDS, AND CLINCHING WINS WITH COLD-BLOODED EXECUTION."], ["Three Months", "Leading Google Club"], ["Crystal Auth System", "Leading Google Club"], ["Rather than locking you into an iron-clad year-long contract, we ask our clients to commit to just 3-months at a time. We’re confident you’ll be so overwhelmed with the value we provide, you’ll want to re-up quarter after quarter after quarter.", "ELECTED PRESIDENT OF A DEVELOPER COMMUNITY BACKED BY GOOGLE — LEADING HUNDREDS OF BUILDERS, HOSTING FLAGSHIP TECH WORKSHOPS, AND SCALING COLLABORATIVE CULTURE. FROM ARCHITECTING FULL-STACK & APPLIED AI TO MASTERING NEW FRONTIERS: THE BUILD NEVER STOPS, STILL LEARNING EVERY COMMIT."], ["Designed a secure authentication framework from scratch — multi-factor auth, modern encryption, and secure session lifecycle management.", "ELECTED PRESIDENT OF A DEVELOPER COMMUNITY BACKED BY GOOGLE — LEADING HUNDREDS OF BUILDERS, HOSTING FLAGSHIP TECH WORKSHOPS, AND SCALING COLLABORATIVE CULTURE. FROM ARCHITECTING FULL-STACK & APPLIED AI TO MASTERING NEW FRONTIERS: THE BUILD NEVER STOPS, STILL LEARNING EVERY COMMIT."], ["CLIENTS", "PROJECTS"], ["Goliath meet David.", "Selected work."], ["David meet Goliath.", "Things I've built."], ["We’ve always wondered what would happen if David and Goliath set aside their differences and got into business together. Our hunch is they’d make a hell of a lot of money.", "Hands-on systems I've shipped or am actively exploring — from secure auth to language models built layer by layer."], ["Something is lost when startups make the transition to enterprise. What they gain in capital, headcount and clout, they lose in creativity, agility and chutzpah.", "Modern Web Applications: React, Next.js, TypeScript, Tailwind CSS, Git, Docker, and RESTful API integrations."], ["Honey is a propulsion agency inside the planet’s biggest and most notorious enterprises, allowing them to build, market and innovate like startups.", "More experiments in AI, data science, and systems programming ship regularly. Open to collaborate on research and interesting builds."], ["HUG IT OUT", "GITHUB"], ["BEFORE // HONEY©", "BEFORE COLLEGE"], ["// HONEY©", "// SOFTWARE ENGINEER"], ["AFTER HONEY", "AFTER CODE"], ["LOVE BOMBING.", "CRYSTAL AUTH."], ["Agencies romance you like a rising Hollywood starlet. Rolling out the red carpet with grand promises of global adoration, endless award nominations and 22-minute standing ovations.", "A secure authentication framework built from scratch — MFA, modern encryption, and session lifecycle management. Production-ready."], ["GAS LIGHTING.", "INDIGENOUS LLM."], ["As the ink on the contract dries, effort evaporates into thin air. Meetings and updates never come. You spend weeks treading through “R&D” hell, burning cash like firewood. They promised the world. You're left with a ghost town.", "Hands-on exploration of building a Large Language Model from the ground up — understanding transformers by writing every layer from scratch."], ["GHOSTING.", "MORE IN THE PIPELINE."], ["Shackled by long-term contracts, founders watch budgets die on the vine. CMOs quietly change their LinkedIn status to “open to work” in preparation for project failure. All the while, your agency is nowhere to be found.", "Constant experiments in AI, data science, and systems programming. New repos ship regularly — more in the pipeline."], ["MOVE FASTER.", "OPEN SOURCE."], ["We don’t chase deadlines. We devour them. We move like a jaguar that hasn’t eaten in days––that smells blood. Our hunger is insatiable. Every two weeks you get cunning campaigns, delicious designs and criminally good copy you can deploy immediately.", "Community-driven development accelerates everything. You'll find me in the Linux terminal, contributing to open source, or reading transformer papers at 2 AM."], ["PRODUCE MORE.", "REACT."], ["Great brands, like artists, are prolific. Picasso produced 50,000 works of art over the course of his lifetime. You should be no different. In less than 90 days, you’ll experience a prolificness that will make your competitors call emergency board meetings.", "React.js, Node.js, Express.js, Docker, AWS — architecting resilient full-stack applications, REST APIs, and scalable distributed systems."], ["SELL BEAUTIFULLY.", "SYSTEMS."], ["Ogilvy said it best: It’s not creative unless it sells. That's the law around here. It’s the gospel. Every piece of work we produce for you is built like a Ferrari. It’s designed with the sole intention to win. It just so happens to look pretty, too.", "Linux, Git, Docker, Pandas/NumPy — solid systems foundation underneath every ML experiment."], ["HOW we sprint", "PHILOSOPHY"], ["How We Sprint", "How I Work"], ["We work in two-week sprints. This allows us to move at the pace of a jackrabbit in a pair of Moon Boots, while giving us ample time to conjure up magic.", "Learn by building. Every project is an opportunity to grow — interactive UIs, responsive web apps, and modern frontend systems."], ["Phase 01: The Rendezvous", "Phase 01: Explore"], ["Phase 02: The Silence", "Phase 02: Build"], ["Phase 03: The Exhibition", "Phase 03: Ship"], ["Phase 04: The Alterations", "Phase 04: Iterate"], ["01. Rendezvous", "01. Explore"], ["We meet every other Friday to review the work of the previous sprint and outline the next one. Think of it like that war room in World of WarCraft right before Leroy Jenkins charges into the void.", "Read papers, sketch architectures, and pick a problem worth solving — usually at the intersection of AI, security, or systems."], ["pool rules", "principles"], ["POOL RULES", "PRINCIPLES"], [`At every public pool, you can find a sun-faded, water-logged sign on the wall displaying a set of "Pool Rules". No diving. No gaping wounds. No urinating. Etcetera. These rules exist to keep things from getting too out of hand. We've established our own set of "Pool Rules" here at Honey, inspired by some of the greatest men and women to ever exist.`, "Principles I work by — borrowed from builders, researchers, and the open-source community."], ["BE PROLIFIC.", "BUILD IN PUBLIC."], ["HAVE A POINT OF VIEW.", "READ THE PAPERS."], ["TAKE NO PRISONERS.", "SHIP THE CODE."], ["BE ORIGINAL.", "STAY CURIOUS."], ["IF YOU CAN'T BE ORIGINAL, BE BETTER THAN ORIGINAL.", "IF YOU CAN'T BE FIRST, BE THOROUGH."], ["DON'T TAKE NO SHIT.", "DEBUG UNTIL IT WORKS."], ["GREATNESS IS GOOD COMPOUNDED OVER TIME.", "SKILLS COMPOUND WITH EVERY COMMIT."], ["CHARGE A LOT BUT GIVE THEM MORE THAN THEY PAY FOR.", "OVER-DELIVER ON EVERY PROJECT."], ["IT'S NOT CREATIVE UNLESS YOU DO SOMETHING THAT SCARES YOU.", "GROW BY TACKLING HARD PROBLEMS."], ["IF YOU AREN'T PISSING SOMEONE OFF, YOU'RE DOING SOMETHING WRONG.", "QUESTION ASSUMPTIONS. ALWAYS."], ["ALL CRITICISMS MUST BE ACCOMPANIED BY SUGGESTIONS.", "CRITIQUE WITH CONSTRUCTIVE FIXES."], ["BE YOUR CLIENT'S MOST LOYAL CUSTOMER.", "USE WHAT YOU BUILD."], ["TAKE YOUR WORK SERIOUSLY, YOURSELF LESS SO.", "SERIOUS CODE. HUMBLE ENGINEER."], ["NEVER ADVERTISE ANYTHING YOU WOULDN'T WANT YOUR KID TO BUY.", "BUILD TOOLS YOU'D TRUST YOURSELF."], ["THERE'S POETRY IN EVERYTHING, FIND IT.", "FIND ELEGANCE IN THE MATH."], ["Dress better than your competition.", "Document better than you think you need to."], ["INTERESTING PEOPLE ARE INTERESTED.", "INTERESTED PEOPLE STAY INTERESTING."], ["KILL THEM WITH SWEETNESS", "THE CURIOSITY"], ["Kill them with sweetness.", "How efficient and helpful technological solutions can be."], ["In 678 AD, a Saracen Fleet comprised of over 100 warships set sail for the storied walls of Constantinople. ", "It started with a single question in a first-year dorm: how efficient and helpful technological solutions can be? "], ["Upon their arrival, they are greeted by a dozen or so pitiful looking watercrafts which make up the far inferior Byzantine Navy. Licking their chops, the Saracens move like an enormous octopus to encapsulate the Byzantines.", "That curiosity led to interactive web interfaces, responsive layouts, modular React components, and modern frontend architectures."], ["By the time the Saracen fleet sees the sun catch the thin bronze tubes jutting out from the prows of the Byzatine vessels, it’s too late. Thousands of gallons of molten fire spring atop the unsuspecting Saracen Fleet, engulfing their ships and the surrounding sea in a fiery hellscape.", "Today I channel it into building production-grade software, contributing to open source, and shipping reliable code. "], ["It’s no ordinary fire but a wet fire that spreads along the surface of the ocean like the plague and adheres to flesh and wood like glue. As the entire Saracen Navy is leveled, history receives its very first glimpse of a Byzantine secret weapon that would become the bane of their enemies existence: Greek Fire.", "The frontier is LLMs, security, and systems that scale — and I'm building toward it one commit at a time."], ["Throughout the Byzantine’s long reign, they share the recipe for Greek Fire with no one. It’s kept under such close lock and key that it’s eventually lost to the jaws of history. Over the centuries there has been countless debate about the ingredients used to make Greek Fire.", "Outside of code: exploring new systems, developer tooling, and open-source contributions, and collaborations with anyone curious enough to ask hard questions."], ["Historians and anthropologists are in agreement of a few ingredients: sulfer, quicklime, petroleum and…", "Stack: TypeScript, Python, Node.js, React, PostgreSQL, Docker, Git, and…"], ["FAQ", "CONTACT"], ["You’ve got questions.", "Let's connect."], ["We’ve got answers.", "I'm listening."], ["How much we talking?", "What do you work on?"], ["Price can vary between the cost of a trip to Tahiti and a Rolls Royce Ghost depending entirely on the scope.", "Full-stack development, distributed backend systems, APIs, and open-source software engineering."], ["When do I pay?", "Where are you based?"], ["You pay your tab in three installments: Day One, Day Thirty and Day Sixty. We do great work and we expect to be paid accordingly and on time.", "Open to software engineering roles, remote opportunities, and collaborative builds."], ["Do you do one off projects?", "Open to collaborate?"], ["If they make us weak in the knees.", "Always — especially on AI, security, or systems work."], ["Why wouldn’t this be a fit?", "Best way to reach you?"], ["We don’t work well with enterprises with no backbones or anyone looking for A5 Wagyu for the price of a Baconator.", "Connect directly via GitHub @Adityaa-100x — always open to interesting problems, collaborations, and engineering roles."], ["WHERE DO I SIGN?", "SEND A MESSAGE"], ["Rather than locking you into an iron-clad year-long contract", "Designed a secure authentication framework from scratch"], ["As the ink on the contract dries", "Hands-on exploration of building a Large Language Model from the ground up"], ["Ogilvy said it best:", "Systems stack:"], ["Kill them with sweetness.", "How efficient and helpful technological solutions can be."], ["It’s no ordinary fire but a wet fire", "The frontier is LLMs, security, and systems that scale"], ["Throughout the Byzantine’s long reign", "Outside of code: exploring new systems, developer tooling, and open-source contributions"]], l = [["ArtDirection", "Tailwind CSS"], ["WebDesign", "Nginx & Architecture"], ["It’s not a deal with the devil", "Driven by curiosity, powered by code."], ["the devil.", "powered by code."], ["Aditya is a propulsion agency inside the planet’s biggest and most notorious enterprises", "More experiments in AI, data science, and systems programming ship regularly. Open to collaborate on research and interesting builds."], ["Rather than locking you into an iron-clad year-long contract", "ELECTED PRESIDENT OF A DEVELOPER COMMUNITY BACKED BY GOOGLE — LEADING HUNDREDS OF BUILDERS, HOSTING FLAGSHIP TECH WORKSHOPS, AND SCALING COLLABORATIVE CULTURE. FROM ARCHITECTING FULL-STACK & APPLIED AI TO MASTERING NEW FRONTIERS: THE BUILD NEVER STOPS, STILL LEARNING EVERY COMMIT."], ["As the ink on the contract dries", "Hands-on exploration of building a Large Language Model from the ground up — understanding transformers by writing every layer from scratch."], ["Ogilvy said it best:", "Docker, AWS, Nginx, OpenAPI Spec, Load Balancers — robust production infrastructure, testing, and automated deployment pipelines."], ["In 678 AD, a Saracen Fleet", "My journey started with curiosity about how large-scale software systems operate under heavy load."], ["Upon their arrival, they are greeted", "That curiosity led to interactive web interfaces, responsive layouts, modular React components, and modern frontend architectures."], ["By the time the Saracen fleet", "Today I channel it into building production-grade software, contributing to open source, and shipping reliable code."], ["It’s no ordinary fire but a wet fire", "The frontier is LLMs, security, and systems that scale — and I’m building toward it one commit at a time."], ["Throughout the Byzantine’s long reign", "Outside of commits and servers: exploring LLM internals, digging into Linux tooling, shipping fast side projects, and collaborating with people curious enough to ask hard questions."]]; function o() { document.querySelectorAll("a, p, span").forEach(e => { /NEWSLETTER/i.test(e.textContent) && /ACCESS/i.test(e.textContent) && (e.textContent = e.textContent.replace(/NEWSLETTER\s*ACCESS/gi, "GITHUB")) }) } function n(e) { if (e.nodeType === Node.TEXT_NODE) { let t = e.textContent; for (const [r, p] of d) t.includes(r) && (t = t.split(r).join(p)); t !== e.textContent && (e.textContent = t); return } if (e.nodeType === Node.ELEMENT_NODE && !(e.tagName === "SCRIPT" || e.tagName === "STYLE" || e.id === "projects-spiral-root" || e.id === "github-showcase-modal" || (e.classList && (e.classList.contains("framer-1okjc1c") || e.classList.contains("framer-1oj31h7") || e.classList.contains("framer-1or3wah"))))) for (const t of [...e.childNodes]) n(t) } function u() { const e = [...document.querySelectorAll("h1")]; for (let idx = 0; idx + 1 < e.length; idx += 2) { h(e[idx], "Build at the frontier "), h(e[idx + 1], "shipping things that matter.") } } function f() { const e = r => r.toLowerCase().replace(/[^a-z0-9]+/g, ""), t = [...document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, div, span")].filter(el => !el.closest("#projects-spiral-root, #github-showcase-modal, .framer-1okjc1c, .framer-1oj31h7, .framer-1or3wah")); for (const [r, p] of l) { const I = e(r), m = t.find(T => e(T.innerText || "").startsWith(I)); m && h(m, p) } } function h(e, t) { e && e.textContent !== t && (e.textContent = t) } function i(e, t, r) { e.getAttribute(t) !== r && e.setAttribute(t, r) } function g() { document.querySelectorAll('a[href*="withhoney"], a[href*="linkedin.com/company/honey"]').forEach(e => { i(e, "href", c), i(e, "target", "_blank"), i(e, "rel", "noopener") }), document.querySelectorAll("a").forEach(e => { if (e.closest("#projects-spiral-root, #github-showcase-modal, #contact-page-overlay")) return; const t = (e.textContent || "").trim().toUpperCase(); t === "HONEY" && (h(e, "aditya"), i(e, "href", c)), t.includes("GITHUB") || t.includes("VIEW WORK") || t.includes("VIEW GITHUB") ? (i(e, "href", c), i(e, "target", "_blank"), i(e, "rel", "noopener")) : (t === "HERE" || t === "CONTACT" || e.getAttribute("href") === "./contact" || e.getAttribute("href") === "/contact") && (i(e, "href", "#contact"), e.removeAttribute("target"), e.removeAttribute("rel")), (e.href.includes("withhoney") || e.getAttribute("href") === "mailto:github.com/Adityaa-100x") && i(e, "href", c) }), document.querySelectorAll('a[href^="mailto:"]').forEach(e => { (e.href.includes("withhoney") || e.href.includes("github.com")) && (i(e, "href", c), i(e, "target", "_blank"), i(e, "rel", "noopener")) }) }
  const TECH_TICKER_DATA = [
    ['React.js', '<svg viewBox="-11.5 -10.23174 23 20.46348" width="20" height="20" fill="currentColor"><circle cx="0" cy="0" r="2.05" fill="currentColor"/><g stroke="currentColor" stroke-width="1" fill="none"><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></g></svg>'],
    ['Tailwind CSS', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>'],
    ['JavaScript', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect width="24" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 15.5c0 2.2-1.3 3.5-3.3 3.5-1.9 0-3.1-1.1-3.6-2.2l1.7-1c.3.6.8 1.2 1.7 1.2.9 0 1.5-.4 1.5-1.4V9h2v6.5zm8.5-.2c-.4 1.8-1.9 2.7-3.8 2.7-2.3 0-3.9-1.5-3.9-3.9 0-2.5 1.6-4.1 4-4.1 2 0 3.4 1.2 3.8 2.5l-1.8.9c-.3-.7-.9-1.3-1.9-1.3-1.2 0-2 .8-2 2s.8 2 2 2c.8 0 1.4-.4 1.8-1.1l1.8.3z" fill="currentColor"/></svg>'],
    ['Node.js', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.2l9.5 5.5v11L12 24.2 2.5 18.7v-11L12 2.2zm0 2.3L4.5 9v8.5L12 22l7.5-4.5V9L12 4.5z"/></svg>'],
    ['Python', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11.9 1.1c-4.1 0-3.8 1.8-3.8 1.8l.01 1.9h3.9v.6H4.6S1.8 5 1.8 9.3c0 4.2 2.5 4.1 2.5 4.1h1.5v-2.1s-.08-2.5 2.5-2.5h4.2s2.4-.04 2.4-2.4V3.9s.3-2.8-3-2.8zm-2.2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm2.4 20.4c4.1 0 3.8-1.8 3.8-1.8l-.01-1.9H12v-.6h7.4s2.8.4 2.8-3.9c0-4.2-2.5-4.1-2.5-4.1h-1.5v2.1s.08 2.5-2.5 2.5h-4.2s-2.4.04-2.4 2.4v2.5s-.3 2.8 3 2.8zm2.2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/></svg>'],
    ['Docker', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 3h2v2h-2zm-3 0h2v2h-2zm-3 3h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm3 0h2v2h-2zm-9 3h2v2H4zm3 0h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2zm3 0h2v2h-2zm-12 3h19.5c.3 1.2.2 2.5-.3 3.6-1 2.3-3.2 3.8-5.7 3.8-3.7 0-6.8-2.6-7.5-6.1H2v-1.3zm19.6-1.3c.7-.6 1.7-.8 2.4-.5-.2.9-.8 1.6-1.5 1.9-.3-.5-.6-1-.9-1.4z"/></svg>'],
    ['PostgreSQL', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 3.6 1.9 6.8 4.8 8.5-.1-.7-.2-1.7-.2-2.3 0-2.3 1.2-4.1 3-5.2-.2-.5-.3-1.1-.3-1.7 0-2.1 1.6-3.8 3.7-3.8 1.4 0 2.6.7 3.2 1.8.8-.3 1.7-.5 2.6-.5 1.1 0 2.1.3 3 .8C21.3 7.8 17.1 2 12 2zm3.3 9.5c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3z"/></svg>'],
    ['MongoDB', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 1.5s-6 5.5-6 11.5c0 5 4.5 9.5 6 9.5s6-4.5 6-9.5c0-6-6-11.5-6-11.5zm.5 17.5v-7c0-.3-.2-.5-.5-.5s-.5.2-.5.5v7c-2-1-3.5-3.5-3.5-6 0-3.5 3-7 4-8.5 1 1.5 4 5 4 8.5 0 2.5-1.5 5-3.5 6z"/></svg>'],
    ['AWS', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7.4 11.2c0 .7.1 1.4.3 2 .2.5.5 1 .9 1.4.4.3.9.6 1.4.7.6.2 1.2.2 1.8.2 1 0 1.9-.3 2.6-.8.8-.6 1.3-1.3 1.5-2.2-.5-.2-1-.4-1.6-.5-.3.6-.7 1-1.1 1.3-.5.3-1 .4-1.6.4-.8 0-1.4-.2-1.8-.7-.4-.5-.6-1.1-.6-1.8h7.2c0-.5 0-1-.1-1.5-.1-.7-.3-1.3-.6-1.9-.3-.6-.8-1-1.4-1.4-.6-.4-1.4-.6-2.4-.6-1 0-1.9.2-2.6.7-.7.5-1.3 1.1-1.7 1.8-.4.8-.7 1.7-.7 2.7zm2.2-1.2c.1-.6.3-1 .7-1.4.4-.4.9-.5 1.5-.5.6 0 1.1.2 1.5.5.4.4.6.8.6 1.4H9.6zm10.7 7.6c-4.8 2.6-10.7 2.6-15.5 0-.4-.2-.8.2-.5.6 4.6 3.1 11.4 3.1 16.5 0 .5-.3.1-.8-.5-.6z"/></svg>'],
    ['Redis', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 8.5L4.5 7 12 3.3 19.5 7 12 10.5zM2 12l10 5 10-5-2-1-8 4-8-4-2 1zm0 5l10 5 10-5-2-1-8 4-8-4-2 1z"/></svg>'],
    ['Git', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M21.7 10.8l-8.5-8.5c-.8-.8-2.2-.8-3 0L8.1 4.4l3.1 3.1c.8-.3 1.8-.1 2.3.5.6.6.7 1.5.5 2.3l3 3c.8-.2 1.7 0 2.3.5.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.6-.6-.8-1.5-.5-2.3l-2.9-2.9v5.2c.2.2.4.4.5.6.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.8-.8-.8-2.2 0-3 .3-.3.6-.5 1-.6V9.8c-.4-.1-.7-.3-1-.6-.6-.6-.8-1.5-.5-2.3L7 3.8 2.3 8.5c-.8.8-.8 2.2 0 3l8.5 8.5c.8.8 2.2.8 3 0l7.9-7.9c.8-.8.8-2.3 0-3.3z"/></svg>'],
    ['Nginx', '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 1.5L2 6.8v10.4l10 5.3 10-5.3V6.8L12 1.5zm6.5 13.9c0 .4-.3.8-.8.8-.2 0-.4-.1-.5-.2L9.5 8.5v6.9c0 .5-.4.8-.8.8s-.8-.4-.8-.8V8.6c0-.4.3-.8.8-.8.2 0 .4.1.5.2l7.7 7.5V8.6c0-.5.4-.8.8-.8s.8.4.8.8v6.8z"/></svg>']
  ];

  function updateTechTicker() {
    const containers = document.querySelectorAll('.framer-1478zmn-container, .framer-17w3s8l-container, [data-framer-name="Logos"]');
    containers.forEach(container => {
      const lis = container.querySelectorAll('li');
      lis.forEach((li, idx) => {
        const item = TECH_TICKER_DATA[idx % TECH_TICKER_DATA.length];
        const existing = li.querySelector('.tech-ticker-item');
        if (!existing || existing.querySelector('.tech-ticker-name')?.textContent !== item[0]) {
          li.innerHTML = '<div class="tech-ticker-item">' + item[1] + '<span class="tech-ticker-name">' + item[0] + '</span></div>';
        }
      });
      const ul = container.querySelector('ul');
      if (ul && !ul.dataset.marqueeCloned) {
        const origLis = [...ul.children];
        if (origLis.length > 0) {
          ul.dataset.marqueeCloned = '1';
          origLis.forEach(li => ul.appendChild(li.cloneNode(true)));
        }
      }
    });
    document.querySelectorAll('.framer-18bxxh2-container ul, .framer-17q1ibk-container ul').forEach(ul => {
      if (!ul.dataset.marqueeCloned) {
        const origLis = [...ul.children];
        if (origLis.length > 0) {
          ul.dataset.marqueeCloned = '1';
          origLis.forEach(li => ul.appendChild(li.cloneNode(true)));
        }
      }
    });
  }

  function s() { ensureRevealWords(), updateTechTicker(), f(), n(document.body), u(), o(), g(), document.title !== "Aditya Sharma | Software & AI Systems" && (document.title = "Aditya Sharma | Software & AI Systems") } let y = !1; function E() { y || (y = !0, requestAnimationFrame(() => { y = !1, s() })) } s(), window.addEventListener("load", () => { s(), setTimeout(s, 800), setTimeout(s, 2e3), setTimeout(s, 4e3) }), new MutationObserver(E).observe(document.body, { childList: !0, subtree: !0, characterData: !0 })
})();


; (function initSkillScrollSpy() {
  // Handled by #skills-animation-script vertical scroll-up marquee
})();

function ensureRevealWords() {
  const container = document.querySelector('.framer-21eoyi-container');
  if (!container) return;
  const existingWords = container.querySelectorAll('.reveal-word');
  if (existingWords.length >= 20) return;

  const fullText = "Second-year student at PSIT Kanpur, specialising in Computer Science. My journey started with one question: how efficient and helpful technological solutions can be?";
  const words = fullText.split(' ');
  const spanned = words.map((w, i) => '<span class="reveal-word" data-idx="' + i + '">' + w + '</span>').join(' ');

  const targetP = container.querySelector('p.framer-text') || container.querySelector('p');
  if (targetP) {
    targetP.innerHTML = spanned;
  } else {
    container.innerHTML = '<div class="ssr-variant"><div style="position:sticky;top:0;color:rgb(255,255,255);font-family:&quot;Suisse Int\'l Regular&quot;,sans-serif;font-weight:400;text-align:left;"><p class="framer-text" style="font-family:&quot;Suisse Int\'l&quot;,sans-serif;--framer-text-color:rgb(255,255,255)">' + spanned + '</p></div></div>';
  }
}

; (function initBioTextReveal() {
  function ensureSpans() {
    var container = document.querySelector('.framer-21eoyi-container');
    if (!container) return null;
    var words = container.querySelectorAll('.reveal-word');
    if (words.length >= 20) return words;

    var text = "Second-year student at PSIT Kanpur, specialising in Computer Science. My journey started with one question: how efficient and helpful technological solutions can be?";
    var wordList = text.split(' ');
    var html = wordList.map(function (w, i) {
      return '<span class="reveal-word" data-idx="' + i + '">' + w + '</span>';
    }).join(' ');

    var p = container.querySelector('p.framer-text') || container.querySelector('p');
    if (p) {
      p.innerHTML = html;
    } else {
      container.innerHTML = '<div class="ssr-variant"><div style="position:sticky;top:0;color:rgb(255, 255, 255);font-family:&quot;Suisse Int\'l Regular&quot;, sans-serif;font-weight:400;font-size:clamp(2.2rem, 4vw, 3.2rem);line-height:1.14;text-align:left;"><p class="framer-text" style="font-family:&quot;Suisse Int\'l&quot;, sans-serif;--framer-text-color:rgb(255, 255, 255)">' + html + '</p></div></div>';
    }
    return container.querySelectorAll('.reveal-word');
  }

  function updateReveal() {
    var container = document.querySelector('.framer-21eoyi-container');
    if (!container) return;
    var words = container.querySelectorAll('.reveal-word');
    if (words.length < 20) {
      words = ensureSpans();
    }
    if (!words || !words.length) return;

    var track = document.querySelector('.framer-1j22o30') || document.querySelector('.framer-pb9gqt');
    var windowH = window.innerHeight || document.documentElement.clientHeight || 800;
    var progress = 0;

    if (track) {
      var rect = track.getBoundingClientRect();
      var travel = rect.height - windowH;
      if (travel > 100) {
        var start = windowH * 0.25;
        var end = -travel * 0.75;
        progress = (start - rect.top) / (start - end);
      } else {
        var cRect = container.getBoundingClientRect();
        progress = (windowH * 0.8 - cRect.top) / (windowH * 0.55);
      }
    } else {
      var cRect2 = container.getBoundingClientRect();
      progress = (windowH * 0.8 - cRect2.top) / (windowH * 0.55);
    }

    progress = Math.max(0, Math.min(1, progress));
    var count = words.length;

    for (var i = 0; i < count; i++) {
      var threshold = (i + 1) / (count + 1);
      if (progress > 0 && progress >= threshold) {
        words[i].classList.add('is-revealed');
      } else {
        words[i].classList.remove('is-revealed');
      }
    }
  }

  function init() {
    ensureSpans();
    updateReveal();

    var ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateReveal();
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateReveal, { passive: true });

    var container = document.querySelector('.framer-21eoyi-container');
    if (container && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        if (container.querySelectorAll('.reveal-word').length < 20) {
          ensureSpans();
          updateReveal();
        }
      });
      obs.observe(container, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () {
    setTimeout(init, 300);
    setTimeout(updateReveal, 600);
  });
})();

; (function initNativeScrollReveals() {
  function setup() {
    const targets = document.querySelectorAll('.framer-129ec0v, .framer-1og2n2f, .framer-1t9zno0, .framer-hs3buf, .framer-11xj3ni, .framer-1obz3qg, .framer-1hzs0ml');
    if (!targets.length) return;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('framer-reveal-ready');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      targets.forEach(el => io.observe(el));
    } else {
      targets.forEach(el => el.classList.add('framer-reveal-ready'));
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();

; (function initBeforeAfterHyperspace() {
  var initialized = false;

  function boot() {
    if (initialized) return;
    var section = document.querySelector('.framer-1okjc1c');
    var trigger = document.getElementById('after-honey') || document.querySelector('.framer-h1clxc');
    if (!section || !trigger) return;
    initialized = true;

    var stages = section.querySelectorAll('.framer-ic7JG');
    var labels = section.querySelectorAll('.framer-xogeji p');
    var scrollCards = section.querySelectorAll('.framer-129ec0v, .framer-1og2n2f, .framer-1t9zno0, .framer-hs3buf, .framer-11xj3ni, .framer-1obz3qg');
    var targetWarp = 0;
    var warpMix = 0;
    var inView = true;
    var rafId = null;

    var canvases = [];
    section.querySelectorAll('.framer-11gq0u5-container').forEach(function(container) {
      if (container.querySelector('.before-after-starfield')) return;
      var canvas = document.createElement('canvas');
      canvas.className = 'before-after-starfield';
      canvas.setAttribute('aria-hidden', 'true');
      container.appendChild(canvas);
      canvases.push(createStarfieldState(canvas));
    });

    function createStarfieldState(canvas) {
      var stars = [];
      var STAR_COUNT = 760;

      function seedStar(s, initial, idx) {
        var aspect = (canvas.width && canvas.height) ? (canvas.width / canvas.height) : 1.77;
        // Sample evenly in normalized frustum space matching crisp calm star spacing
        var z = initial ? (0.14 + Math.random() * 0.86) : (0.86 + Math.random() * 0.14);
        var sx = (Math.random() - 0.5) * 2.1 * aspect;
        var sy = (Math.random() - 0.5) * 2.1;
        s.x = sx * (initial ? z : 1);
        s.y = sy * (initial ? z : 1);
        s.z = z;
        s.pz = z;

        var roll = Math.random();
        if (roll < 0.085) {
          // Tier 1: large prominent foreground orbs (subtle grey to bright white)
          s.tier = 2;
          s.bright = true;
          s.size = 2.4 + Math.random() * 1.45;
          s.alpha = 0.58 + Math.random() * 0.42;
          s.speed = 0.75 + Math.random() * 0.65;
        } else if (roll < 0.34) {
          // Tier 2: medium soft depth stars
          s.tier = 1;
          s.bright = false;
          s.size = 1.35 + Math.random() * 0.85;
          s.alpha = 0.4 + Math.random() * 0.48;
          s.speed = 0.65 + Math.random() * 0.85;
        } else {
          // Tier 3: crisp background pinpoints
          s.tier = 0;
          s.bright = false;
          s.size = 0.6 + Math.random() * 0.65;
          s.alpha = 0.35 + Math.random() * 0.55;
          s.speed = 0.5 + Math.random() * 0.9;
        }
        s.dotted = Math.random() < 0.3;
        if (typeof idx === 'number') {
          s.beforeDense = idx >= 280 && idx < 480;
          s.afterOnly = idx >= 480;
        }
        return s;
      }

      for (var i = 0; i < STAR_COUNT; i++) {
        stars.push(seedStar({}, true, i));
      }

      return {
        canvas: canvas,
        ctx: canvas.getContext('2d'),
        stars: stars,
        seedStar: seedStar,
        w: 0,
        h: 0,
        dpr: 1
      };
    }

    function resizeCanvases() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvases.forEach(function(state) {
        var rect = state.canvas.parentElement ? state.canvas.parentElement.getBoundingClientRect() : null;
        var w = (rect && rect.width > 40) ? rect.width : window.innerWidth;
        var h = (rect && rect.height > 40) ? rect.height : window.innerHeight;
        state.w = w;
        state.h = h;
        state.dpr = dpr;
        state.canvas.width = Math.round(w * dpr);
        state.canvas.height = Math.round(h * dpr);
      });
    }

    function drawFrame() {
      rafId = null;
      if (!inView) return;

      warpMix += (targetWarp - warpMix) * 0.11;
      if (Math.abs(targetWarp - warpMix) < 0.002) warpMix = targetWarp;

      canvases.forEach(function(state) {
        var ctx = state.ctx;
        if (!ctx || !state.w || !state.h) return;
        var parentVisible = state.canvas.offsetParent !== null;
        if (!parentVisible) return;

        var w = state.w;
        var h = state.h;
        var cx = w * 0.5;
        var cy = h * 0.5;
        var spread = h * 0.52;

        ctx.save();
        ctx.scale(state.dpr, state.dpr);
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);

        var dzBase = 0.000045 + warpMix * 0.0264;
        var stars = state.stars;

        for (var i = 0; i < stars.length; i++) {
          var s = stars[i];
          var trailSteps = 1 + warpMix * 5.2;
          s.pz = s.z + dzBase * s.speed * trailSteps;
          s.z -= dzBase * s.speed;

          var px = cx + (s.x / s.z) * spread;
          var py = cy + (s.y / s.z) * spread;

          if (s.z <= 0.02 || px < -60 || px > w + 60 || py < -60 || py > h + 60) {
            state.seedStar(s, warpMix < 0.06);
            continue;
          }

          var distFromCenter = Math.hypot(px - cx, py - cy);
          var warpCenterClear = Math.min(1, Math.max(0, (distFromCenter - 26) / 110));
          var centerFade = (1 - warpMix) * 1 + warpMix * warpCenterClear;
          var denseFade = s.beforeDense ? Math.max(0.45, 1 - warpMix * 0.55) : 1;
          var afterFade = s.afterOnly ? warpMix : 1;
          var depthAlpha = Math.min(1, (1.08 - s.z) * 1.25);
          var alpha = s.alpha * centerFade * denseFade * afterFade * (0.55 + 0.45 * depthAlpha);
          if (alpha <= 0.03) continue;

          if (warpMix > 0.06) {
            var ox = cx + (s.x / s.pz) * spread;
            var oy = cy + (s.y / s.pz) * spread;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = s.bright ? (1.45 + warpMix * 1.1) : (s.size * (0.85 + warpMix * 0.8));
            ctx.lineCap = 'round';
            if (s.dotted) {
              ctx.setLineDash([2.2, 2.8]);
            } else {
              ctx.setLineDash([]);
            }
            ctx.moveTo(ox, oy);
            ctx.lineTo(px, py);
            ctx.stroke();
          } else {
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            var r = s.bright ? s.size : (s.size * (0.75 + (1 - s.z) * 0.45));
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.setLineDash([]);
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function ensureLoop() {
      if (inView && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function updatePhase() {
      var rect = trigger.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var isAfter = rect.top <= vh * 0.18;
      targetWarp = isAfter ? 1 : 0;

      stages.forEach(function(stageEl) {
        stageEl.classList.toggle('is-after-phase', isAfter);
      });

      labels.forEach(function(pEl) {
        if (pEl.textContent !== 'AFTER CODE') pEl.textContent = 'AFTER CODE';
      });

      var isDesktop = window.innerWidth > 960;
      scrollCards.forEach(function(card) {
        if (!isDesktop) {
          card.style.removeProperty('--card-edge-opacity');
          return;
        }
        var cRect = card.getBoundingClientRect();
        var fade = cRect.top >= 156 ? 1 : Math.max(0, Math.min(1, (cRect.top - 96) / 60));
        card.style.setProperty('--card-edge-opacity', fade.toFixed(3));
      });
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(entries) {
        inView = entries[0].isIntersecting;
        if (inView) {
          resizeCanvases();
          ensureLoop();
        }
      }, { rootMargin: '250px 0px 250px 0px' });
      io.observe(section);
    }

    var scrollTick = false;
    window.addEventListener('scroll', function() {
      if (!scrollTick) {
        window.requestAnimationFrame(function() {
          updatePhase();
          scrollTick = false;
        });
        scrollTick = true;
      }
    }, { passive: true });

    window.addEventListener('resize', function() {
      resizeCanvases();
      updatePhase();
    }, { passive: true });

    resizeCanvases();
    updatePhase();
    ensureLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  window.addEventListener('load', boot);
})();

(function () {
  var PRINCIPLES_DATA = {
    '001': { person: 'Pablo Picasso', years: '1881–1973', wiki: 'Pablo_Picasso', hoverTitle: 'BE PROLIFIC.' },
    '002': { person: 'Richard Feynman', years: '1918–1988', wiki: 'Richard_Feynman', hoverTitle: 'UNDERSTAND FROM FIRST PRINCIPLES.' },
    '003': { person: 'Linus Torvalds', years: '1969–Present', wiki: 'Linus_Torvalds', hoverTitle: 'TALK IS CHEAP.' },
    '004': { person: 'Albert Einstein', years: '1879–1955', wiki: 'Albert_Einstein', hoverTitle: 'QUESTION EVERYTHING.' },
    '005': { person: 'Leonardo da Vinci', years: '1452–1519', wiki: 'Leonardo_da_Vinci', hoverTitle: 'DETAILS MAKE PERFECTION.' },
    '006': { person: 'Grace Hopper', years: '1906–1992', wiki: 'Grace_Hopper', hoverTitle: 'NEVER FEAR FAILURE.' },
    '007': { person: 'John Carmack', years: '1970–Present', wiki: 'John_Carmack', hoverTitle: 'DO THE HARD WORK.' },
    '008': { person: 'Steve Jobs', years: '1955–2011', wiki: 'Steve_Jobs', hoverTitle: 'INSANELY GREAT.' },
    '009': { person: 'Alan Turing', years: '1912–1954', wiki: 'Alan_Turing', hoverTitle: 'THINK DIFFERENTLY.' },
    '010': { person: 'Ada Lovelace', years: '1815–1852', wiki: 'Ada_Lovelace', hoverTitle: 'IMAGINE BEYOND LIMITS.' },
    '011': { person: 'Marcus Aurelius', years: '121–180 AD', wiki: 'Marcus_Aurelius', hoverTitle: 'BE THE STANDARD.' },
    '012': { person: 'Alan Kay', years: '1940–Present', wiki: 'Alan_Kay', hoverTitle: 'INVENT THE FUTURE.' },
    '013': { person: 'Edsger Dijkstra', years: '1930–2002', wiki: 'Edsger_W._Dijkstra', hoverTitle: 'SIMPLICITY IS RELIABILITY.' },
    '014': { person: 'Ken Thompson', years: '1943–Present', wiki: 'Ken_Thompson', hoverTitle: 'KEEP IT SIMPLE.' },
    '015': { person: 'Srinivasa Ramanujan', years: '1887–1920', wiki: 'Srinivasa_Ramanujan', hoverTitle: 'SEE BEAUTY IN PATTERNS.' },
    '016': { person: 'Donald Knuth', years: '1938–Present', wiki: 'Donald_Knuth', hoverTitle: 'WRITE FOR HUMANS.' },
    '017': { person: 'Carl Sagan', years: '1934–1996', wiki: 'Carl_Sagan', hoverTitle: 'NEVER STOP EXPLORING.' }
  };

  var portraitCache = {};

  function makeFallbackPortrait(name) {
    var initials = name.split(' ').map(function (w) { return w[0] || ''; }).slice(0, 2).join('').toUpperCase();
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="224" viewBox="0 0 192 224">' +
      '<rect width="192" height="224" fill="#18181b"/>' +
      '<circle cx="96" cy="82" r="34" fill="#2b2b30"/>' +
      '<path d="M36 206c6-38 28-58 60-58s54 20 60 58" fill="#2b2b30"/>' +
      '<text x="96" y="198" text-anchor="middle" fill="#a1a1aa" font-family="monospace" font-size="18" letter-spacing="2">' + initials + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function fetchPortrait(id, imgEl) {
    var entry = PRINCIPLES_DATA[id];
    if (!entry) return;
    if (portraitCache[id]) {
      imgEl.src = portraitCache[id];
      return;
    }
    portraitCache[id] = makeFallbackPortrait(entry.person);
    imgEl.src = portraitCache[id];
    if (typeof fetch !== 'function') return;
    fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(entry.wiki))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.thumbnail && data.thumbnail.source) {
          portraitCache[id] = data.thumbnail.source;
          var preload = new Image();
          preload.src = data.thumbnail.source;
          if (imgEl.dataset.activeId === id) {
            imgEl.src = data.thumbnail.source;
          }
        }
      })
      .catch(function () {});
  }

  function initPrinciplesHover() {
    var list = document.querySelector('.framer-8fj3A .framer-79selz');
    if (!list || list.dataset.principlesBound === '1') return;
    list.dataset.principlesBound = '1';

    var card = document.createElement('div');
    card.className = 'principle-hover-card';
    card.setAttribute('aria-hidden', 'true');
    card.innerHTML =
      '<div class="principle-hover-portrait-wrap">' +
        '<img class="principle-hover-portrait" alt="" />' +
      '</div>' +
      '<div class="principle-hover-meta">' +
        '<div class="principle-hover-name"></div>' +
        '<div class="principle-hover-years"></div>' +
      '</div>';
    document.body.appendChild(card);

    var imgEl = card.querySelector('.principle-hover-portrait');
    var nameEl = card.querySelector('.principle-hover-name');
    var yearsEl = card.querySelector('.principle-hover-years');

    function positionCard(clientX, clientY) {
      var x = Math.min(Math.max(120, clientX), window.innerWidth - 120);
      var y = Math.max(145, clientY - 12);
      card.style.transform = 'translate(-50%, -100%) translate3d(' + x + 'px, ' + y + 'px, 0) scale(1)';
    }

    var rows = list.querySelectorAll('[data-framer-name^="0"]');
    rows.forEach(function (row) {
      var id = row.getAttribute('data-framer-name');
      var entry = PRINCIPLES_DATA[id];
      if (!entry) return;

      row.querySelectorAll('[data-framer-component-type="RichTextContainer"] h5').forEach(function (h5) {
        var txt = h5.textContent.trim();
        if (/^\d{3}\.?$/.test(txt)) {
          if (!h5.querySelector('.principle-dot')) {
            h5.innerHTML = txt.replace(/\.$/, '') + '<span class="principle-dot">.</span>';
          }
        } else if (!h5.querySelector('.principle-text-hover')) {
          var hoverCore = entry.hoverTitle.replace(/\.$/, '');
          h5.innerHTML = '';
          var defSpan = document.createElement('span');
          defSpan.className = 'principle-text-default';
          defSpan.textContent = txt;
          var hovSpan = document.createElement('span');
          hovSpan.className = 'principle-text-hover';
          hovSpan.textContent = hoverCore;
          var dotSpan = document.createElement('span');
          dotSpan.className = 'principle-dot';
          dotSpan.textContent = '.';
          hovSpan.appendChild(dotSpan);
          h5.appendChild(defSpan);
          h5.appendChild(hovSpan);
        }
      });

      row.addEventListener('mouseenter', function (e) {
        row.classList.add('is-hovered');
        imgEl.dataset.activeId = id;
        nameEl.textContent = entry.person;
        yearsEl.textContent = '// (' + entry.years + ')';
        fetchPortrait(id, imgEl);
        positionCard(e.clientX, e.clientY);
        card.classList.add('is-visible');
      });

      row.addEventListener('mousemove', function (e) {
        positionCard(e.clientX, e.clientY);
      });

      row.addEventListener('mouseleave', function () {
        row.classList.remove('is-hovered');
        card.classList.remove('is-visible');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrinciplesHover);
  } else {
    initPrinciplesHover();
  }
  window.addEventListener('load', initPrinciplesHover);
})();

; (function initHowIWorkTabs() {
  var FALLBACK_IMG = 'https://framerusercontent.com/images/u7vQBJKJoCxpNVGjab1tQX5Xj4.jpg?width=1920&height=1813';
  var PHASES = [
    {
      title: '01. Explore',
      desc: 'Read docs and papers, map edge cases, and break real-world bottlenecks down into first principles before touching code.',
      dotGradient: 'linear-gradient(270deg, rgb(255, 162, 48) 0%, rgb(255, 87, 49) 100%)',
      dotGlow: '0 0 8px rgba(255, 87, 49, 0.65)',
      img: FALLBACK_IMG,
      alt: 'The Calling of Saint Matthew by Caravaggio'
    },
    {
      title: '02. Build',
      desc: 'Architect full-stack SaaS platforms, responsive React & Next.js UIs, typed Node.js/Python APIs, and applied AI workflows cleanly.',
      dotGradient: 'linear-gradient(270deg, rgb(255, 228, 53) 0%, rgb(255, 193, 49) 100%)',
      dotGlow: '0 0 8px rgba(255, 212, 51, 0.65)',
      img: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Caravaggio_-_Saint_Jerome_-_Galleria_Borghese.jpg',
      alt: 'Saint Jerome Writing by Caravaggio'
    },
    {
      title: '03. Ship',
      desc: 'Containerize with Docker, wire Nginx proxies and CI/CD pipelines, harden auth & security, and push production releases live.',
      dotGradient: 'linear-gradient(270deg, rgb(186, 255, 49) 0%, rgb(134, 239, 72) 100%)',
      dotGlow: '0 0 8px rgba(186, 255, 49, 0.65)',
      img: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Jean-Leon_Gerome_Pollice_Verso.jpg',
      alt: 'Pollice Verso by Jean-Leon Gerome'
    },
    {
      title: '04. Iterate',
      desc: 'Measure real latency and user feedback, sharpen DSA & systems performance, contribute PRs to open source, and refine every commit.',
      dotGradient: 'linear-gradient(270deg, rgb(67, 201, 255) 0%, rgb(56, 189, 248) 100%)',
      dotGlow: '0 0 8px rgba(67, 201, 255, 0.65)',
      img: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Caravaggio_-_The_Cardsharps_%281596-97%29_Kimbell_Art_Museum.jpg',
      alt: 'The Cardsharps by Caravaggio'
    }
  ];

  // Preload painting assets quietly so tab switching feels instantaneous
  PHASES.forEach(function (phase) {
    var preload = new Image();
    preload.src = phase.img;
  });

  function setupContainer(containerSelector, tabSelectors, cardTitleSelector, cardBodySelector, imgSelector) {
    var root = document.querySelector(containerSelector);
    if (!root || root.dataset.phasesBound === '1') return;
    var tabs = tabSelectors.map(function (sel) { return root.querySelector(sel); }).filter(Boolean);
    var titleEl = root.querySelector(cardTitleSelector);
    var bodyEl = root.querySelector(cardBodySelector);
    var stageImg = root.querySelector(imgSelector);
    if (!tabs.length || !titleEl || !bodyEl) return;
    root.dataset.phasesBound = '1';

    if (stageImg) {
      stageImg.addEventListener('error', function () {
        if (stageImg.src !== FALLBACK_IMG) {
          stageImg.removeAttribute('srcset');
          stageImg.src = FALLBACK_IMG;
        }
      });
    }

    function activate(idx) {
      var phase = PHASES[idx] || PHASES[0];
      titleEl.textContent = phase.title;
      bodyEl.textContent = phase.desc;

      if (stageImg && phase.img) {
        stageImg.removeAttribute('srcset');
        stageImg.src = phase.img;
        stageImg.alt = phase.alt || phase.title;
      }

      tabs.forEach(function (tab, i) {
        var active = i === idx;
        var p = PHASES[i] || PHASES[0];
        var card = tab.firstElementChild;
        var label = tab.querySelector('p.framer-text');
        var dot = card ? card.firstElementChild : null;
        tab.setAttribute('aria-pressed', active ? 'true' : 'false');
        tab.classList.toggle('is-phase-active', active);
        if (card) {
          card.style.backgroundColor = active ? 'rgb(31, 31, 31)' : 'rgb(20, 20, 20)';
          card.style.border = active ? '1px solid rgba(255, 255, 255, 0.16)' : '1px solid rgba(255, 255, 255, 0.06)';
        }
        if (label) {
          label.style.color = active ? 'rgb(244, 241, 238)' : 'rgb(112, 112, 112)';
        }
        if (dot) {
          dot.style.background = p.dotGradient;
          dot.style.opacity = active ? '1' : '0.4';
          dot.style.boxShadow = active ? p.dotGlow : 'none';
        }
      });
    }

    tabs.forEach(function (tab, idx) {
      tab.setAttribute('role', 'button');
      tab.setAttribute('tabindex', '0');
      tab.addEventListener('click', function () { activate(idx); });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(idx);
        }
      });
    });

    activate(0);
  }

  function boot() {
    setupContainer(
      '.framer-1pz761v-container',
      ['.framer-1l795tp-container', '.framer-151j4wm-container', '.framer-1wd3gzc-container', '.framer-11u2vd2-container'],
      '.framer-1uz2rqv h3',
      '.framer-sioxd7 p',
      '.framer-13bojq3 img'
    );
    setupContainer(
      '.framer-118bqeu-container',
      ['.framer-1dxv7dg-container', '.framer-yac9nt-container', '.framer-19sgnok-container', '.framer-jxdunt-container'],
      '.framer-uzv0qa h3',
      '.framer-g0ghyu p',
      '.framer-gl0jlj img'
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  window.addEventListener('load', boot);
})();

; (function initContactPage() {
  // Paste your Web3Forms key (from https://web3forms.com for adityaa100x@gmail.com) below:
  var WEB3FORMS_ACCESS_KEY = '23a9ca70-6712-4b7a-b214-3eecf5515c54';
  var overlayEl = null;
  var artUrl = null;
  var artPromise = null;

  function fetchDesperateManArt(imgEl) {
    if (artUrl) {
      imgEl.src = artUrl;
      return;
    }
    if (!artPromise && typeof fetch === 'function') {
      var tryTitle = function (title) {
        return fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + title)
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            return d && ((d.originalimage && d.originalimage.source) || (d.thumbnail && d.thumbnail.source)) || null;
          })
          .catch(function () { return null; });
      };
      artPromise = tryTitle('Le_D%C3%A9sesp%C3%A9r%C3%A9').then(function (url) {
        return url || tryTitle('The_Desperate_Man');
      });
    }
    if (artPromise) {
      artPromise.then(function (url) {
        if (url) {
          artUrl = url;
          imgEl.src = url;
          imgEl.classList.add('is-loaded');
        }
      });
    }
  }

  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    var el = document.createElement('div');
    el.id = 'contact-page-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Contact Form');
    el.innerHTML =
      '<header class="contact-top-nav">' +
        '<button type="button" class="contact-nav-brand" title="Back to portfolio">' +
          '<span>ADITYA—</span>' +
          '<span>©2026</span>' +
        '</button>' +
        '<a class="contact-nav-item contact-nav-email" href="mailto:adityaa100x@gmail.com">ADITYAA100X@GMAIL.COM</a>' +
        '<span class="contact-nav-pill">CONTACT</span>' +
      '</header>' +
      '<main class="contact-split-grid">' +
        '<section class="contact-form-panel">' +
          '<h2 class="contact-form-heading">Got a problem worth solving?</h2>' +
          '<form class="contact-form" novalidate>' +
            '<div class="contact-name-row">' +
              '<input class="contact-input" type="text" name="firstName" placeholder="FIRST NAME" autocomplete="given-name" required />' +
              '<input class="contact-input" type="text" name="lastName" placeholder="LAST NAME" autocomplete="family-name" />' +
            '</div>' +
            '<input class="contact-input" type="email" name="email" placeholder="WORK E-MAIL" autocomplete="email" required />' +
            '<textarea class="contact-input contact-textarea" name="message" placeholder="WHAT DO YOU NEED" rows="6" required></textarea>' +
            '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off" />' +
            '<div class="contact-submit-row">' +
              '<button type="submit" class="contact-submit-btn">' +
                '<span>SUBMIT</span>' +
                '<span class="contact-submit-arrow" aria-hidden="true">↗</span>' +
              '</button>' +
              '<span class="contact-form-status" aria-live="polite"></span>' +
            '</div>' +
          '</form>' +
        '</section>' +
        '<aside class="contact-art-panel">' +
          '<img class="contact-art-img" alt="Le Désespéré (The Desperate Man) by Gustave Courbet" />' +
        '</aside>' +
      '</main>';

    document.body.appendChild(el);
    overlayEl = el;

    var imgEl = el.querySelector('.contact-art-img');
    fetchDesperateManArt(imgEl);

    var closeHandler = function () {
      closeContactPage();
    };
    el.querySelector('.contact-nav-brand').addEventListener('click', closeHandler);

    var formEl = el.querySelector('.contact-form');
    var statusEl = el.querySelector('.contact-form-status');
    var submitBtn = el.querySelector('.contact-submit-btn');
    var submitLabel = submitBtn ? submitBtn.querySelector('span') : null;

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = (formEl.firstName.value || '').trim();
      var last = (formEl.lastName.value || '').trim();
      var email = (formEl.email.value || '').trim();
      var msg = (formEl.message.value || '').trim();

      if (!first || !email || !msg) {
        statusEl.textContent = 'PLEASE FILL FIRST NAME, E-MAIL & MESSAGE';
        statusEl.className = 'contact-form-status is-error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = 'PLEASE ENTER A VALID E-MAIL ADDRESS';
        statusEl.className = 'contact-form-status is-error';
        return;
      }

      var fullName = (first + (last ? ' ' + last : '')).trim();
      var openMailFallback = function (prefix) {
        var subject = encodeURIComponent('Portfolio Inquiry from ' + fullName);
        var body = encodeURIComponent('Name: ' + fullName + '\nEmail: ' + email + '\n\n' + msg);
        statusEl.textContent = prefix + ' · ADITYAA100X@GMAIL.COM';
        statusEl.className = 'contact-form-status is-ok';
        window.location.href = 'mailto:adityaa100x@gmail.com?subject=' + subject + '&body=' + body;
      };

      if (!WEB3FORMS_ACCESS_KEY) {
        openMailFallback('OPENING MAIL CLIENT');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'SENDING...';
      statusEl.textContent = 'DELIVERING MESSAGE...';
      statusEl.className = 'contact-form-status is-ok';

      var payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'New Portfolio Message from ' + fullName,
        from_name: 'Aditya Portfolio Contact',
        name: fullName,
        email: email,
        replyto: email,
        message: msg
      };
      if (formEl.botcheck && formEl.botcheck.checked) {
        payload.botcheck = true;
      }

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
        .then(function (res) {
          if (res.ok && res.data && res.data.success) {
            statusEl.textContent = 'MESSAGE SENT · THANK YOU';
            statusEl.className = 'contact-form-status is-ok';
            formEl.reset();
          } else {
            statusEl.textContent = (res.data && res.data.message) ? res.data.message.toUpperCase() : 'DELIVERY FAILED · TRY AGAIN';
            statusEl.className = 'contact-form-status is-error';
          }
        })
        .catch(function () {
          openMailFallback('NETWORK ERROR · OPENING MAIL CLIENT');
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'SUBMIT';
        });
    });

    return overlayEl;
  }

  function openContactPage() {
    var el = ensureOverlay();
    el.classList.add('is-open');
    el.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (window.location.hash !== '#contact') {
      try { history.pushState({ contactOpen: true }, '', '#contact'); } catch (_) {}
    }
    var firstInput = el.querySelector('input[name="firstName"]');
    if (firstInput) setTimeout(function () { firstInput.focus(); }, 60);
  }

  function closeContactPage() {
    if (!overlayEl) return;
    overlayEl.classList.remove('is-open');
    document.body.style.overflow = '';
    if (window.location.hash === '#contact') {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
    }
  }

  function bindTriggers() {
    document.querySelectorAll('.framer-Q7m0h.framer-czxgs8, a.framer-dn3tY, a[href="#contact"]').forEach(function (link) {
      link.setAttribute('href', '#contact');
      link.removeAttribute('target');
      link.removeAttribute('rel');
    });
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.framer-Q7m0h.framer-czxgs8, a.framer-dn3tY, a[href="#contact"]');
    if (trigger && !trigger.closest('#contact-page-overlay')) {
      e.preventDefault();
      e.stopPropagation();
      openContactPage();
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlayEl && overlayEl.classList.contains('is-open')) {
      closeContactPage();
    }
  });

  window.addEventListener('hashchange', function () {
    if (window.location.hash === '#contact') {
      openContactPage();
    } else if (overlayEl && overlayEl.classList.contains('is-open')) {
      closeContactPage();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindTriggers);
  } else {
    bindTriggers();
  }
  window.addEventListener('load', function () {
    bindTriggers();
    if (window.location.hash === '#contact') openContactPage();
  });
})();
