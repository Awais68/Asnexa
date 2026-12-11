/**
 * Copy and media for the bespoke /industries/education page.
 *
 * Images: every slot is used exactly once on the page. Local files live in
 * public/industries/education/ (cropped from public/agentic-ai/new, the only
 * two there not already used elsewhere on the site); `photo` keys are distinct
 * `ed-*` slots in scripts/unsplash-queries.json, resolved by the Unsplash sync
 * (which never hands one photo to two slots) and credited at the foot of the page.
 *
 * The three sector statistics are published figures, each with its source.
 * Every other number describes how we build, not a claim about the industry.
 */

const LOCAL = "/industries/education";

export type EduMedia = { src: string; alt: string } | { photo: string; alt: string };

export const eduHero = {
  eyebrow: "AI for the education industry",
  title: "Education Software That Gives Every Learner a Fair Start",
  /** The last N words of the title take the accent colour ("a fair start"). */
  accentWords: 3,
  lead:
    "We design and build learning platforms, school systems and AI tutors for schools, universities, training providers and EdTech companies. They personalise the path for each student, take admin off teachers' desks and show leaders what is working. Educators stay in charge of every decision about a learner.",
  note: "Built around your curriculum, your students and your safeguarding policy, not a template.",
  media: { src: `${LOCAL}/hero-ai-learning.jpg`, alt: "A circuit-board brain motif above a laptop, representing AI-powered learning" } as EduMedia,
  inset: { photo: "ed-hero-inset", alt: "A student with a laptop on a bench" } as EduMedia,
  chips: [
    "Year 9 · Algebra · mastery 72% → 81%",
    "3 students flagged for a check-in",
    "Marking queue: 46 essays pre-scored",
  ],
};

export const eduIntro = {
  eyebrow: "What you get",
  title: "AI-Powered Education Software for More Equitable Learning Outcomes",
  highlight: "More Equitable Learning Outcomes",
  paragraphs: [
    "Classrooms are more varied than ever: different starting points, languages, devices and needs, all with one teacher at the front. We build secure, interoperable platforms that adapt to each learner, work on low-bandwidth connections and older devices, and keep working offline until the signal comes back.",
    "We connect your LMS, SIS, content and assessment data so teachers stop re-typing and leaders see one picture. Adaptive paths, timely feedback and early-warning signals sit on top, designed with the people who will use them and checked for privacy and accessibility at every release.",
  ],
  media: { photo: "ed-intro", alt: "A learner writing notes in an open book" } as EduMedia,
};

/** Published figures only, each with its source and year. */
export const eduImpact = {
  eyebrow: "Why it matters now",
  title: "AI Is Already Part of How Students Learn",
  lead:
    "Students have adopted AI faster than most institutions have adapted to it. The opportunity is to give them tools designed for learning, with teachers in the loop, instead of leaving them to general-purpose chatbots.",
  stats: [
    {
      value: 95,
      suffix: "%",
      label: "of UK full-time undergraduates use AI in some form",
      source: "HEPI Student Generative AI Survey 2026",
      href: "https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/",
    },
    {
      value: 94,
      suffix: "%",
      label: "use generative AI to support assessed work",
      source: "HEPI Student Generative AI Survey 2026",
      href: "https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/",
    },
    {
      value: 57.2,
      prefix: "$",
      suffix: "B",
      decimals: 1,
      label: "forecast global AI-in-education market by 2033",
      source: "Grand View Research, 2025",
      href: "https://www.grandviewresearch.com/press-release/global-artificial-intelligence-ai-education-market",
    },
  ],
};

export const eduChallenges = {
  eyebrow: "Barriers we remove",
  title: "Seven Education Challenges We Solve",
  items: [
    {
      title: "Digital Divide and Access Barriers",
      body: "Not every student has a fast connection or a new device. We build platforms that run on low-end phones and slow networks, sync when the signal returns and work on mobile first, so no learner is left out of the lesson.",
      media: { photo: "ed-ch-divide", alt: "A learner on a phone and laptop at a kitchen table" } as EduMedia,
    },
    {
      title: "Teachers without time to train",
      body: "New tools fail when staff have no time to learn them. We design interfaces that need almost no training, add in-app guidance and short micro-courses, and roll out in stages with the teachers who will use them.",
      media: { photo: "ed-ch-training", alt: "A group of educators in a room with a projector screen" } as EduMedia,
    },
    {
      title: "Student data privacy and safeguarding",
      body: "Student records are among the most sensitive data there is. Privacy is designed in from day one: role-based access, encryption, data minimisation, audit logs and GDPR, FERPA and COPPA-aware workflows, with no student data used to train public models.",
      media: { src: `${LOCAL}/secure-data-hologram.webp`, alt: "A holographic assistant presenting a dashboard above a desk marked secure data environment" } as EduMedia,
    },
    {
      title: "Keeping students engaged",
      body: "Passive content loses attention fast. We add interactive practice, instant feedback, streaks and goals that reward progress rather than clicks, and give teachers a view of who is drifting before it shows up in grades.",
      media: { photo: "ed-ch-engagement", alt: "A student writing at a desk in a classroom" } as EduMedia,
    },
    {
      title: "One pace for thirty different learners",
      body: "Adaptive engines read each learner's answers and adjust difficulty, pace and format, then recommend the next best activity. Teachers see the reasoning and can override any recommendation.",
      media: { photo: "ed-ch-personal", alt: "A young student writing on paper with a pen" } as EduMedia,
    },
    {
      title: "Systems that do not talk to each other",
      body: "LMS, SIS, assessment and content tools each hold part of the picture. We connect them through LTI 1.3, OneRoster, xAPI and clean APIs, so rosters, grades and activity flow without copy-and-paste.",
      media: { photo: "ed-ch-integration", alt: "People working at computers in a bright university workspace" } as EduMedia,
    },
    {
      title: "Administrative overload",
      body: "Attendance, timetables, reports and parent messages eat the hours teachers need for teaching. Automation handles the routine, drafts the rest for review and leaves every decision about a student with a person.",
      media: { photo: "ed-ch-admin", alt: "A tall stack of papers on a desk" } as EduMedia,
    },
  ],
};

export const eduServices = {
  eyebrow: "What we build",
  title: "Education Software Development Services for Digital Transformation",
  lead:
    "We build custom software for K-12 schools, universities, training providers and EdTech companies. Each system fits your institution's goals, whether that is better remote learning, more engaged students or fewer hours lost to admin.",
  items: [
    {
      title: "Educational Operations and Analytics",
      body: "Simplify administration and run the institution on one accurate picture. Back-office systems for enrolment, timetabling and reporting, with dashboards that show leaders where attention is needed.",
      points: ["Learning management systems (LMS)", "Student information systems (SIS)", "Performance and attendance analytics"],
      media: { photo: "ed-svc-ops", alt: "A laptop on a wooden desk between potted plants" } as EduMedia,
    },
    {
      title: "Collaboration and Communication Platforms",
      body: "Connect students, teachers and families wherever they are. Virtual classrooms, group spaces and messaging that keep remote and hybrid learning as personal as the classroom.",
      points: ["Online collaboration spaces", "Discussion forums", "Video conferencing and virtual classrooms"],
      media: { photo: "ed-svc-collab", alt: "A student in a plaid shirt working on a laptop" } as EduMedia,
    },
    {
      title: "Assessment and Feedback Systems",
      body: "Quizzes, assignments and exams with AI-assisted marking against your rubric, so feedback reaches students in hours instead of weeks. Teachers review and release every grade.",
      points: ["Online assessment tools", "AI-assisted grading against rubrics", "Question banks with item analytics"],
      media: { photo: "ed-svc-assess", alt: "A hand writing on a sheet of white paper" } as EduMedia,
    },
    {
      title: "Content Creation and Accessibility Tools",
      body: "Create interactive, multimedia course material faster with generative AI drafting, and make the same course work for a screen reader, a slow connection and a second language.",
      points: ["E-learning authoring tools", "Assistive technology and captions", "Multilingual content and translation"],
      media: { src: `${LOCAL}/ai-content-brain.webp`, alt: "A glowing AI brain above a laptop surrounded by code, image, video and chat icons" } as EduMedia,
    },
    {
      title: "Interactive Learning and Engagement",
      body: "Adaptive practice, simulations, gamified challenges and immersive VR and AR lessons that turn hard concepts into something students can explore.",
      points: ["Adaptive learning platforms", "Gamified learning and simulations", "VR and AR learning experiences"],
      media: { photo: "ed-svc-interactive", alt: "An instructor presenting to a group in a modern room" } as EduMedia,
    },
  ],
};

export const eduProducts = {
  eyebrow: "Products we ship",
  title: "Custom Education Software That Leads, Not Follows",
  items: [
    {
      label: "School management software",
      body: "Admissions, timetabling, attendance, fees and reporting in one system instead of ten spreadsheets. Role-based access keeps staff, parents and leadership on the same record without exposing anything they should not see.",
      features: ["Admissions and enrolment", "Timetables and attendance", "Fees and parent portal"],
      media: { photo: "ed-prod-school", alt: "A smiling administrator in a blue blazer" } as EduMedia,
    },
    {
      label: "Tutoring apps",
      body: "Booking, live sessions, shared whiteboards and progress notes for tutoring businesses, plus AI tutors that explain step by step and hand off to a human tutor when a student is stuck.",
      features: ["Scheduling and payments", "Live whiteboard sessions", "AI tutor with human hand-off"],
      media: { photo: "ed-prod-tutor", alt: "A tutor wearing headphones during an online lesson" } as EduMedia,
    },
    {
      label: "E-learning apps",
      body: "Mobile and web course apps with offline downloads, bite-sized lessons, quizzes and certificates, designed for learners who study on the bus as often as at a desk.",
      features: ["Offline-first lessons", "Quizzes and certificates", "Push reminders and streaks"],
      media: { photo: "ed-prod-elearning", alt: "A learner writing in a notebook at a desk" } as EduMedia,
    },
    {
      label: "LMS software",
      body: "A learning management system shaped to your pedagogy: course builder, gradebook, SCORM and xAPI content, LTI tools and analytics, without paying for the ninety features you never use.",
      features: ["Course builder and gradebook", "SCORM, xAPI and LTI 1.3", "Learning analytics"],
      media: { photo: "ed-prod-lms", alt: "Students sitting together in front of computers" } as EduMedia,
    },
  ],
};

export const eduTech = {
  eyebrow: "Technology behind it",
  title: "Modern Technology for Reliable EdTech and E-Learning Tools",
  lead: "Each layer is chosen for what it does in a classroom, not for how it sounds in a pitch.",
  items: [
    {
      title: "Artificial Intelligence",
      body: "AI tutors, feedback assistants and teacher copilots grounded in your own course material, with citations and guardrails suited to the age of the learner.",
    },
    {
      title: "Data Analytics",
      body: "Attendance, engagement and attainment brought together so leaders can see trends and teachers can act on them, backed by evidence rather than instinct.",
    },
    {
      title: "Generative AI",
      body: "Drafts lesson plans, question banks, differentiated reading levels and translations for teachers to review, cutting preparation time without cutting corners.",
    },
    {
      title: "Machine Learning",
      body: "Early-warning models that spot students at risk of falling behind or dropping out, and recommendation models that pick the next best activity for each learner.",
    },
  ],
};

export const eduBenefits = {
  eyebrow: "Why it pays off",
  title: "How AI Simplifies Your Education Operations",
  items: [
    { title: "Better Student Retention", body: "Early-warning signals reach a tutor while there is still time to help, not after the withdrawal form." },
    { title: "Improved Learning", body: "Practice adapts to what each student actually knows, so time goes where it moves results." },
    { title: "Faster Product Development", body: "Reusable learning components and analytics help EdTech teams test ideas with real learners sooner." },
    { title: "Smarter Recruitment and Marketing", body: "Enquiry assistants and enrolment funnels show which programmes attract students and why." },
    { title: "Time Back for Teachers", body: "Marking support, report drafting and automated admin return hours to teaching every week." },
    { title: "Decisions You Can Explain", body: "Every recommendation shows the data behind it, and every change to a student record is logged." },
  ],
};

export const eduStakeholders = {
  eyebrow: "Who we build for",
  title: "Built for Every Stakeholder in Education",
  items: [
    { title: "School Administrators", body: "One view of enrolment, attendance and finance.", media: { photo: "ed-who-admins", alt: "Students in school uniform discussing around a round table" } as EduMedia },
    { title: "Teachers and Instructors", body: "Less admin, faster feedback, clearer insight.", media: { photo: "ed-who-teachers", alt: "A teacher standing in front of a class of young students" } as EduMedia },
    { title: "Students", body: "A learning path that fits how they learn.", media: { photo: "ed-who-students", alt: "A group of students laughing together over a laptop" } as EduMedia },
    { title: "Parents", body: "Progress, attendance and messages in one app.", media: { photo: "ed-who-parents", alt: "A parent and a young child together in a kitchen" } as EduMedia },
    { title: "K-12 Institutions", body: "Safeguarding-first systems for schools and trusts.", media: { photo: "ed-who-k12", alt: "A group of students carrying backpacks walking together" } as EduMedia },
    { title: "Higher Education", body: "Platforms that scale across faculties and campuses.", media: { photo: "ed-who-higher", alt: "A university campus building" } as EduMedia },
  ],
};

export const eduCta = {
  mid: {
    eyebrow: "Have something specific in mind?",
    title: "Craft Your Ideal AI-Powered EdTech Solution",
    body: "Tell us the learning problem or the admin task that costs your staff the most time. We will show you where software helps, where it should not, and what a first release looks like.",
    media: { photo: "ed-band", alt: "" } as EduMedia,
  },
  final: {
    title: "Put AI to Work Across Your Institution",
    body: "Talk to the engineers who will build it. No sales script, just a clear plan, a privacy review and a first phase you can measure.",
    media: { photo: "ed-final-bg", alt: "" } as EduMedia,
    inset: { photo: "ed-final", alt: "" } as EduMedia,
  },
};

export const eduOrgs = {
  eyebrow: "Who we work with",
  title: "The Education Organisations We Support",
  items: [
    { title: "EdTech Startups", body: "From concept validation to an MVP that proves retention, with the analytics to show it working before the next funding round." },
    { title: "K-12 Schools and Trusts", body: "Safeguarding, attendance and parent communication on one platform, built for schools that cannot afford an engineering team of their own." },
    { title: "Colleges and Universities", body: "Student success analytics, enquiry assistants and LMS integrations that work across faculties, campuses and legacy systems." },
    { title: "Training and Certification Providers", body: "Course delivery, proctored assessment and certificates that employers and regulators can verify." },
    { title: "Tutoring and Test-Prep Companies", body: "Booking, live sessions, AI practice and progress reports that keep parents informed and tutors fully booked." },
    { title: "Corporate Learning and Development", body: "Onboarding, compliance training and skills tracking connected to your HR systems." },
  ],
};

export const eduStack = {
  eyebrow: "Technology",
  title: "Proven Technology for Your Institution",
  tabs: [
    { label: "AI and ML", items: ["Claude", "GPT", "Gemini", "Llama", "LangGraph", "RAG pipelines", "Whisper", "PyTorch", "scikit-learn", "Embeddings"] },
    { label: "EdTech standards", items: ["LTI 1.3", "LTI Advantage", "SCORM", "xAPI", "cmi5", "QTI", "OneRoster", "Caliper", "Ed-Fi", "WCAG 2.2"] },
    { label: "Backend and data", items: ["Python", "FastAPI", "Node.js", "TypeScript", "PostgreSQL", "pgvector", "Redis", "GraphQL"] },
    { label: "Frontend and mobile", items: ["Next.js", "React", "React Native", "Flutter", "Tailwind CSS", "Three.js", "WebRTC", "PWA offline"] },
    { label: "Cloud and DevOps", items: ["AWS", "Azure", "Google Cloud", "Cloudflare", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
  ],
};

export const eduFaq = [
  {
    q: "How is AI used in education software?",
    a: "In three main places. Personalisation: models read performance signals and recommend the next best activity for each learner. Automation: marking support, scheduling, attendance and reports, so teachers have more time to teach. Insight: early-warning analytics flag students at risk while there is still time to help.",
  },
  {
    q: "Can you tailor an EdTech platform to our institution?",
    a: "Yes. We start with discovery sessions with your teachers, administrators and students, map your curriculum and workflows, then build only what you need. Nothing is forced into a fixed product.",
  },
  {
    q: "Will it integrate with our existing LMS and student information system?",
    a: "Yes. We integrate through LTI 1.3, OneRoster, xAPI, SCORM and vendor APIs for systems such as Moodle, Canvas, Blackboard, Google Classroom and common SIS platforms. We confirm the integration path for each system during scoping.",
  },
  {
    q: "How do you handle student data privacy and safeguarding?",
    a: "Privacy is designed in from the start: role-based access, encryption in transit and at rest, data minimisation, audit logs and retention rules, aligned with GDPR, FERPA and COPPA as they apply to you. Student data is never used to train public models.",
  },
  {
    q: "Does the AI make decisions about students on its own?",
    a: "No. It can recommend an activity, pre-score an essay against your rubric or flag a student for a check-in, and it explains why. A teacher reviews and approves anything that affects a grade, a record or a student's path.",
  },
  {
    q: "Is custom education software better than an off-the-shelf product?",
    a: "Not always. If an existing product fits your pedagogy and data needs, we will say so. Custom software pays off when your workflows, integrations or learners are different enough that you spend more time working around a product than with it.",
  },
  {
    q: "How long does an education platform take to build?",
    a: "A focused first release, such as an AI tutor for one course or an automated attendance and parent messaging flow, usually reaches a working pilot in a few weeks. A full LMS or school management system is delivered in phases over several months. We agree scope and success measures before we start.",
  },
];
