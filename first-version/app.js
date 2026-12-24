const modules = [
  {
    id: "m1",
    title: "Power and Electricity Basics",
    tagline: "Robots need energy, path, and safety.",
    bigPicture: "From toy car to drone, every robot starts with safe power flow.",
    firstPrinciples:
      "Electricity moves through a closed path. Components control where energy goes.",
    activity: "Build LED on/off with a resistor and explain why resistor is needed.",
    arduinoTask: "Arduino LED + push button toggle.",
    feynmanPrompt: "Explain power flow in one sentence for a 10-year-old.",
    showcase: "LED control -> room indicators -> smart home status lights.",
    parts: ["Arduino Uno x1", "USB cable x1", "LED x2", "220 ohm resistor x2", "Breadboard x1", "Jumper wires x8"],
  },
  {
    id: "m2",
    title: "Input / Output Logic",
    tagline: "Sensors read the world, outputs change the world.",
    bigPicture: "Robots are useful because they sense and react.",
    firstPrinciples:
      "Input gives data, logic decides, output executes. This is the robot loop.",
    activity: "If button pressed then LED on. Predict result before testing.",
    arduinoTask: "Push button + buzzer signal challenge.",
    feynmanPrompt: "What is the difference between input and output?",
    showcase: "Button logic -> elevator panels -> factory control systems.",
    parts: ["Arduino Uno x1", "Push button x1", "Buzzer x1", "LED x1", "Breadboard x1", "Jumper wires x10"],
  },
  {
    id: "m3",
    title: "Sensing Distance and Light",
    tagline: "Robots use sensors to make decisions.",
    bigPicture: "Self-driving and obstacle robots depend on continuous sensing.",
    firstPrinciples:
      "Sensor values are measurements. Logic compares values to thresholds.",
    activity: "Use hand shadow over LDR and predict LED behavior.",
    arduinoTask: "LDR + Sonar + LED reaction logic.",
    feynmanPrompt: "How does a robot know when to stop near an obstacle?",
    showcase: "Sonar sensing -> parking assist -> autonomous navigation.",
    parts: ["Arduino Uno x1", "LDR x1", "10k resistor x1", "Sonar sensor x1", "LED x2", "Breadboard x1", "Jumper wires x15"],
  },
  {
    id: "m4",
    title: "Actuation and Motion",
    tagline: "A robot acts by moving or signaling.",
    bigPicture: "Action turns decisions into visible behavior.",
    firstPrinciples:
      "Actuators convert electrical signals into movement, light, or sound.",
    activity: "Servo angle control with distance trigger.",
    arduinoTask: "Sonar-controlled servo gate.",
    feynmanPrompt: "Why does a servo need both power and control signal?",
    showcase: "Servo action -> robotic arm joints -> industrial pick-and-place.",
    parts: ["Arduino Uno x1", "SG90 servo x1", "Sonar sensor x1", "LED x1", "Breadboard x1", "Jumper wires x12"],
  },
  {
    id: "m5",
    title: "Control, Debugging, and Safety",
    tagline: "Great builders test, debug, and stay safe.",
    bigPicture: "Most robotics progress comes from smart troubleshooting.",
    firstPrinciples:
      "Observe signal, isolate issue, test one change at a time, then verify.",
    activity: "Find and fix 3 planted wiring/code logic mistakes.",
    arduinoTask: "Mini smart trash can flow with fail-case tests.",
    feynmanPrompt: "How do you debug without guessing randomly?",
    showcase: "Debug habits -> reliable robots -> competition readiness.",
    parts: ["Arduino Uno x1", "Sonar sensor x1", "Servo x1", "Buzzer x1", "LCD 16x2 I2C x1", "Jumper wires x20"],
  },
];

const studentsSeed = [
  "Volt", "Amp", "Ohm", "Watt", "Farad", "Hertz", "Joule", "Kelvin"
].map((name, index) => ({
  id: `s${index + 1}`,
  name,
  xp: 0,
  level: 1,
  streak: 0,
  badges: [],
  progress: {},
}));

const state = loadState();

const quests = [
  { id: "q1", title: "Complete all 5 modules", xp: 200 },
  { id: "q2", title: "Give 3 strong teach-backs", xp: 100 },
  { id: "q3", title: "Score curiosity 4+ in 4 checkpoints", xp: 120 },
  { id: "q4", title: "Finish one sensor + one motion demo", xp: 90 },
];

function loadState() {
  const saved = localStorage.getItem("robot-class-first-version");
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    mode: "live",
    selectedModule: modules[0].id,
    students: studentsSeed,
    checkpoints: [],
  };
}

function saveState() {
  localStorage.setItem("robot-class-first-version", JSON.stringify(state));
}

function getModuleById(id) {
  return modules.find((m) => m.id === id) || modules[0];
}

function renderMode() {
  const el = document.getElementById("deliveryMode");
  el.value = state.mode;
  const modeHint = document.getElementById("modeHint");
  const hintMap = {
    live: "Live mode: use demos first, then pair-work hands-on tasks.",
    self: "Self-paced: use micro-goals and auto-checkpoints every 15 minutes.",
    homework: "Homework mode: focus on recap + one mini build + teach-back note.",
  };
  modeHint.textContent = hintMap[state.mode];
  el.onchange = () => {
    state.mode = el.value;
    saveState();
    renderMode();
    renderPlanner();
  };
}

function renderQuests() {
  const el = document.getElementById("quests");
  el.innerHTML = "";
  quests.forEach((q) => {
    const div = document.createElement("div");
    div.className = "planner-item";
    div.innerHTML = `<strong>${q.title}</strong><br><small>Reward: ${q.xp} XP</small>`;
    el.appendChild(div);
  });
}

function renderModules() {
  const list = document.getElementById("moduleList");
  list.innerHTML = "";
  const tpl = document.getElementById("moduleTemplate");
  modules.forEach((module) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.querySelector("h3").textContent = module.title;
    node.querySelector(".tagline").textContent = module.tagline;
    node.querySelector(".mini").textContent = module.bigPicture;
    node.querySelector("button").onclick = () => {
      state.selectedModule = module.id;
      saveState();
      renderLesson();
      renderInventory();
    };
    list.appendChild(node);
  });
}

function renderLesson() {
  const module = getModuleById(state.selectedModule);
  document.getElementById("lessonTitle").textContent = module.title;
  const content = document.getElementById("lessonContent");
  content.innerHTML = `
    <article><strong>Big Picture:</strong> ${module.bigPicture}</article>
    <article><strong>First Principles:</strong> ${module.firstPrinciples}</article>
    <article><strong>Mini Interactive Activity:</strong> ${module.activity}</article>
    <article><strong>Hands-on Arduino Task:</strong> ${module.arduinoTask}</article>
    <article><strong>Feynman Check:</strong> ${module.feynmanPrompt}</article>
    <article><strong>Small Action -> Big Possibility:</strong> ${module.showcase}</article>
  `;
}

function renderPlanner() {
  const blocks = document.getElementById("plannerBlocks");
  blocks.innerHTML = "";
  const modeBlocks = {
    live: [
      "10 min: Hook demo (inspiring project video + real object).",
      "15 min: First-principles explanation using simple analogies.",
      "25 min: Guided hands-on Arduino build.",
      "15 min: Pair debugging challenge.",
      "10 min: Teach-back reflections + rewards.",
    ],
    self: [
      "5 min: Mission briefing + module quest goals.",
      "20 min: Interactive activity with checkpoints.",
      "20 min: Arduino implementation and testing.",
      "15 min: Reflection and extension challenge.",
      "5 min: Badge awards and next mission unlock.",
    ],
    homework: [
      "10 min: Recap notes from class fundamentals.",
      "20 min: One mini build at home/revision lab.",
      "10 min: Debug checklist run.",
      "10 min: Feynman explanation submission.",
      "5 min: Bonus curiosity question.",
    ],
  };
  modeBlocks[state.mode].forEach((text) => {
    const item = document.createElement("div");
    item.className = "planner-item";
    item.textContent = text;
    blocks.appendChild(item);
  });
}

function renderInventory() {
  const module = getModuleById(state.selectedModule);
  const list = document.getElementById("inventoryList");
  list.innerHTML = "";
  module.parts.forEach((part) => {
    const item = document.createElement("label");
    item.className = "inventory-item";
    item.innerHTML = `<input type="checkbox" /> ${part}`;
    list.appendChild(item);
  });
}

function levelFromXp(xp) {
  return Math.floor(xp / 120) + 1;
}

function refreshDashboard() {
  const totalStudents = state.students.length;
  const completions = state.checkpoints.filter((c) => c.completion >= 100).length;
  const avgCuriosity = state.checkpoints.length
    ? (state.checkpoints.reduce((a, b) => a + b.curiosity, 0) / state.checkpoints.length).toFixed(1)
    : 0;
  const avgTeachback = state.checkpoints.length
    ? (state.checkpoints.reduce((a, b) => a + b.teachback, 0) / state.checkpoints.length).toFixed(1)
    : 0;
  document.getElementById("totalStudents").textContent = totalStudents;
  document.getElementById("completedModules").textContent = completions;
  document.getElementById("avgCuriosity").textContent = avgCuriosity;
  document.getElementById("avgTeachback").textContent = avgTeachback;
}

function computeBadges(student) {
  const badges = new Set(student.badges);
  if (student.xp >= 120) badges.add("Explorer");
  if (student.xp >= 300) badges.add("Builder");
  if (student.xp >= 500) badges.add("Inventor");
  if (student.streak >= 3) badges.add("Consistency Star");
  const teachbackHigh = state.checkpoints.filter((c) => c.studentId === student.id && c.teachback >= 4).length;
  if (teachbackHigh >= 3) badges.add("Feynman Voice");
  student.badges = Array.from(badges);
}

function renderStudents() {
  const list = document.getElementById("studentList");
  list.innerHTML = "";
  const tpl = document.getElementById("studentTemplate");
  state.students.forEach((student) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.querySelector("h3").textContent = student.name;
    node.querySelector(".level").textContent = `Level ${student.level}`;
    node.querySelector(".xp").textContent = `XP: ${student.xp} | Streak: ${student.streak}`;

    const badgeRow = node.querySelector(".badge-row");
    computeBadges(student);
    if (!student.badges.length) {
      const blank = document.createElement("span");
      blank.className = "badge";
      blank.textContent = "No badges yet";
      badgeRow.appendChild(blank);
    } else {
      student.badges.forEach((badge) => {
        const tag = document.createElement("span");
        tag.className = "badge";
        tag.textContent = badge;
        badgeRow.appendChild(tag);
      });
    }

    const moduleSelect = node.querySelector(".module-select");
    modules.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = m.title;
      moduleSelect.appendChild(opt);
    });
    moduleSelect.value = state.selectedModule;

    const completion = node.querySelector(".completion");
    completion.value = student.progress[state.selectedModule]?.completion || 0;
    const curiosity = node.querySelector(".curiosity");
    curiosity.value = student.progress[state.selectedModule]?.curiosity || 3;
    const teachback = node.querySelector(".teachback");
    teachback.value = student.progress[state.selectedModule]?.teachback || 3;
    const reflection = node.querySelector(".reflection");
    reflection.value = student.progress[state.selectedModule]?.reflection || "";

    node.querySelector(".save-progress").onclick = () => {
      const moduleId = moduleSelect.value;
      const entry = {
        completion: Number(completion.value),
        curiosity: Number(curiosity.value),
        teachback: Number(teachback.value),
        reflection: reflection.value.trim(),
      };
      student.progress[moduleId] = entry;
      const gainedXp = Math.round(entry.completion / 10) + entry.curiosity * 4 + entry.teachback * 4;
      student.xp += gainedXp;
      student.level = levelFromXp(student.xp);
      student.streak += 1;
      state.checkpoints.push({
        studentId: student.id,
        moduleId,
        ...entry,
        at: new Date().toISOString(),
      });
      saveState();
      renderStudents();
      refreshDashboard();
    };

    list.appendChild(node);
  });
}

function renderSimulator() {
  const sensor = document.getElementById("simSensor");
  const condition = document.getElementById("simCondition");
  const actuator = document.getElementById("simActuator");

  ["Button", "LDR", "Sonar", "PIR"].forEach((s) => {
    const option = document.createElement("option");
    option.value = s;
    option.textContent = s;
    sensor.appendChild(option);
  });
  ["> threshold", "< threshold", "== trigger"].forEach((c) => {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    condition.appendChild(option);
  });
  ["LED", "Buzzer", "Servo", "LCD Message"].forEach((a) => {
    const option = document.createElement("option");
    option.value = a;
    option.textContent = a;
    actuator.appendChild(option);
  });

  document.getElementById("runSim").onclick = () => {
    const text = `If ${sensor.value} is ${condition.value}, then ${actuator.value} activates. Ask students to predict: what exact signal value should trigger this action?`;
    document.getElementById("simResult").textContent = text;
  };
}

function init() {
  renderMode();
  renderQuests();
  renderModules();
  renderLesson();
  renderPlanner();
  renderInventory();
  renderStudents();
  renderSimulator();
  refreshDashboard();
}

init();
