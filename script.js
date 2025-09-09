/* ---------- App Shell Navigation ---------- */
const pages = ["landing","welcome","quiz","results"];
function goTo(id){
  pages.forEach(p => document.getElementById(p).classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Quiz Data (20 Questions) ---------- */
/* Archetypes: Visionary, Builder, Hustler, Specialist, Investor */

const Q = [
  { t:"When facing a new problem, what’s your first instinct?",
    o:[["Brainstorm bold possibilities","Visionary"],["Start building a scrappy solution","Builder"],["Pitch the idea to get interest fast","Hustler"],["Research deeply to find expert methods","Specialist"]] },
  { t:"Which activity energizes you most?",
    o:[["Shaping a disruptive vision","Visionary"],["Designing systems & processes","Builder"],["Selling & networking","Hustler"],["Diving into technical details","Specialist"]] },
  { t:"Your approach to risk is…",
    o:[["Risk as fuel for change","Visionary"],["Managed with clear execution plans","Builder"],["Calculated but aggressive when needed","Investor"],["Minimize by relying on expertise","Specialist"]] },
  { t:"How do you prefer to validate ideas?",
    o:[["Story + prototype to inspire","Visionary"],["MVP + user feedback loops","Builder"],["Pre-sell or run a demand test","Hustler"],["Benchmark with data & literature","Specialist"]] },
  { t:"Your edge in a team is…",
    o:[["Seeing what others miss","Visionary"],["Shipping reliably","Builder"],["Persuading & rallying people","Hustler"],["Technical mastery","Specialist"]] },
  { t:"Which metric do you watch first?",
    o:[["Long-term impact & adoption","Visionary"],["Activation & delivery speed","Builder"],["Revenue & conversion rate","Hustler"],["Quality & accuracy","Specialist"]] },
  { t:"If you had $5,000 today, you would…",
    o:[["Create a brand & vision video","Visionary"],["Hire freelancers to build v1","Builder"],["Run paid tests to close sales","Hustler"],["Buy tools/courses to upskill","Specialist"]] },
  { t:"A perfect workday looks like…",
    o:[["Strategizing and inspiring","Visionary"],["Improving operations","Builder"],["Meeting partners & clients","Hustler"],["Deep focus, solving hard problems","Specialist"]] },
  { t:"What slows you down most?",
    o:[["Details & admin work","Visionary"],["Endless ideation w/o action","Builder"],["Complex analysis with no pitch","Hustler"],["Ambiguous, fuzzy goals","Specialist"]] },
  { t:"What do people praise you for?",
    o:[["Creativity & storytelling","Visionary"],["Getting things done","Builder"],["Charisma & resilience","Hustler"],["Precision & depth","Specialist"]] },
  { t:"Investment mindset:",
    o:[["Back big ideas early","Visionary"],["Reinvest into operations","Builder"],["Bet on traction & momentum","Hustler"],["Diversify/optimize risk-return","Investor"]] },
  { t:"Preferred growth playbook:",
    o:[["Product-led innovation","Visionary"],["Process & scale efficiency","Builder"],["Outbound & partnerships","Hustler"],["Data-driven optimization","Investor"]] },
  { t:"In negotiations, you…",
    o:[["Frame the vision & impact","Visionary"],["Lean on execution credibility","Builder"],["Drive the close confidently","Hustler"],["Model scenarios & tradeoffs","Investor"]] },
  { t:"Your learning style:",
    o:[["Try, iterate, imagine","Visionary"],["Build, test, systemize","Builder"],["Pitch, handle objections","Hustler"],["Read, analyze, specialize","Specialist"]] },
  { t:"Your leadership style:",
    o:[["Inspire & empower","Visionary"],["Organize & operationalize","Builder"],["Coach for performance","Hustler"],["Mentor with expertise","Specialist"]] },
  { t:"When markets shift, you…",
    o:[["Recast the strategy boldly","Visionary"],["Reconfigure processes fast","Builder"],["Seize new sales angles","Hustler"],["Hedge & rebalance exposure","Investor"]] },
  { t:"Which role sounds most fun today?",
    o:[["Creative director / product visionary","Visionary"],["COO / head of ops","Builder"],["Head of growth / BD","Hustler"],["CTO / specialist consultant","Specialist"]] },
  { t:"You’d rather be known for…",
    o:[["Changing how people live","Visionary"],["Building a machine that works","Builder"],["Making markets move","Hustler"],["Being the go-to expert","Specialist"]] },
  { t:"Your blind spot tends to be…",
    o:[["Follow-through & details","Visionary"],["Over-optimizing before scaling demand","Builder"],["Overpromising / burn-out risk","Hustler"],["Analysis paralysis","Specialist"]] },
  { t:"Biggest driver of satisfaction:",
    o:[["Shaping the future","Visionary"],["Operational excellence","Builder"],["Winning deals","Hustler"],["Mastery & rigor","Specialist"]] },
];

/* ---------- State ---------- */
let idx = 0;
const answers = new Array(Q.length).fill(null);
const scores = { Visionary:0, Builder:0, Hustler:0, Specialist:0, Investor:0 };

/* ---------- UI Refs ---------- */
const qText = document.getElementById("questionText");
const optionsEl = document.getElementById("options");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

/* ---------- Start Quiz ---------- */
function startQuiz(){ idx = 0; answers.fill(null); Object.keys(scores).forEach(k => scores[k]=0); goTo("quiz"); renderQ(); }
function renderQ(){
  const q = Q[idx];
  qText.textContent = q.t;
  optionsEl.innerHTML = "";
  q.o.forEach((pair, i)=>{
    const [label, type] = pair;
    const div = document.createElement("button");
    div.className = "option" + (answers[idx]===i ? " active" : "");
    div.textContent = label;
    div.onclick = () => { answers[idx] = i; renderQ(); };
    div.setAttribute("data-type", type);
    optionsEl.appendChild(div);
  });
  progressText.textContent = `Question ${idx+1} of ${Q.length}`;
  progressBar.style.width = `${((idx)/Q.length)*100}%`;
  backBtn.style.visibility = idx === 0 ? "hidden" : "visible";
  nextBtn.textContent = idx === Q.length-1 ? "Finish" : "Next";
}
function nextQ(){
  if(answers[idx] == null){ alert("Please choose an option to continue."); return; }
  if(idx < Q.length-1){ idx++; renderQ(); }
  else { finishQuiz(); }
}
function prevQ(){ if(idx>0){ idx--; renderQ(); }}

/* ---------- Results & Profile ---------- */
const archetypeProfiles = {
  Visionary: {
    title: "The Visionary 🌍",
    strengths: [
      "Sees patterns, trends, and possibilities early.",
      "Inspires teams and attracts collaborators.",
      "Comfortable with ambiguity and big bets."
    ],
    blindspots: [
      "Can skip details and follow-through.",
      "May pivot too often without data.",
      "Needs operators to ground execution."
    ],
    encouragement: "Your ability to imagine and rally others is rare—pair it with disciplined experiments.",
    paths: ["Tech product startup (product-led)", "Creative studio / agency", "Social impact venture", "Platform/community play"]
  },
  Builder: {
    title: "The Builder 🛠️",
    strengths: [
      "Turns ideas into repeatable systems.",
      "Reliable delivery and operational clarity.",
      "Great at MVPs and iteration cycles."
    ],
    blindspots: [
      "May over-optimize before demand proves out.",
      "Can prefer process over storytelling.",
      "Needs visionary inputs for differentiation."
    ],
    encouragement: "Your execution engine is gold—attach it to validated demand and you’ll scale sustainably.",
    paths: ["Operations-heavy SaaS", "D2C brand with lean ops", "Service business with playbooks", "Marketplace with operational edge"]
  },
  Hustler: {
    title: "The Hustler ⚡",
    strengths: [
      "Sales instinct, resilience, and momentum.",
      "Excellent at partnerships and closing deals.",
      "Learns from the market in real time."
    ],
    blindspots: [
      "Risk of overpromising / burnout.",
      "May underinvest in product/process.",
      "Needs structure for compounding growth."
    ],
    encouragement: "Channel your drive into repeatable growth systems—your momentum will compound.",
    paths: ["Agency or growth consultancy", "B2B lead-gen/productized service", "Affiliate/media commerce", "Community + cohort programs"]
  },
  Specialist: {
    title: "The Specialist 🧪",
    strengths: [
      "Depth, rigor, and technical mastery.",
      "Trust builder—credibility with complex work.",
      "Excellent at quality and precision."
    ],
    blindspots: [
      "Analysis paralysis and slow launches.",
      "May avoid sales/storytelling.",
      "Needs market signals early."
    ],
    encouragement: "Ship smaller, sooner—your credibility grows fastest with visible value.",
    paths: ["Expert consultancy / boutique firm", "Technical SaaS / tools", "Education & expert products", "Compliance/quality services"]
  },
  Investor: {
    title: "The Investor ♟️",
    strengths: [
      "Systems thinking and portfolio logic.",
      "Understands risk-adjusted return.",
      "Disciplined decision frameworks."
    ],
    blindspots: [
      "Can stay too abstract or detached.",
      "Analysis can delay action.",
      "Needs operators/experts for depth."
    ],
    encouragement: "Pick a thesis and place small, fast bets—then double down with clear metrics.",
    paths: ["Micro-acquisitions/website flips", "Angel syndicate or scout", "HoldCo for small businesses", "Asset-backed digital products"]
  }
};

function finishQuiz(){
  // tally
  Object.keys(scores).forEach(k => scores[k]=0);
  answers.forEach((choiceIdx, qIdx)=>{
    const type = Q[qIdx].o[choiceIdx][1];
    scores[type] = (scores[type]||0)+1;
  });
  // winner (break ties by order preference Visionary>Builder>Hustler>Specialist>Investor)
  const order = ["Visionary","Builder","Hustler","Specialist","Investor"];
  let winner = order[0], best = -1;
  order.forEach(t => { if((scores[t]||0) > best){ best = scores[t]; winner = t; } });

  renderResults(winner);
  goTo("results");
}

function renderResults(arch){
  const prof = archetypeProfiles[arch];
  document.getElementById("archetypeTitle").textContent = `${prof.title} — (${scores[arch]} of ${Q.length} signals)`;

  const read = `
    <p><strong>Strengths:</strong> ${prof.strengths.join(" • ")}</p>
    <p><strong>Blind Spots:</strong> ${prof.blindspots.join(" • ")}</p>
    <p><strong>Coach’s Note:</strong> ${prof.encouragement}</p>
  `;
  document.getElementById("profileRead").innerHTML = read;

  // Paths
  const pathsWrap = document.getElementById("paths");
  pathsWrap.innerHTML = "";
  prof.paths.forEach(p => {
    const div = document.createElement("div");
    div.className = "path-item";
    div.textContent = `• ${p}`;
    pathsWrap.appendChild(div);
  });

  // Selector
  const sel = document.getElementById("pathwaySelect");
  sel.innerHTML = "";
  prof.paths.forEach((p,i)=>{
    const opt = document.createElement("option");
    opt.value = p; opt.textContent = p;
    if(i===0) opt.selected = true;
    sel.appendChild(opt);
  });

  // clear roadmap
  document.getElementById("roadmap").innerHTML = "";
}

/* ---------- Roadmap Generator (6 months) ---------- */
function generateRoadmap(){
  const sel = document.getElementById("pathwaySelect");
  const chosen = sel.value;
  if(!chosen) return;

  // detect archetype from current title
  const archTitle = document.getElementById("archetypeTitle").textContent;
  const arch = Object.keys(archetypeProfiles).find(k => archTitle.startsWith(archetypeProfiles[k].title));

  const roadmap = buildRoadmap(chosen, arch);
  const box = document.getElementById("roadmap");
  box.innerHTML = `<h3>6-Month Roadmap: ${chosen}</h3>`;
  roadmap.forEach((m, i)=>{
    const div = document.createElement("div");
    div.className = "month";
    div.innerHTML = `
      <h4>Month ${i+1}: ${m.milestone}</h4>
      <p><strong>Actions:</strong> ${m.actions.join(" • ")}</p>
      <p><strong>Learning:</strong> ${m.learning.join(" • ")}</p>
      <p><strong>Success Metrics:</strong> ${m.metrics.join(" • ")}</p>
    `;
    box.appendChild(div);
  });
}

/* Template generator with light tailoring by pathway + archetype */
function buildRoadmap(path, arch){
  const base = [
    { milestone:"Clarity & Research",
      actions:["Define thesis/offer","Interview 10 ICPs","Competitive scan","Draft lean plan"],
      learning:["ICP pains & language","Market size & channels"],
      metrics:["10 interviews","Problem-solution fit notes"]},
    { milestone:"MVP / Prototype",
      actions:["Craft value proposition","Build MVP or service SOP","Set up landing + analytics"],
      learning:["MVP tooling / SOP design","Baseline analytics"],
      metrics:["MVP live","First 50 visitors / 5 demos"]},
    { milestone:"First Traction",
      actions:["Run 2–3 channels","Pilot with early users","Tighten onboarding"],
      learning:["Channel–offer fit","Onboarding friction"],
      metrics:["5–10 paying users or LOIs","Activation >30%"]},
    { milestone:"Optimize & Systemize",
      actions:["Create repeatable playbooks","Automate manual steps","Improve retention"],
      learning:["Ops automation","Lifecycle tactics"],
      metrics:["Retention M1 >50%","Gross margin trend +"]},
    { milestone:"Scale Tests",
      actions:["Test paid growth / partnerships","Expand features/services","Refine pricing"],
      learning:["Unit economics","Partner agreements"],
      metrics:["CAC/LTV clarity","Partnership pipeline (3+)"]},
    { milestone:"Capital & Scale Plan",
      actions:["Document learnings","Decide: bootstrap vs. raise","Set 12-mo targets & hiring plan"],
      learning:["Finance options","Org design basics"],
      metrics:["Runway plan","Committed customers (20+)"]
    }
  ];

  // Tailor per pathway
  const tune = (monthIdx, updates) => Object.assign(base[monthIdx], updates);

  if(path.includes("Tech product") || path.includes("SaaS") || path.includes("Technical")){
    tune(1,{ actions:["Define core user story","Build clickable prototype or v0.1","Set up telemetry"],
             learning:["UX flows","Event tracking"], metrics:["Prototype tested by 10 users"]});
    tune(2,{ actions:["Beta with 10–20 users","Fix critical bugs","Add must-have features"]});
  }
  if(path.includes("agency") || path.includes("consult") || path.includes("service")){
    tune(1,{ actions:["Define productized offer","Create case-style samples","Onboard proposal template"]});
    tune(2,{ actions:["Cold outreach / referrals","Pilot with 3 clients","Refine scope & SLAs"], metrics:["$2–5k MRR potential"]});
  }
  if(path.includes("D2C") || path.includes("brand")){
    tune(1,{ actions:["Source suppliers","Mock brand identity","Landing with waitlist"]});
    tune(2,{ actions:["Small batch test","UGC content sprint","Fulfillment SOP"], metrics:["Preorders (25+)"]});
  }
  if(path.includes("Marketplace")){
    tune(0,{ actions:["Map two-sided ICPs","Interview both sides","Pick narrow wedge"]});
    tune(2,{ actions:["Onboard supply first","Guarantee early demand","Solve cold start"], metrics:["10 supply • 20 demand"]});
  }
  if(path.includes("Angel") || path.includes("syndicate") || path.includes("HoldCo") || path.includes("acquisition") || path.includes("flips")){
    tune(0,{ actions:["Define investment thesis","Deal flow sources","Diligence checklist"],
             learning:["Valuation basics","Risk/return"], metrics:["50 deals reviewed"]});
    tune(2,{ actions:["Run micro-checks","Place 1–2 small bets / LOIs"], metrics:["1–2 transactions underway"]});
  }

  // Light tailoring by archetype emphasis
  switch(arch){
    case "Visionary":
      base[0].actions.push("Draft narrative memo & vision deck");
      base[2].actions.push("Story-led launch & community beta");
      break;
    case "Builder":
      base[1].actions.push("Design ops checklist & SOPs");
      base[3].actions.push("Automate top 2 bottlenecks");
      break;
    case "Hustler":
      base[2].actions.push("Daily outreach cadence (20/day)");
      base[4].actions.push("Partnership pipeline & co-marketing");
      break;
    case "Specialist":
      base[0].actions.push("Publish expert point-of-view note");
      base[1].learning.push("Packaging expertise into offers");
      break;
    case "Investor":
      base[0].actions.push("Risk matrix & guardrails");
      base[5].actions.push("Portfolio allocation & rebalance rules");
      break;
  }
  return base;
}

/* ---------- Public Helpers ---------- */
window.goTo = goTo;
window.startQuiz = startQuiz;
window.nextQ = nextQ;
window.prevQ = prevQ;
window.generateRoadmap = generateRoadmap;