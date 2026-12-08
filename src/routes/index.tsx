import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarClock, ListChecks, Users, Sparkles, BookOpen, Timer, Check, ArrowRight,
  Zap, GraduationCap, FileUp, CalendarRange, Calculator, Flame, Brain, HeartHandshake, AlertTriangle, Layers, Clock,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusFlow: The study planner for college students" },
      { name: "description", content: "CampusFlow shows college students what matters next: assignments, exams, group projects and study sessions in one simple planner." },
      { property: "og:title", content: "CampusFlow: See what matters next" },
      { property: "og:description", content: "A friendly, AI-assisted study planner built for the semester, not the boardroom." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold pop transition-transform hover:-translate-y-0.5 active:translate-y-0.5";

const features = [
  { icon: CalendarClock, title: "Semester timeline", text: "Every due date and exam on one view, so you can see a crunch week coming.", bg: "bg-sun" },
  { icon: Sparkles, title: "Next-up suggestions", text: "Optional AI help that breaks big assignments into smaller steps. You decide what stays.", bg: "bg-primary text-primary-foreground" },
  { icon: Users, title: "Group project hub", text: "Split up tasks, see who's on what, and stop chasing people in the group chat.", bg: "bg-mint" },
  { icon: Timer, title: "Study session blocks", text: "Plan focused study time around your classes, shifts and actual life.", bg: "bg-sky" },
  { icon: BookOpen, title: "Notes by course", text: "Attach links and notes to the class they belong to, not a random folder.", bg: "bg-accent text-accent-foreground" },
  { icon: ListChecks, title: "Personal tasks too", text: "Laundry, rent, club meetings. They all compete for your time, so they live here too.", bg: "bg-secondary" },
];

const smartTools = [
  { icon: FileUp, title: "Syllabus import", text: "Paste your syllabus or drop in the PDF. Every due date shows up on its own, no typing one by one.", eg: "12 due dates found in BIO 201", bg: "bg-sky" },
  { icon: AlertTriangle, title: "Crunch-week warning", text: "Spots weeks where three or more deadlines pile up and suggests what to start a few days early.", eg: "Week 9: 4 deadlines. Start the essay Monday.", bg: "bg-sun" },
  { icon: CalendarRange, title: "Exam countdown plan", text: "Works backwards from exam day and turns it into short, doable review sessions.", eg: "Chem final: 8 sessions × 40 min", bg: "bg-mint" },
  { icon: Calculator, title: "Grade check", text: "Ask \u201cwhat do I need on the final to keep a B?\u201d and get the answer in one line.", eg: "You need 74% on the final for a B.", bg: "bg-accent text-accent-foreground" },
  { icon: Flame, title: "Study streaks", text: "A simple timer for each session that counts the days you showed up. No guilt, just progress.", eg: "🔥 11-day streak", bg: "bg-primary text-primary-foreground" },
];

const tiers = [
  { name: "Starter", price: "$0", note: "free forever", desc: "Everything you need for a single semester.", items: ["Up to 6 courses", "Assignments & due dates", "Weekly view + reminders", "Mobile-friendly web app"], cta: "Start free", featured: false },
  { name: "Student Pro", price: "$4", note: "per month · .edu pricing", desc: "For students juggling heavy course loads.", items: ["Unlimited courses", "Semester timeline", "Next-up AI suggestions", "Study session planner", "Calendar sync"], cta: "Go Pro", featured: true },
  { name: "Study Squad", price: "$3", note: "per member / month · 3+ people", desc: "For group projects, study groups and clubs.", items: ["Everything in Pro", "Shared project boards", "Task assignments", "Group deadline view", "One person can pay for the group"], cta: "Build your squad", featured: false },
];

const quotes = [
  { q: "I finally stopped finding out about quizzes the morning of.", who: "Maya R.", meta: "Example student · Sophomore, Biology", bg: "bg-sun" },
  { q: "Our group project actually had a plan. Wild.", who: "Dev P.", meta: "Example student · Junior, Business", bg: "bg-mint" },
  { q: "The 'next up' list is the only thing I check every morning.", who: "Lena K.", meta: "Example student · First-year, Undeclared", bg: "bg-sky" },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#" className="flex items-center gap-2 font-display text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground pop"><Zap className="h-5 w-5" /></span>
          CampusFlow
        </a>
        <nav className="hidden gap-7 text-sm font-semibold md:flex">
          <a href="#features">Features</a><a href="#smart-tools">Smart tools</a><a href="#different">Why us</a><a href="#pricing">Pricing</a>
        </nav>
        <a href="#pricing" className={`${btn} bg-ink text-ink-foreground px-4 py-2 text-sm`}>Get started</a>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-2 md:pt-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-bold pop">
            <GraduationCap className="h-4 w-4" /> Built for the semester, not the boardroom
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] md:text-7xl">
            Know what's <span className="relative inline-block"><span className="relative z-10">next.</span><span className="absolute inset-x-0 bottom-1 -z-0 h-4 bg-sun" /></span><br />Stay ahead.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            CampusFlow pulls your assignments, exams, group work and life stuff into one easy planner, then shows you exactly what to tackle today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://course-cue-task-club.lovable.app/" className={`${btn} bg-primary text-primary-foreground`}>Open Campus Task Buddy <ArrowRight className="h-4 w-4" /></a>
            <a href="#features" className={`${btn} bg-card`}>See how it works</a>
          </div>
        </div>
        {/* Mock UI */}
        <div className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl bg-accent" />
          <div className="relative rounded-3xl bg-card p-6 pop-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Next up</h3>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">Tue · Week 9</span>
            </div>
            <ul className="mt-5 space-y-3">
              {[
                ["Chem lab report: draft intro", "Due tomorrow", "bg-primary text-primary-foreground"],
                ["Psych 101 midterm review", "Fri · 3 sessions left", "bg-sun"],
                ["Marketing group deck: slides 4–6", "You · due Thu", "bg-mint"],
                ["Pay phone bill", "Personal", "bg-sky"],
              ].map(([t, s, c]) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl border-2 p-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border-2" />
                  <div className="min-w-0 flex-1"><p className="truncate font-semibold">{t}</p></div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${c}`}>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="absolute -bottom-6 -left-4 rotate-[-4deg] rounded-2xl bg-sun px-4 py-2 font-bold pop">3 things today. You got this ✨</div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-2xl text-4xl font-extrabold md:text-5xl">Five classes. Four portals. One group chat that never stops.</h2>
          <p className="mt-4 max-w-xl opacity-80">The work isn't the hard part. Keeping track of it is.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { icon: Layers, t: "Everything's scattered", d: "Syllabi, LMS pages, emails, sticky notes. Due dates hide everywhere." },
              { icon: AlertTriangle, t: "Deadlines sneak up", d: "Three exams land in one week and you only notice on Sunday night." },
              { icon: Clock, t: "Group work stalls", d: "Nobody knows who's doing what until the night before it's due." },
            ].map(({ icon: I, t, d }) => (
              <div key={t} className="rounded-3xl border-2 border-ink-foreground/20 p-6">
                <I className="h-8 w-8 text-sun" />
                <h3 className="mt-4 text-xl font-bold">{t}</h3>
                <p className="mt-2 opacity-75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-24">
        <p className="font-bold text-primary">FEATURES</p>
        <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Everything for school. Nothing you don't need.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: I, title, text, bg }) => (
            <div key={title} className="rounded-3xl bg-card p-6 pop transition-transform hover:-translate-y-1">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 ${bg}`}><I className="h-6 w-6" /></span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Smart tools */}
      <section id="smart-tools" className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-bold text-primary">SMART TOOLS</p>
          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Less planning. More doing.</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Five tools that do the boring parts of staying on top of the semester for you.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {smartTools.map(({ icon: I, title, text, eg, bg }) => (
              <div key={title} className="flex flex-col rounded-3xl bg-card p-6 pop transition-transform hover:-translate-y-1">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 ${bg}`}><I className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{text}</p>
                <p className="mt-5 rounded-xl border-2 border-dashed px-3 py-2 text-sm font-semibold">{eg}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Different */}
      <section id="different" className="bg-sun py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-4xl font-extrabold md:text-5xl">Why CampusFlow is different</h2>
            <p className="mt-4 text-lg">Most planners are built for offices and then sold to students. We started with the semester.</p>
          </div>
          <div className="grid gap-4">
            {[
              { icon: GraduationCap, t: "Thinks in courses & semesters", d: "Not \"workspaces\" and \"seats.\" Your classes are the structure." },
              { icon: Brain, t: "AI that helps, never takes over", d: "Suggestions are optional, editable and clearly labeled. It won't do your homework." },
              { icon: HeartHandshake, t: "Student-budget pricing", d: "A real free plan, and paid plans priced like a coffee, not a software license." },
            ].map(({ icon: I, t, d }) => (
              <div key={t} className="flex gap-4 rounded-3xl bg-card p-5 pop">
                <I className="h-7 w-7 shrink-0 text-primary" />
                <div><h3 className="font-bold">{t}</h3><p className="text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-24">
        <div className="text-center">
          <p className="font-bold text-primary">PRICING</p>
          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Pick your flow</h2>
          <p className="mt-3 text-muted-foreground">Start free. Upgrade when your semester gets wild.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3 md:items-start">
          {tiers.map((t) => (
            <div key={t.name} className={`relative rounded-3xl p-7 pop-lg ${t.featured ? "bg-primary text-primary-foreground md:-mt-4" : "bg-card"}`}>
              {t.featured && <span className="absolute -top-4 left-6 rounded-full bg-sun px-3 py-1 text-xs font-extrabold text-ink pop">MOST POPULAR</span>}
              <h3 className="text-2xl font-extrabold">{t.name}</h3>
              <p className="mt-1 text-sm opacity-80">{t.desc}</p>
              <p className="mt-6 font-display text-5xl font-extrabold">{t.price}</p>
              <p className="text-sm opacity-80">{t.note}</p>
              <ul className="mt-6 space-y-3">
                {t.items.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0" />{i}</li>)}
              </ul>
              <a href="#cta" className={`${btn} mt-8 w-full justify-center ${t.featured ? "bg-card text-card-foreground" : "bg-ink text-ink-foreground"}`}>{t.cta}</a>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">Prices are illustrative for this concept page.</p>
      </section>

      {/* Learned */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-4xl font-extrabold md:text-5xl">What we learned from the market</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">We studied how popular productivity tools are packaged. Here's what we kept and what we changed for students.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-card p-7 pop">
              <h3 className="text-xl font-bold text-accent">✔ What works, so we kept it</h3>
              <ul className="mt-4 space-y-2">
                <li>A genuinely useful free plan</li><li>Calendar and timeline views</li><li>Fast task capture and reminders</li><li>Shared spaces for working together</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-card p-7 pop">
              <h3 className="text-xl font-bold text-primary">↻ What we rethought</h3>
              <ul className="mt-4 space-y-2">
                <li>Calendar views shouldn't need a paid plan to plan your week</li><li>Teams aren't companies. Squads are 3–6 classmates</li><li>No admin consoles, SSO or seat math to figure out</li><li>AI as a helper with clear limits, not a credit meter</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Original */}
      <section className="mx-auto max-w-4xl px-5 pt-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-bold pop"><Sparkles className="h-4 w-4" /> Our approach</span>
        <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">Built from market patterns, not copied from competitors.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Before building CampusFlow, we looked at how popular productivity apps set up their free and paid plans. That showed us what people value and what tends to get in the way. Then we started fresh. Our plans, our wording and our design are all original and made for student life.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[["Studied", "common tier patterns"], ["Rethought", "them for students"], ["Created", "an original offer"]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-card p-4 pop"><p className="font-display text-xl font-extrabold text-primary">{a}</p><p className="text-sm text-muted-foreground">{b}</p></div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-4xl font-extrabold md:text-5xl">What students might say</h2>
        <p className="mt-2 text-sm text-muted-foreground">Fictional example quotes for this concept page. Not real customers.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.who} className={`rounded-3xl p-6 pop ${q.bg}`}>
              <blockquote className="font-display text-xl font-bold">“{q.q}”</blockquote>
              <figcaption className="mt-4 text-sm"><span className="font-bold">{q.who}</span><br />{q.meta}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="px-5 pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-accent px-6 py-16 text-center text-accent-foreground pop-lg">
          <h2 className="text-4xl font-extrabold md:text-6xl">This semester, stay ahead.</h2>
          <p className="mx-auto mt-4 max-w-lg text-lg opacity-90">Set up your courses in about five minutes. Free to start, no card needed.</p>
          <a href="#pricing" className={`${btn} mt-8 bg-sun text-ink`}>Start with CampusFlow <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <footer className="border-t-2 py-8 text-center text-sm text-muted-foreground">© 2026 CampusFlow, a fictional product concept.</footer>
    </div>
  );
}
