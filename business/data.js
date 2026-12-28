const PARTS = {
  a: { batches: "Groups", practice: "Practice tests", ranks: "Ranks", minus_marks: "Negative marking", branches: "Branches", invites: "Personal links", open_link: "One open link", written: "Written answers", practical: "Practical checklists", skills: "Skill levels", renewals: "Tests to pass again", certificates: "Certificates", forms: "Feedback forms", pin_login: "Number and PIN" },
  r: { parents: "Parents' page", revision: "Revision", programs: "Ready programs", own_tasks: "Own tasks", timer: "Timer", proof: "Photo as proof", exam_date: "Days until the exam", reminders: "Reminders", assess_link: "Joins with HV Assess", suggestions: "Weak topics", streak: "Days in a row", branches: "Branches", work: "Team tasks", checkin: "Daily check-in", timesheet: "Time sheets", goals: "Goals", checklists: "Checklists", pin_login: "Number and PIN" },
  i: { ask: "Answers from your notes", voice: "Ask by voice", photo: "Ask with a photo", make_questions: "Draft questions", make_plan: "Draft plans", make_summary: "Draft summaries", assess_link: "Closed during a test", planner_link: "Joins with HV Reset", pin_login: "Number and PIN", public_help: "Help for visitors" },
};
const ENGINES = { a: ["HV Assess", "img/hv-assess.svg", "#assess"], r: ["HV Reset", "img/hv-reset.svg", "#reset"], i: ["HV AI", "img/hv-ai.svg", "#ai"] };
const KINDS = [
  { id: "coaching", name: "Coaching centre", say: "Weekly tests, a plan for every day, and a page for parents.", words: "student, batch, teacher", way: "Your website, or number and PIN",
    a: { start: "coaching", on: ["batches", "practice", "ranks", "minus_marks", "branches"], say: "Class tests with rank and marks by topic." },
    r: { start: "coaching", on: ["parents", "revision", "programs", "own_tasks", "timer", "proof", "exam_date", "reminders", "assess_link", "suggestions"], say: "Homework and revision for each batch, until the exam." },
    i: { start: "coaching", on: ["ask", "voice", "photo", "make_questions", "make_plan", "make_summary", "assess_link", "planner_link"], say: "Doubts answered from your own notes." } },
  { id: "school", name: "School or college", say: "The same tests and plans, with classes and branches.", words: "student, class, teacher", way: "Your website, or number and PIN",
    a: { start: "coaching", on: ["batches", "practice", "ranks", "minus_marks", "branches"], say: "Class tests. Switch ranks off if you do not want them." },
    r: { start: "school", on: ["parents", "revision", "programs", "own_tasks", "timer", "proof", "branches", "exam_date", "reminders", "assess_link", "suggestions"], say: "Homework with a limit for each day, so subjects do not pile up." },
    i: { start: "coaching", on: ["ask", "voice", "photo", "make_questions", "make_plan", "make_summary", "assess_link", "planner_link"], say: "Questions about the chapter, with a hint before the solution." } },
  { id: "exam", name: "Competitive exams", say: "Long days, many tests, and revision that comes back.", words: "student, batch, teacher", way: "Your website, or number and PIN",
    a: { start: "coaching", on: ["batches", "practice", "ranks", "minus_marks", "branches"], say: "Mock tests with negative marking, sections and rank." },
    r: { start: "competitive", on: ["parents", "revision", "programs", "own_tasks", "timer", "proof", "exam_date", "reminders", "assess_link", "suggestions", "streak"], say: "Plans for up to 10 hours a day, also on Sundays." },
    i: { start: "exam", on: ["ask", "voice", "photo", "make_questions", "make_plan", "make_summary", "assess_link", "planner_link"], say: "Formulas and worked sums from your own material." } },
  { id: "admission", name: "Admission test", say: "One link for everybody who wants to join.", words: "student, batch, teacher", way: "One open link or a QR code",
    a: { start: "admission", on: ["ranks", "minus_marks", "open_link"], say: "A short form, the test, and a list of people to call back." } },
  { id: "hiring", name: "Hiring", say: "The same fair test for every candidate.", words: "candidate, team, manager", way: "A personal link for each candidate",
    a: { start: "hiring", on: ["invites", "written"], say: "Personal links, written answers marked by people, results side by side." } },
  { id: "training", name: "Company training", say: "New joiners and training, with proof of what was learned.", words: "employee, team, trainer", way: "Your intranet, personal links, or number and PIN",
    a: { start: "training", on: ["batches", "practice", "skills", "forms", "invites"], say: "Test before and after, skill levels and a feedback form." },
    r: { start: "training", on: ["programs", "timer", "reminders", "assess_link", "suggestions", "own_tasks"], say: "A program for the first 30 days that starts when a person joins." },
    i: { start: "training", on: ["ask", "voice", "make_questions", "make_plan", "make_summary", "assess_link", "planner_link"], say: "Answers from your training papers." } },
  { id: "team", name: "Daily team work", say: "Who does what today, without watching anybody.", words: "employee, team, manager", way: "Your intranet, or number and PIN",
    r: { start: "company", on: ["work", "checkin", "timesheet", "goals", "timer", "reminders", "own_tasks", "programs"], say: "Tasks, a check-in at the end of the day, time sheets and goals." },
    i: { start: "hr", on: ["ask", "make_summary"], say: "Leave, travel and other company rules, answered from your papers." } },
  { id: "field", name: "Shops, factories, field staff", say: "For people who work on their feet and share no office computer.", words: "employee, store, manager", way: "Number and PIN on a phone",
    a: { start: "safety", on: ["batches", "branches", "renewals", "certificates", "practical"], say: "Safety tests that must be passed again, and practical checks." },
    r: { start: "shops", on: ["checklists", "proof", "pin_login", "reminders", "branches", "work"], say: "Checklists for each shift, with a photo when you want one." },
    i: { start: "field", on: ["ask", "voice", "photo", "pin_login"], say: "How to start the machine, asked by voice in Hindi." } },
  { id: "centre", name: "Training centre or trainer", say: "Courses with practical work and a certificate at the end.", words: "trainee, batch, trainer", way: "Your website, or number and PIN",
    a: { start: "centre", on: ["batches", "practice", "practical", "certificates", "written"], say: "Theory, practical marks and certificates that anybody can check." },
    r: { start: "mentor", on: ["programs", "own_tasks", "timer", "reminders", "pin_login"], say: "A program for each client. No client sees that another one exists." } },
  { id: "event", name: "Competition", say: "Many people, one test, one list of winners.", words: "person, team, manager", way: "One open link or a QR code",
    a: { start: "event", on: ["ranks", "minus_marks", "open_link"], say: "Open for some hours, with rank at the end." } },
  { id: "visitors", name: "Help on your website", say: "Visitors ask, and get answers only from your public pages.", words: "person, group, office", way: "No sign-in",
    i: { start: "public", on: ["public_help"], say: "Timings, fees and how to join. A visitor can ask for a call back." } },
];
const ticket = (aud, pre) => `import { createHmac, randomBytes } from "node:crypto";

export function makeTicket({ secret, partner, student, open, back }) {
  const now = Math.floor(Date.now() / 1000);
  const data = {
    v: 1, aud: "${aud}", partner, student, open, return: back,
    iat: now, exp: now + 60, nonce: randomBytes(16).toString("hex"),
  };
  const body = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sign = createHmac("sha256", secret).update("${pre}." + body).digest("base64url");
  return body + "." + sign;
}`;
const TAP = "Your server makes the ticket at the moment of the tap.";
const CODE = {
  a: {
    ticket: [TAP, ticket("hv-assess", "hva-ticket-v1")],
    api: ["Send your people. Up to 200 in one call, with your own numbers.", `PUT https://tests.demo.example/api/v1/students
Authorization: Bearer hva_sk_...
Content-Type: application/json

[
  {"id": "S-104", "name": "Meera Joshi", "class": "10", "batches": ["10-A"]},
  {"id": "S-105", "name": "रोहन गुप्ता", "class": "10", "batches": ["10-A", "evening"]}
]

{"ok": true, "saved": 2, "added": 2}`],
    hook: ["This is what your server gets when a result is published. Every message is signed.", `{"id": "evt_...", "event": "results.published", "partner": "demo",
 "at": "2027-01-10T06:00:00.000Z",
 "data": {"assignment": "A-...", "test": "T-...", "published": true, "part": 1,
          "results": [{"student": "S-104", "marks": 18, "total": 25,
                       "percent": 72, "rank": 7, "of": 34,
                       "right": 7, "wrong": 2, "blank": 1,
                       "topics": [{"topic": "Mirror formula", "marks": 1, "total": 5}]}]}}`],
  },
  r: {
    ticket: [TAP + " Parents and teachers come in the same way.", ticket("hv-reset", "hvr-ticket-v1").replace("partner, student, open", "partner, who, open").replace("partner, student, open", "partner, ...who, open").replace("export function", `// who: { role: "student", student: "S-104" }  or  { role: "parent", parent: "P-7", student: "S-104" }
export function`)],
    api: ["Give a plan to a batch. With your own ids, sending it again changes it and makes no second one.", `POST https://plan.demo.example/api/v1/plans
Authorization: Bearer hvr_sk_...
Content-Type: application/json

{"title": "Light, week 1", "batches": ["B-10A"], "status": "given",
 "tasks": [{"ref": "w1-1", "date": "2027-01-11", "time": "18:00", "kind": "read",
            "title": "Read Mirror formula", "subject": "Science", "minutes": 20}]}

{"ok": true, "plan": {"id": "PL-...", "title": "Light, week 1", "kind": "week", "status": "given",
                      "tasks": [{"id": "t...", "ref": "w1-1"}], "updated": 0}}`],
    hook: ["This is what your server gets when a day ends. Every message is signed.", `{"id": "evt_...", "event": "day.summary", "partner": "demo", "at": "2027-01-11T22:40:00.000Z",
 "data": {"date": "2027-01-11", "batch": "B-10A",
          "students": [{"student": "S-104", "planned": 4, "done": 3, "minutes": 55}]}}`],
  },
  i: {
    ticket: [TAP, ticket("hv-ai", "hvi-ticket-v1")],
    api: ["Send a chapter of your notes. The page number stands under every answer.", `PUT https://ask.demo.example/api/v1/material/science-10-light
Authorization: Bearer hvi_sk_...
Content-Type: application/json

{
  "title": "Light", "class": "10", "subject": "Science", "chapter": "Light",
  "who": "class", "link": "https://demo.example/notes/light", "state": "approved",
  "pages": [
    {"n": 1, "text": "What light does\\nWe see a thing only when light from it enters our eye. ..."}
  ]
}

{"ok": true, "material": {"id": "science-10-light", "state": "approved", "version": 1, "pages": 1}}`],
    hook: ["This is what your server gets when a person answered. Every message is signed.", `{"id": "evt_...", "event": "question.answered", "partner": "demo", "at": "2027-01-10T06:00:00.000Z",
 "data": {"question": "W-...", "students": ["S-104", "S-117"]}}`],
  },
};
if (typeof module !== "undefined") module.exports = { PARTS, KINDS, CODE };
