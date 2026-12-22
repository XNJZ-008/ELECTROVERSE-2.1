
import { useState } from "react";
import "./App.css";
import Tutor from "./Tutor";
import Circuitlab from "./Circuitlab";

const navigation = [
  { id: "home", icon: "⌂", label: "Dashboard" },
  { id: "simulator", icon: "⌘", label: "Circuit Lab" },
  { id: "analyzer", icon: "◈", label: "Circuit Analyzer" },
  { id: "tutor", icon: "✧", label: "AI Tutor" },
  { id: "components", icon: "▦", label: "Components" },
  { id: "viva", icon: "◎", label: "Viva Practice" },
  { id: "quiz", icon: "▤", label: "Quiz Zone" },
];

const componentGroups = [
  {
    title: "PASSIVE COMPONENTS",
    items: ["Resistor", "Potentiometer", "Capacitor", "Inductor", "Transformer", "Thermistor", "LDR"],
  },
  {
    title: "SEMICONDUCTORS",
    items: ["Diode", "Zener Diode", "LED", "Photodiode", "NPN Transistor", "PNP Transistor", "MOSFET"],
  },
  {
    title: "CONTROL & POWER",
    items: ["Switch", "Relay", "Fuse", "SCR", "TRIAC", "Voltage Regulator"],
  },
];

const vivaQuestions = [
  {
    q: "What is the function of a resistor?",
    a: "A resistor limits or controls the flow of electric current in a circuit.",
  },
  {
    q: "What is the SI unit of capacitance?",
    a: "Farad (F).",
  },
  {
    q: "What is the function of a diode?",
    a: "A diode allows current to flow primarily in one direction.",
  },
  {
    q: "What is the difference between AC and DC?",
    a: "AC periodically changes direction, while DC flows in one direction.",
  },
  {
    q: "What is the purpose of a transistor?",
    a: "A transistor can act as an electronic switch or amplifier.",
  },
];

const quizQuestions = [
  {
    q: "Which component stores energy in an electric field?",
    options: ["Resistor", "Capacitor", "Inductor", "Diode"],
    answer: 1,
    explanation: "A capacitor stores energy in the electric field between its plates.",
  },
  {
    q: "What is the SI unit of resistance?",
    options: ["Volt", "Ampere", "Ohm", "Farad"],
    answer: 2,
    explanation: "Electrical resistance is measured in ohms (Ω).",
  },
  {
    q: "Which device is commonly used for rectification?",
    options: ["Diode", "Resistor", "Capacitor", "Transformer"],
    answer: 0,
    explanation: "Diodes allow current to pass mainly in one direction, making rectification possible.",
  },
  {
    q: "Which transistor terminal controls the collector current in a BJT?",
    options: ["Emitter", "Collector", "Base", "Substrate"],
    answer: 2,
    explanation: "The base current controls the collector current in a BJT.",
  },
];

function Dashboard({ setPage }) {
  return (
    <div className="dashboard-page">
      <div className="hero-panel">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> ELECTRONICS LEARNING ENVIRONMENT</div>
          <h1>BUILD. <span>SIMULATE.</span><br />UNDERSTAND.</h1>
          <p>
            Explore electronics through interactive simulations,
            intelligent learning tools and practical circuit experiments.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setPage("simulator")}>
              OPEN CIRCUIT LAB <span>↗</span>
            </button>
            <button className="secondary-btn" onClick={() => setPage("tutor")}>
              EXPLORE AI TUTOR
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="orbital orbital-three" />
          <div className="hero-core">EV<span>+</span></div>
          <div className="orbit-label label-one">ELECTRONICS</div>
          <div className="orbit-label label-two">INTELLIGENCE</div>
          <div className="orbit-label label-three">SIMULATION</div>
        </div>
        <div className="hero-index">EV / 02</div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h2>Explore the platform</h2>
        </div>
        <span className="section-count">07 MODULES</span>
      </div>

      <div className="module-grid">
        {[
          { id: "simulator", number: "01", title: "Circuit Lab", desc: "Build and explore electronic circuits.", icon: "⌘" },
          { id: "tutor", number: "02", title: "AI Tutor", desc: "Learn concepts with your AI assistant.", icon: "✧" },
          { id: "analyzer", number: "03", title: "Circuit Analyzer", desc: "Explore circuit values and calculations.", icon: "◈" },
          { id: "components", number: "04", title: "Components", desc: "Discover electronic components.", icon: "▦" },
          { id: "viva", number: "05", title: "Viva Practice", desc: "Prepare for electronics viva questions.", icon: "◎" },
          { id: "quiz", number: "06", title: "Quiz Zone", desc: "Test your electronics knowledge.", icon: "▤" },
        ].map((item) => (
          <button className="module-card" key={item.id} onClick={() => setPage(item.id)}>
            <div className="module-top">
              <span className="module-number">{item.number} / MODULE</span>
              <span className="module-icon">{item.icon}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <div className="module-bottom">
              <span>OPEN MODULE</span>
              <span className="module-arrow">↗</span>
            </div>
          </button>
        ))}
      </div>

      <div className="dashboard-bottom">
        <div className="info-strip">
          <span className="info-icon">✦</span>
          <div>
            <strong>LEARN ELECTRONICS DIFFERENTLY</strong>
            <p>One platform for exploring, learning and experimenting with electronics.</p>
          </div>
        </div>
        <div className="version-card">
          <span>PLATFORM VERSION</span>
          <strong>2.0 <i>STABLE</i></strong>
        </div>
      </div>
    </div>
  );
}

function Analyzer() {
  const [voltage, setVoltage] = useState("9");
  const [resistance, setResistance] = useState("330");
  

  const v = Number(voltage);
  const r = Number(resistance);
  const valid = voltage !== "" && resistance !== "" && Number.isFinite(v) && Number.isFinite(r) && r > 0 && v >= 0;

  const current = valid ? v / r : 0;
  const power = valid ? (v * v) / r : 0;

  return (
    <div className="content-page">
      <div className="page-heading">
        <span className="eyebrow">ANALYSIS MODULE / 03</span>
        <h1>Circuit <span>Analyzer</span></h1>
        <p>Calculate basic electrical quantities using Ohm's law.</p>
      </div>

      <div className="analyzer-layout">
        <div className="panel analyzer-inputs">
          <div className="panel-heading">
            <span>01 / INPUT PARAMETERS</span>
            <span className="panel-symbol">◈</span>
          </div>
          <label>SUPPLY VOLTAGE (V)</label>
          <input type="number" min="0" value={voltage} onChange={(e) => setVoltage(e.target.value)} />
          <label>RESISTANCE (Ω)</label>
          <input type="number" min="0.001" value={resistance} onChange={(e) => setResistance(e.target.value)} />
          <div className="formula-box">
            <span>OHM'S LAW</span>
            <strong>V = I × R</strong>
          </div>
          <p className="muted-note">Enter a voltage and a positive resistance to calculate the results.</p>
        </div>

        <div className="panel analyzer-results">
          <div className="panel-heading">
            <span>02 / CALCULATED OUTPUT</span>
            <span className="live-tag">LIVE CALCULATION</span>
          </div>
          {valid ? (
            <div className="result-grid">
              <div className="result-box">
                <span>CURRENT</span>
                <strong>{(current * 1000).toFixed(3)} <small>mA</small></strong>
                <p>I = V / R</p>
              </div>
              <div className="result-box">
                <span>POWER</span>
                <strong>{power.toFixed(4)} <small>W</small></strong>
                <p>P = V² / R</p>
              </div>
              <div className="result-box">
                <span>VOLTAGE</span>
                <strong>{v.toFixed(2)} <small>V</small></strong>
                <p>Input value</p>
              </div>
              <div className="result-box">
                <span>RESISTANCE</span>
                <strong>{r.toFixed(2)} <small>Ω</small></strong>
                <p>Input value</p>
              </div>
            </div>
          ) : (
            <div className="empty-state">Enter valid values to see calculations.</div>
          )}
        </div>
      </div>
      <div className="notice-panel">
        <strong>SIMULATION NOTE</strong>
        <p>These are ideal Ohm's law calculations. They do not model a complete physical circuit or component tolerances.</p>
      </div>
    </div>
  );
}

function Components() {
  const [search, setSearch] = useState("");
  const filtered = componentGroups.map((group) => ({
    ...group,
    items: group.items.filter((item) => item.toLowerCase().includes(search.toLowerCase())),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="content-page">
      <div className="page-heading">
        <span className="eyebrow">REFERENCE LIBRARY / 04</span>
        <h1>Electronic <span>Components</span></h1>
        <p>Browse commonly used components and their categories.</p>
      </div>
      <input className="search-input" placeholder="Search components..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="component-groups">
        {filtered.map((group) => (
          <div className="panel component-group" key={group.title}>
            <div className="panel-heading"><span>{group.title}</span><span>{group.items.length} ITEMS</span></div>
            <div className="component-chip-grid">
              {group.items.map((item) => <div className="component-chip" key={item}><span>◇</span>{item}</div>)}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="empty-state">No matching components found.</div>}
      </div>
    </div>
  );
}

function Viva() {
  const [revealed, setRevealed] = useState({});
  return (
    <div className="content-page">
      <div className="page-heading">
        <span className="eyebrow">PRACTICE MODULE / 05</span>
        <h1>Viva <span>Practice</span></h1>
        <p>Review essential electronics questions and answers.</p>
      </div>
      <div className="question-list">
        {vivaQuestions.map((item, index) => (
          <div className="panel question-card" key={item.q}>
            <div className="question-number">QUESTION {String(index + 1).padStart(2, "0")}</div>
            <h3>{item.q}</h3>
            {revealed[index] && <p className="answer-text">{item.a}</p>}
            <button className="text-action" onClick={() => setRevealed((old) => ({ ...old, [index]: !old[index] }))}>
              {revealed[index] ? "HIDE ANSWER ↑" : "REVEAL ANSWER ↓"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Quiz() {
  const [question, setQuestion] = useState(0);
  const [selected, setSelected] = useState({});
  const [finished, setFinished] = useState(false);
  const current = quizQuestions[question];
  const score = quizQuestions.reduce((total, item, index) => total + (selected[index] === item.answer ? 1 : 0), 0);

  function restart() {
    setQuestion(0);
    setSelected({});
    setFinished(false);
  }

  return (
    <div className="content-page">
      <div className="page-heading">
        <span className="eyebrow">KNOWLEDGE CHECK / 06</span>
        <h1>Quiz <span>Zone</span></h1>
        <p>Test your understanding of basic electronics.</p>
      </div>
      <div className="panel quiz-panel">
        {finished ? (
          <div className="quiz-finished">
            <span className="eyebrow">QUIZ COMPLETED</span>
            <h2>{score} / {quizQuestions.length}</h2>
            <p>You answered {score} questions correctly.</p>
            <button className="primary-btn" onClick={restart}>TRY AGAIN ↻</button>
          </div>
        ) : (
          <>
            <div className="quiz-progress"><span>QUESTION {question + 1} / {quizQuestions.length}</span><span>{Math.round(((question + 1) / quizQuestions.length) * 100)}%</span></div>
            <div className="progress-track"><div style={{ width: `${((question + 1) / quizQuestions.length) * 100}%` }} /></div>
            <h2 className="quiz-question">{current.q}</h2>
            <div className="quiz-options">
              {current.options.map((option, index) => (
                <button key={option} className={`quiz-option ${selected[question] === index ? "chosen" : ""}`} onClick={() => setSelected((old) => ({ ...old, [question]: index }))}>
                  <span>{String.fromCharCode(65 + index)}</span>{option}
                </button>
              ))}
            </div>
            {selected[question] !== undefined && (
              <div className={`quiz-explanation ${selected[question] === current.answer ? "correct" : "incorrect"}`}>
                {selected[question] === current.answer ? "Correct answer." : "Not quite."} {current.explanation}
              </div>
            )}
            <div className="quiz-navigation">
              <button className="secondary-btn" disabled={question === 0} onClick={() => setQuestion((q) => q - 1)}>← PREVIOUS</button>
              <button className="primary-btn" disabled={selected[question] === undefined} onClick={() => question === quizQuestions.length - 1 ? setFinished(true) : setQuestion((q) => q + 1)}>
                {question === quizQuestions.length - 1 ? "FINISH QUIZ" : "NEXT QUESTION →"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pageTitles = {
    home: "Dashboard",
    simulator: "Circuit Lab",
    analyzer: "Circuit Analyzer",
    tutor: "AI Tutor",
    components: "Components",
    viva: "Viva Practice",
    quiz: "Quiz Zone",
  };

  function navigate(id) {
    setPage(id);
    setSidebarOpen(false);
  }

  function renderPage() {
    switch (page) {
      case "simulator":
        return <Circuitlab />;
      case "tutor":
        return <Tutor />;
      case "analyzer":
        return <Analyzer />;
      case "components":
        return <Components />;
      case "viva":
        return <Viva />;
      case "quiz":
        return <Quiz />;
      default:
        return <Dashboard setPage={navigate} />;
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">E<span>V</span></div>
          <div className="brand-name">ELECTRO<span>VERSE</span><small>ENGINEERING / 2.0</small></div>
        </div>

        <div className="sidebar-label">MAIN WORKSPACE</div>
        <nav className="navigation">
          {navigation.map((item) => (
            <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {page === item.id && <span className="nav-active-mark" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-status"><span className="status-dot" /> SYSTEM ONLINE</div>
          <div className="sidebar-version">ELECTROVERSE 2.0 <span>BUILD / 026</span></div>
        </div>
      </aside>

      {sidebarOpen && <button className="mobile-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen((open) => !open)} aria-label="Toggle navigation">☰</button>
            <div className="breadcrumb">ELECTROVERSE <span>/</span> <strong>{pageTitles[page]}</strong></div>
          </div>
          <div className="topbar-right">
            <span className="topbar-status"><i /> ALL SYSTEMS OPERATIONAL</span>
            <div className="topbar-avatar">EV</div>
          </div>
        </header>

        <div className="page-content">
          {renderPage()}
        </div>

        <footer className="app-footer">
          <span>© 2026 ELECTROVERSE</span>
          <span>DESIGNED FOR THE NEXT GENERATION OF ENGINEERS</span>
          <span>VERSION 2.0.0</span>
        </footer>
      </main>
    </div>
  );
}
