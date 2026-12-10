import type { IndustryPageContent } from "./types";

export const education: IndustryPageContent = {
  slug: "education",
  noun: "education",
  heroEyebrow: "AI for schools, colleges and universities",
  heroLead:
    "Assistants that answer programme and admissions questions from your approved course documents, with a link to the source every time.",
  heroAlt: "Students in a university setting",
  intro: {
    title: "Education software that answers applicants and",
    highlight: "frees admissions teams for real conversations",
    paragraphs: [
      "Every intake brings thousands of questions about entry requirements, deadlines, fees and course content, and most of them are already answered somewhere on your website. We build assistants that find the answer in your approved documents and reply in seconds, with the source linked.",
      "Admissions decisions and anything personal stay with your staff. The assistant never promises a place or a scholarship, and it hands applicants to an advisor when a question needs judgement.",
    ],
    alt: "Students walking across a university campus",
  },
  impact: {
    title: "What an education assistant is",
    highlight: "Built to Deliver",
    intro: "Targets we design and test against, measured against your own inquiry data in the pilot.",
    stats: [
      { value: "24/7", label: "Applicant answers", note: "From approved course documents, by design." },
      { value: 100, suffix: "%", label: "Answers with a source link", note: "Every reply links to the page or document it came from." },
      { value: "< 5s", label: "Typical answer time", note: "Design target during peak application weeks, measured in the pilot." },
    ],
  },
  solutions: [
    {
      title: "Admissions and enrolment answers",
      body: "Entry requirements, deadlines, fees and application steps answered from your approved documents, with the source linked.",
      points: [
        { title: "Programme answers", body: "From approved course documents" },
        { title: "Deadline reminders", body: "Applicants nudged in time" },
        { title: "Source links", body: "Every answer cites its page" },
        { title: "Multilingual", body: "International applicants welcome" },
      ],
      alt: "A student studying with a laptop in a library",
    },
    {
      title: "Applicant advising handoff",
      body: "Questions that need judgement, such as credit transfer or special circumstances, go to an advisor with the conversation and details attached.",
      points: [
        { title: "Advisor booking", body: "Appointments in staff calendars" },
        { title: "Context attached", body: "No question asked twice" },
        { title: "CRM update", body: "Applicant record kept current" },
        { title: "Follow-up", body: "Reminders after each meeting" },
      ],
      alt: "An admissions advisor talking with a student",
    },
    {
      title: "Learning platforms",
      body: "Learning management systems and course platforms with AI study help that answers from course material, not the open internet.",
      points: [
        { title: "Course-grounded help", body: "Answers from course material" },
        { title: "Progress tracking", body: "For students and teachers" },
        { title: "Assignment support", body: "Explains, never writes it for them" },
        { title: "Teacher controls", body: "Staff decide what's allowed" },
      ],
      alt: "A student attending an online class",
    },
    {
      title: "Student services",
      body: "Timetables, IT help, library hours and campus services answered around the clock, with wellbeing concerns routed to trained staff.",
      points: [
        { title: "Campus answers", body: "Services, hours and locations" },
        { title: "IT help", body: "Common fixes walked through" },
        { title: "Wellbeing routing", body: "Concerns go to trained staff" },
        { title: "Event updates", body: "Pushed to the right students" },
      ],
      alt: "Graduates throwing caps at a ceremony",
    },
  ],
  builds: [
    { label: "Dashboard", title: "Admissions questions at a glance", body: "Question volumes, top topics, handoffs and conversion by programme on one dashboard for admissions leaders.", bullets: ["Top questions by programme", "Advisor handoffs", "Weekly summary"], screen: "dashboard" },
    { label: "Content", title: "Course information in one editable place", body: "Programme pages, FAQs and policies managed in an editor your staff control. The assistant answers from the latest version.", bullets: ["Edit without a developer", "Approval before publishing", "Version history"], screen: "cms" },
    { label: "Integrations", title: "Connected to your SIS and CRM", body: "Student information systems, CRM and calendars connected through logged APIs and webhooks.", bullets: ["Applicant record sync", "Advisor calendars", "Delivery log and retries"], screen: "api" },
    { label: "Handoff queue", title: "Every applicant matched to the right advisor", body: "Questions that need a person are matched to advisors by programme and region, with the conversation attached.", bullets: ["Routing by programme", "Owner per applicant", "Nothing left unanswered"], screen: "matching" },
  ],
  benefits: [
    { title: "More completed applications", body: "Applicants get answers when they're deciding, not days later." },
    { title: "Advisors focus on people", body: "Staff time moves from repeated questions to real advising." },
    { title: "Consistent information", body: "Every answer comes from the same approved source." },
    { title: "International reach", body: "Applicants are answered in their own language and time zone." },
    { title: "Insight into demand", body: "See which programmes and questions spike each intake." },
    { title: "Better student experience", body: "Help is available at any hour, all year." },
  ],
  who: [
    { title: "Admissions teams", body: "Fewer repeated questions and better-prepared applicants.", alt: "University admissions staff at work" },
    { title: "Teachers and course leaders", body: "Study help grounded in their own material.", alt: "A teacher in a classroom" },
    { title: "Institution leaders", body: "Inquiry, application and service data in one place.", alt: "School leadership in a meeting" },
  ],
  faqs: [
    { q: "Can the assistant make admissions decisions?", a: "No. It answers questions from approved documents. Every admissions decision stays with your staff." },
    { q: "Where do the answers come from?", a: "Only from documents and pages your institution approves. Every answer links to its source." },
    { q: "Does it help students cheat?", a: "Study help is designed to explain and guide, and your teachers decide what it may do. It doesn't write assignments." },
    { q: "Which systems do you integrate with?", a: "Student information systems, CRMs and learning platforms with usable APIs. We confirm the path during scoping." },
    { q: "How long does a first release take?", a: "An admissions assistant for one faculty typically takes four to six weeks from the approved spec." },
  ],
  projects: ["school-lms-platform", "al-quran-learning-platform", "ksor-knowledge-system-of-record", "ai-chatbot-chainlit"],
  cta: { title: "Answer every applicant before the deadline", body: "Send us your most-asked admissions questions. We'll come back with a spec and a first release for your next intake." },
};
