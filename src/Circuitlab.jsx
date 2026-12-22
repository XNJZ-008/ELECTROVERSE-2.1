
import { useMemo, useRef, useState } from "react";
import "./circuitlab.css";

const library = [
  {
    category: "Passive",
    items: [
      ["Resistor", "R", "330 Ω"],
      ["Potentiometer", "P", "10 kΩ"],
      ["Capacitor", "C", "100 µF"],
      ["Ceramic Capacitor", "C", "100 nF"],
      ["Inductor", "L", "10 mH"],
      ["Transformer", "T", "1:1"],
      ["Thermistor", "TH", "10 kΩ"],
      ["LDR", "LDR", "Variable"],
    ],
  },
  {
    category: "Semiconductors",
    items: [
      ["LED", "LED", "Red"],
      ["Diode", "D", "1N4007"],
      ["Zener Diode", "ZD", "5.1 V"],
      ["Schottky Diode", "SD", "Generic"],
      ["Photodiode", "PD", "Generic"],
      ["NPN Transistor", "NPN", "BC547"],
      ["PNP Transistor", "PNP", "BC557"],
      ["MOSFET", "MOS", "N-channel"],
      ["SCR", "SCR", "Generic"],
      ["Bridge Rectifier", "BR", "Generic"],
    ],
  },
  {
    category: "Switches",
    items: [
      ["Switch", "SW", "SPST"],
      ["Push Button", "PB", "Normally open"],
      ["Toggle Switch", "TS", "SPST"],
      ["Relay", "RY", "5 V"],
      ["Fuse", "F", "1 A"],
    ],
  },
  {
    category: "ICs & Control",
    items: [
      ["555 Timer", "555", "Timer IC"],
      ["Op Amp", "OP", "741"],
      ["Comparator", "CMP", "Generic"],
      ["Voltage Regulator", "REG", "7805"],
      ["Logic Gate", "GATE", "AND"],
      ["Microcontroller", "MCU", "Generic"],
      ["ADC", "ADC", "8-bit"],
      ["DAC", "DAC", "8-bit"],
    ],
  },
  {
    category: "Sensors",
    items: [
      ["Temperature Sensor", "TEMP", "Generic"],
      ["Hall Sensor", "HALL", "Generic"],
      ["Crystal Oscillator", "XTAL", "16 MHz"],
    ],
  },
];

const initialParts = [
  { id: 1, name: "Battery", symbol: "BAT", value: "9 V", x: 12, y: 48 },
  { id: 2, name: "Resistor", symbol: "R", value: "330 Ω", x: 35, y: 48 },
  { id: 3, name: "LED", symbol: "LED", value: "Red", x: 59, y: 48 },
  { id: 4, name: "Switch", symbol: "SW", value: "SPST", x: 83, y: 48 },
];

const initialWires = [
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
];

function ComponentSymbol({ symbol, active }) {
  return (
    <div className={`cl-symbol ${active ? "cl-symbol-active" : ""}`}>
      {symbol === "LED" ? (
        <span className="cl-led-symbol">◁</span>
      ) : symbol === "R" ? (
        <span className="cl-resistor-symbol">▱</span>
      ) : symbol === "BAT" ? (
        <span className="cl-battery-symbol">━╋━</span>
      ) : symbol === "SW" ? (
        <span className="cl-switch-symbol">○╱○</span>
      ) : (
        <span>{symbol}</span>
      )}
    </div>
  );
}

export default function Circuitlab() {
  const [parts, setParts] = useState(initialParts);
  const [wires, setWires] = useState(initialWires);
  const [power, setPower] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);
  const [selected, setSelected] = useState(3);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [voltage, setVoltage] = useState(9);
  const [resistance, setResistance] = useState(330);
  const [instrument, setInstrument] = useState("Multimeter");
  const [notice, setNotice] = useState("Circuit workspace ready.");
  const nextId = useRef(5);

  const categories = ["All", ...library.map((group) => group.category)];

  const filteredItems = useMemo(() => {
    return library
      .filter(
        (group) =>
          activeCategory === "All" || group.category === activeCategory
      )
      .flatMap((group) => group.items)
      .filter((item) => item[0].toLowerCase().includes(search.toLowerCase()));
  }, [activeCategory, search]);

  const circuitReady =
    parts.some((part) => part.name === "Battery") &&
    parts.some((part) => part.name === "Resistor") &&
    parts.some((part) => part.name === "LED") &&
    parts.some((part) => part.name === "Switch") &&
    wires.length >= 3;

  const ledOn = power && switchOn && circuitReady;

  const ledCurrent = ledOn
    ? Math.max(0, ((voltage - 2) / Math.max(resistance, 1)) * 1000)
    : 0;

  const selectedPart = parts.find((part) => part.id === selected);

  function addComponent(item) {
    const [name, symbol, value] = item;
    const id = nextId.current++;

    const newPart = {
      id,
      name,
      symbol,
      value,
      x: 18 + ((parts.length * 13) % 65),
      y: 20 + ((parts.length * 11) % 55),
    };

    setParts((current) => [...current, newPart]);
    setSelected(id);
    setNotice(`${name} added to workspace.`);
  }

  function removeSelected() {
    if (!selectedPart) return;

    setParts((current) => current.filter((part) => part.id !== selected));
    setWires((current) =>
      current.filter(
        (wire) => wire.from !== selected && wire.to !== selected
      )
    );
    setSelected(null);
    setNotice("Component removed.");
  }

  function resetCircuit() {
    setParts(initialParts);
    setWires(initialWires);
    setPower(false);
    setSwitchOn(false);
    setVoltage(9);
    setResistance(330);
    setSelected(3);
    nextId.current = 5;
    setNotice("Workspace reset.");
  }

  function connectSelected() {
    if (!selectedPart) {
      setNotice("Select a component first.");
      return;
    }

    const other = parts.find((part) => part.id !== selected);
    if (!other) {
      setNotice("Add another component to connect.");
      return;
    }

    const exists = wires.some(
      (wire) =>
        (wire.from === selected && wire.to === other.id) ||
        (wire.from === other.id && wire.to === selected)
    );

    if (exists) {
      setNotice("These components are already connected.");
      return;
    }

    setWires((current) => [
      ...current,
      { from: selected, to: other.id },
    ]);
    setNotice(`Connection added: ${selectedPart.name} to ${other.name}.`);
  }

  function updateSelectedValue(value) {
    if (!selectedPart) return;

    setParts((current) =>
      current.map((part) =>
        part.id === selected ? { ...part, value } : part
      )
    );
  }

  function togglePower() {
    if (!power && !circuitReady) {
      setNotice("Add the basic circuit components before powering on.");
      return;
    }

    setPower((current) => !current);
    setNotice(power ? "Power supply turned OFF." : "Power supply turned ON.");
  }

  return (
    <main className="clab">
      <header className="cl-header">
        <div className="cl-brand">
          <div className="cl-brand-icon">E</div>
          <div>
            <div className="cl-eyebrow">ELECTROVERSE 2.0 / LAB</div>
            <h1>CIRCUIT <span>LAB</span></h1>
            <p>Interactive electronics workspace</p>
          </div>
        </div>

        <div className="cl-header-right">
          <div className="cl-status">
            <span className={power ? "cl-dot green" : "cl-dot"} />
            {power ? "SYSTEM POWERED" : "SYSTEM STANDBY"}
          </div>
          <button className="cl-reset-btn" onClick={resetCircuit}>
            RESET WORKSPACE
          </button>
        </div>
      </header>

      <section className="cl-main-grid">
        <aside className="cl-panel cl-library">
          <div className="cl-panel-heading">
            <div>
              <span className="cl-section-tag">01 / COMPONENTS</span>
              <h2>Component Library</h2>
            </div>
            <span className="cl-count">{library.reduce((n, group) => n + group.items.length, 0)}</span>
          </div>

          <input
            className="cl-search"
            placeholder="Search components..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="cl-category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={`cl-category ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="cl-library-list">
            {filteredItems.map((item) => (
              <button
                key={item[0]}
                className="cl-library-item"
                onClick={() => addComponent(item)}
              >
                <span className="cl-library-symbol">{item[1]}</span>
                <span className="cl-library-info">
                  <strong>{item[0]}</strong>
                  <small>{item[2]}</small>
                </span>
                <span className="cl-add">+</span>
              </button>
            ))}

            {filteredItems.length === 0 && (
              <div className="cl-no-results">No matching components.</div>
            )}
          </div>

          <div className="cl-library-footer">
            <span className="cl-dot green" />
            COMPONENT DATABASE ONLINE
          </div>
        </aside>

        <section className="cl-workspace">
          <div className="cl-workspace-toolbar">
            <div>
              <span className="cl-section-tag">02 / DESIGN AREA</span>
              <h2>Circuit Workspace</h2>
            </div>
            <div className="cl-toolbar-actions">
              <span className="cl-zoom-label">100%</span>
              <button onClick={connectSelected}>+ CONNECT</button>
            </div>
          </div>

          <div className="cl-canvas">
            <div className="cl-canvas-top">
              <span>PROJECT_001 / MAIN CIRCUIT</span>
              <span>LIVE PREVIEW</span>
            </div>

            <div className="cl-grid-background" />

            <svg className="cl-wire-layer" viewBox="0 0 100 100" preserveAspectRatio="none">
              {wires.map((wire, index) => {
                const from = parts.find((part) => part.id === wire.from);
                const to = parts.find((part) => part.id === wire.to);
                if (!from || !to) return null;

                return (
                  <line
                    key={`${wire.from}-${wire.to}-${index}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    className={ledOn ? "cl-wire cl-wire-live" : "cl-wire"}
                  />
                );
              })}
            </svg>

            {parts.map((part) => (
              <button
                key={part.id}
                className={`cl-circuit-part ${selected === part.id ? "selected" : ""}`}
                style={{ left: `${part.x}%`, top: `${part.y}%` }}
                onClick={() => setSelected(part.id)}
              >
                <ComponentSymbol
                  symbol={part.symbol}
                  active={part.name === "LED" && ledOn}
                />
                <strong>{part.name}</strong>
                <small>{part.value}</small>
                {part.name === "LED" && (
                  <span className={`cl-led-state ${ledOn ? "on" : ""}`}>
                    {ledOn ? "GLOWING" : "OFF"}
                  </span>
                )}
              </button>
            ))}

            {parts.length === 0 && (
              <div className="cl-empty-canvas">
                <span>+</span>
                <h3>Your workspace is empty</h3>
                <p>Add components from the library to begin.</p>
              </div>
            )}

            <div className="cl-canvas-bottom">
              <span>{parts.length} COMPONENTS</span>
              <span>{wires.length} CONNECTIONS</span>
              <span>{ledOn ? "LED ACTIVE" : "NO OUTPUT"}</span>
            </div>
          </div>

          <div className="cl-control-row">
            <div className="cl-power-card">
              <div className="cl-power-icon">PWR</div>
              <div className="cl-power-copy">
                <strong>Power Supply</strong>
                <small>{power ? "Output enabled" : "Output disabled"}</small>
              </div>
              <button
                className={`cl-power-button ${power ? "active" : ""}`}
                onClick={togglePower}
              >
                {power ? "POWER OFF" : "POWER ON"}
              </button>
            </div>

            <div className="cl-power-card">
              <div className="cl-power-icon">SW</div>
              <div className="cl-power-copy">
                <strong>Main Switch</strong>
                <small>{switchOn ? "Switch closed" : "Switch open"}</small>
              </div>
              <button
                className={`cl-switch-button ${switchOn ? "active" : ""}`}
                onClick={() => {
                  setSwitchOn((current) => !current);
                  setNotice(switchOn ? "Switch opened." : "Switch closed.");
                }}
              >
                {switchOn ? "CLOSED" : "OPEN"}
              </button>
            </div>
          </div>

          <div className="cl-measurement-grid">
            <div className="cl-measure-card">
              <span>SUPPLY VOLTAGE</span>
              <strong>{voltage.toFixed(1)} <small>V</small></strong>
            </div>
            <div className="cl-measure-card">
              <span>RESISTANCE</span>
              <strong>{resistance} <small>Ω</small></strong>
            </div>
            <div className="cl-measure-card">
              <span>LED CURRENT (EST.)</span>
              <strong>{ledCurrent.toFixed(2)} <small>mA</small></strong>
            </div>
            <div className="cl-measure-card">
              <span>OUTPUT STATUS</span>
              <strong className={ledOn ? "cl-output-on" : ""}>
                {ledOn ? "ACTIVE" : "IDLE"}
              </strong>
            </div>
          </div>

          <div className="cl-instrument-panel">
            <div className="cl-instrument-heading">
              <div>
                <span className="cl-section-tag">03 / TEST EQUIPMENT</span>
                <h2>Virtual Instruments</h2>
              </div>
              <div className="cl-instrument-tabs">
                {["Multimeter", "Oscilloscope", "Power Supply"].map((name) => (
                  <button
                    key={name}
                    className={instrument === name ? "active" : ""}
                    onClick={() => setInstrument(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="cl-instrument-display">
              <div className="cl-meter-screen">
                <span>{instrument.toUpperCase()}</span>
                {instrument === "Multimeter" && (
                  <strong>{ledOn ? ledCurrent.toFixed(2) : "0.00"} <small>mA</small></strong>
                )}
                {instrument === "Oscilloscope" && (
                  <strong className="cl-scope-reading">{ledOn ? "SIGNAL DETECTED" : "NO SIGNAL"}</strong>
                )}
                {instrument === "Power Supply" && (
                  <strong>{power ? voltage.toFixed(1) : "0.0"} <small>V</small></strong>
                )}
                <small>{power ? "INSTRUMENT ONLINE" : "WAITING FOR POWER"}</small>
              </div>
              <div className="cl-meter-description">
                <strong>{instrument}</strong>
                <p>
                  {instrument === "Multimeter" &&
                    "Displays the estimated current in the example LED circuit."}
                  {instrument === "Oscilloscope" &&
                    "Shows whether the example circuit is currently active."}
                  {instrument === "Power Supply" &&
                    "Adjust the example supply voltage using the control below."}
                </p>
              </div>
            </div>
          </div>

          <div className="cl-notice">
            <span className="cl-dot green" />
            {notice}
          </div>
        </section>

        <aside className="cl-panel cl-properties">
          <div className="cl-panel-heading">
            <div>
              <span className="cl-section-tag">04 / CONFIGURATION</span>
              <h2>Properties</h2>
            </div>
            <span className="cl-property-icon">CFG</span>
          </div>

          {selectedPart ? (
            <>
              <div className="cl-selected-preview">
                <ComponentSymbol
                  symbol={selectedPart.symbol}
                  active={selectedPart.name === "LED" && ledOn}
                />
                <strong>{selectedPart.name}</strong>
                <small>COMPONENT #{selectedPart.id}</small>
              </div>

              <label className="cl-field-label">Component name</label>
              <input className="cl-field" value={selectedPart.name} readOnly />

              <label className="cl-field-label">Component value</label>
              <input
                className="cl-field"
                value={selectedPart.value}
                onChange={(event) => updateSelectedValue(event.target.value)}
              />

              <div className="cl-property-divider" />

              <div className="cl-property-detail">
                <span>POSITION X</span>
                <strong>{selectedPart.x}%</strong>
              </div>
              <div className="cl-property-detail">
                <span>POSITION Y</span>
                <strong>{selectedPart.y}%</strong>
              </div>
              <div className="cl-property-detail">
                <span>CONNECTIONS</span>
                <strong>
                  {wires.filter(
                    (wire) =>
                      wire.from === selectedPart.id ||
                      wire.to === selectedPart.id
                  ).length}
                </strong>
              </div>

              <button className="cl-connect-property" onClick={connectSelected}>
                CONNECT TO COMPONENT
              </button>
              <button className="cl-delete-button" onClick={removeSelected}>
                REMOVE COMPONENT
              </button>
            </>
          ) : (
            <div className="cl-no-selection">
              <span>—</span>
              <h3>No component selected</h3>
              <p>Select a component in the workspace to view its properties.</p>
            </div>
          )}

          <div className="cl-property-divider" />

          <div className="cl-settings-title">SIMULATION SETTINGS</div>

          <label className="cl-field-label">
            Supply voltage <strong>{voltage} V</strong>
          </label>
          <input
            className="cl-range"
            type="range"
            min="1"
            max="24"
            value={voltage}
            onChange={(event) => setVoltage(Number(event.target.value))}
          />

          <label className="cl-field-label">
            Resistance <strong>{resistance} Ω</strong>
          </label>
          <input
            className="cl-range"
            type="range"
            min="100"
            max="1000"
            step="10"
            value={resistance}
            onChange={(event) => setResistance(Number(event.target.value))}
          />
        </aside>
      </section>

      <footer className="cl-footer">
        <span>ELECTROVERSE 2.0</span>
        <span>VIRTUAL CIRCUIT WORKSPACE</span>
        <span>EDUCATIONAL SIMULATION</span>
      </footer>
    </main>
  );
}
