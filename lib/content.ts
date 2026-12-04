export const LOSSES = [
  {
    code: "LOSS-01",
    name: "Machine downtime",
    signal: ["OEE", "MTBF", "MTTR"],
    body: "Unplanned stops on critical assets that cascade into the production plan.",
    cause:
      "Failure modes are discovered at the moment of failure, because condition data is not collected between breakdowns.",
    opportunity:
      "Condition monitoring on critical assets, failure-mode data capture and a preventive schedule built from observed behaviour.",
    value: "Recovered output hours and a measurable drop in reactive maintenance cost.",
  },
  {
    code: "LOSS-02",
    name: "Production bottlenecks",
    signal: ["Cycle time", "WIP", "Throughput"],
    body: "One under-capacity station sets the output ceiling for the entire line.",
    cause:
      "Capacity is planned station by station, so the constraint is only visible when the line starts accumulating work in process.",
    opportunity:
      "Constraint mapping across the line, line-balancing study and targeted automation at the bottleneck station.",
    value: "Higher throughput from the same floor area and the same shift structure.",
  },
  {
    code: "LOSS-03",
    name: "Material wastage",
    signal: ["Yield", "Scrap", "Rework"],
    body: "Raw material that is purchased, processed and then rejected.",
    cause:
      "Process parameters drift outside the stable window before anybody notices, and scrap is recorded as a rate rather than a cause.",
    opportunity:
      "Closed-loop parameter monitoring, scrap-cause capture at the station and feed-forward control on the critical process steps.",
    value: "Lower input cost per good unit and a defensible yield target.",
  },
  {
    code: "LOSS-04",
    name: "Quality inconsistencies",
    signal: ["FPY", "CpK", "Escape rate"],
    body: "The same product, produced two different ways on two different shifts.",
    cause:
      "Inspection is a separate gate from production, so variation is found after value has already been added.",
    opportunity:
      "Automated in-process inspection, SPC on the parameters that drive the outcome, and traceability from lot to machine.",
    value: "First-pass yield that holds across shifts, not just on the sampled shift.",
  },
  {
    code: "LOSS-05",
    name: "Machine utilisation",
    signal: ["Availability", "Utilisation", "Changeover"],
    body: "Capital equipment that is idle, waiting or changing over more than it runs.",
    cause:
      "Changeover and waiting time are absorbed into the shift rather than measured, so capacity appears tighter than it is.",
    opportunity:
      "Real utilisation measurement, changeover reduction and scheduling logic that matches set-up cost to batch size.",
    value: "More output from existing assets, deferring the next capital purchase.",
  },
  {
    code: "LOSS-06",
    name: "Energy inefficiencies",
    signal: ["kWh/unit", "Peak demand", "Idle load"],
    body: "Energy consumed by assets that are ready but not producing.",
    cause:
      "Metering stops at the factory boundary, so consumption is visible as a monthly bill rather than a per-line behaviour.",
    opportunity:
      "Sub-metering on major loads, idle-state detection and demand-aware scheduling of energy-intensive equipment.",
    value: "A lower energy cost per produced unit and a smaller peak demand charge.",
  },
  {
    code: "LOSS-07",
    name: "Maintenance patterns",
    signal: ["PM compliance", "Spare stock", "Rework"],
    body: "Maintenance that is performed on schedule rather than on condition.",
    cause:
      "Intervals are fixed by calendar and by habit, and the same failure is repaired repeatedly without a root cause closure.",
    opportunity:
      "Condition-based maintenance on critical assets, spares policy tied to observed failure rates, and a repeat-failure register.",
    value: "Less unplanned work, tighter spare-parts inventory and fewer repeat repairs.",
  },
];

export const AUDIT_PHASES = [
  {
    id: "understand",
    phase: "Phase 01",
    title: "Understand",
    days: "Days 01–07",
    summary:
      "We learn the operation as it actually runs — not as the org chart describes it.",
    activities: [
      "Understand operational objectives.",
      "Study production processes.",
      "Map the factory floor.",
      "Identify machinery and equipment.",
      "Understand existing automation systems.",
      "Review available operational data.",
      "Identify initial inefficiency indicators.",
    ],
    visual: "site survey",
    deliverable: "Operational understanding & process map",
    deliverableDetail:
      "A documented map of the floor: assets, flows, interfaces, existing controls and the data that already exists.",
  },
  {
    id: "analyse",
    phase: "Phase 02",
    title: "Analyse",
    days: "Days 08–14",
    summary:
      "The floor becomes a model. Losses stop being anecdotes and become traced findings.",
    activities: [
      "Investigate machine downtime.",
      "Study production bottlenecks.",
      "Analyse material wastage.",
      "Examine quality inconsistencies.",
      "Review machine utilisation.",
      "Identify energy inefficiencies.",
      "Study maintenance patterns.",
      "Investigate underlying root causes.",
    ],
    visual: "digital twin",
    deliverable: "Master loss map & root cause analysis",
    deliverableDetail:
      "The seven-loss assessment, quantified where data allows, each loss traced to its underlying cause rather than its symptom.",
  },
  {
    id: "recommend",
    phase: "Phase 03",
    title: "Recommend",
    days: "Days 15–21",
    summary:
      "The findings become an engineering plan with sequence, effort and dependencies.",
    activities: [
      "Prioritise identified problems.",
      "Develop possible automation solutions.",
      "Evaluate engineering requirements.",
      "Identify AI and ML opportunities.",
      "Design integration approaches.",
      "Prepare implementation recommendations.",
      "Establish a phased engineering roadmap.",
    ],
    visual: "engineered future state",
    deliverable: "Engineering roadmap & recommended solutions",
    deliverableDetail:
      "Prioritised opportunities, proposed solutions, integration approach and a phased sequence for implementation.",
  },
];

export const AUDIT_OUTPUTS = [
  "Operational understanding",
  "Seven-loss assessment",
  "Root-cause findings",
  "Prioritised opportunities",
  "Recommended engineering solutions",
  "Proposed implementation roadmap",
];

export const NINE_STAGES = [
  {
    n: "01",
    name: "Problem discovery",
    body: "We establish what is actually wrong, with data and observation, before any solution is proposed. The audit output is the input.",
    outputs: ["Loss map", "Constraint list"],
  },
  {
    n: "02",
    name: "System architecture",
    body: "The target system is defined at the level of assets, control layers, data flows and responsibilities — before a single component is selected.",
    outputs: ["Architecture", "Interface spec"],
  },
  {
    n: "03",
    name: "Hardware & software relationships",
    body: "Sensors, controllers, PLCs, edge devices and software are mapped as one system so that no interface is discovered during commissioning.",
    outputs: ["I/O map", "Protocol plan"],
  },
  {
    n: "04",
    name: "Engineering design",
    body: "Mechanical, electrical and control design progress together, reviewed against the actual operating environment rather than a datasheet.",
    outputs: ["Design review", "Drawings"],
  },
  {
    n: "05",
    name: "Integration",
    body: "New systems are brought into existing plant without stopping production, with the interfaces tested against the legacy install.",
    outputs: ["Integration plan", "Test log"],
  },
  {
    n: "06",
    name: "Development",
    body: "Application, control and AI layers are built against the agreed interfaces, in increments that can be verified on real data.",
    outputs: ["Build", "Verified increments"],
  },
  {
    n: "07",
    name: "Testing",
    body: "Bench, factory-acceptance and site-acceptance testing against defined criteria, including failure and recovery behaviour.",
    outputs: ["FAT/SAT", "Acceptance record"],
  },
  {
    n: "08",
    name: "Deployment planning",
    body: "Rollout is sequenced around production reality: windows, fallback, operator training and the cutover decision.",
    outputs: ["Rollout plan", "Fallback"],
  },
  {
    n: "09",
    name: "Validation",
    body: "The deployed system is measured against the baseline it replaced. If it does not hold, it is not finished.",
    outputs: ["Baseline vs. result", "Handover"],
  },
];

export const VERTICALS = [
  {
    n: "01",
    title: "AI & Machine Learning",
    art: "vision",
    body: "Models built on plant data for predictive maintenance, quality inference, energy forecasting and process optimisation — deployed where a decision is made.",
    caps: ["Predictive", "Vision", "Forecasting"],
  },
  {
    n: "02",
    title: "Industrial Automation & Robotics",
    art: "torque",
    body: "PLC and SCADA integration, robotic cells, machine control upgrades and the sensing layer that makes an existing line observable.",
    caps: ["PLC", "SCADA", "Robotics", "Retrofit"],
  },
  {
    n: "03",
    title: "Immersive Technologies (AR/VR/XR)",
    art: "twin",
    body: "Digital twins, simulation and spatial interfaces that make plant state legible — for operations, training and remote engineering support.",
    caps: ["Digital twin", "XR", "Simulation"],
  },
  {
    n: "04",
    title: "Hardware Engineering & Integration",
    art: "data",
    body: "Custom electronics, sensor nodes and edge compute designed for the temperature, vibration and service access of a real floor.",
    caps: ["Embedded", "Edge", "PCB", "Validation"],
  },
];

export const STACK = [
  {
    title: "Control & automation",
    items: ["Siemens S7", "Allen-Bradley", "Beckhoff TwinCAT", "OPC UA", "Modbus TCP", "MQTT"],
  },
  {
    title: "Industrial data",
    items: ["Ignition SCADA", "TimescaleDB", "InfluxDB", "Kafka", "Node-RED", "Historian bridges"],
  },
  {
    title: "AI & ML",
    items: ["PyTorch", "scikit-learn", "ONNX Runtime", "MLflow", "LangChain", "OpenCV"],
  },
  {
    title: "Application layer",
    items: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    title: "Immersive & visualisation",
    items: ["Three.js", "WebGL", "Unity", "Unreal", "GSAP", "WebXR"],
  },
  {
    title: "Edge & embedded",
    items: ["Raspberry Pi CM4", "NVIDIA Jetson", "ESP32", "STM32", "C/C++", "Yocto"],
  },
];

/**
 * Heritage projects — delivered by Bona fide Digital Services, our previous
 * company. Descriptions are limited to the stated project scope. No outcome
 * figures or client references are claimed beyond those titles.
 */
export const HERITAGE = [
  {
    client: "Ashok Leyland",
    title: "H-Engine Assembly Line SCADA Monitoring System",
    body: "Supervisory monitoring across an H-engine assembly line: station state, sequence and line-level visibility for the operators running it.",
    cat: "SCADA · Assembly monitoring",
    art: "scada",
  },
  {
    client: "Bosch",
    title: "Assembly Line Data Acquisition",
    body: "Data acquisition on an assembly line — capture at station level so the line's behaviour could be observed rather than inferred.",
    cat: "Data acquisition · Integration",
    art: "data",
  },
  {
    client: "BEML",
    title: "Automated Cylinder Head Bolt Tightening",
    body: "Automated torque-controlled tightening for cylinder heads, with the control sequence integrated into the assembly station.",
    cat: "Automation · Torque control",
    art: "torque",
  },
  {
    client: "TVS Motor",
    title: "Weld Frame Rectification and Kick Effort Test Rig",
    body: "A purpose-built test rig combining frame rectification with kick-effort measurement in one station.",
    cat: "Test rig · Mechanical design",
    art: "rig",
  },
  {
    client: "APC Limited",
    title: "Wireless Andon and Pick-and-Place Automation",
    body: "Wireless andon signalling for line escalation, paired with pick-and-place automation at the station.",
    cat: "Andon · Pick-and-place",
    art: "andon",
  },
  {
    client: "IFB Appliances",
    title: "Window Regulator Test Rig",
    body: "A dedicated test rig for window regulator assemblies, built to exercise and verify the mechanism.",
    cat: "Test rig · Verification",
    art: "rig",
  },
  {
    client: "Wrigley's",
    title: "Computerised Pallet Coating",
    body: "Computer-controlled pallet coating, bringing repeatability to a previously manual surface process.",
    cat: "Process control · Coating",
    art: "coating",
  },
];

export const OMGX_STATUS = {
  completed:
    "Completed OMGX AI client engagements are published individually once the client has cleared them for reference. None are cleared for publication yet.",
  prototypes: [
    "Condition-monitoring sensor node for rotating equipment (internal prototype)",
    "Digital-twin viewer for a simulated assembly cell (internal prototype)",
    "Vision-based defect classification on a public dataset (internal prototype)",
  ],
};

/**
 * Markets with engineering experience. Every entry is described as experience,
 * never as an office or a verified deployment location.
 */
export const COUNTRIES = [
  {
    name: "India",
    relation: "Bengaluru engineering base and delivery experience across industrial sites.",
    lat: 12.97,
    lon: 77.59,
    role: "Bengaluru hub · Engineering & delivery",
  },
  {
    name: "Vietnam",
    relation: "Industrial integration experience in manufacturing environments.",
    lat: 14.1,
    lon: 108.3,
    role: "Industrial integration",
  },
  {
    name: "China",
    relation: "Manufacturing systems experience with production equipment.",
    lat: 35.9,
    lon: 104.2,
    role: "Manufacturing systems",
  },
  {
    name: "Singapore",
    relation: "Regional engineering coordination and project support.",
    lat: 1.35,
    lon: 103.82,
    role: "Regional coordination",
  },
  {
    name: "Indonesia",
    relation: "Delivery experience in and around Jakarta's industrial sector.",
    lat: -6.2,
    lon: 106.85,
    role: "Jakarta delivery",
  },
  {
    name: "Kenya",
    relation: "Delivery experience in Nairobi's industrial and services sector.",
    lat: -1.29,
    lon: 36.82,
    role: "Nairobi delivery",
  },
];

export const TECH_FAQ = [
  {
    q: "Do you replace our existing control system?",
    a: "Not by default. Most engagements integrate with what is already installed — PLCs, SCADA, historians — because replacing working control hardware is rarely the cheapest route to the outcome. Where a legacy platform genuinely blocks the target state, we say so and cost it as a separate, justified decision.",
  },
  {
    q: "How does AI fit into an industrial environment?",
    a: "As a layer over data the plant already generates, or data we add sensing to collect. It is used where the question is genuinely statistical — a failure-risk model for critical assets, quality inference, energy forecasting, parameter optimisation — and not as a substitute for sound control engineering.",
  },
  {
    q: "What happens after deployment?",
    a: "Validation against the baseline is part of the scope. Beyond that, we offer monitoring, model retraining and support arrangements sized to the criticality of the system.",
  },
  {
    q: "Can you work within an existing engineering team?",
    a: "Yes. A significant part of our work is delivery partnership: we provide the architecture, specialism and integration capability, and the plant's own engineers retain ownership of the assets.",
  },
];

export const AUDIT_FAQ = [
  {
    q: "Is the audit a consulting report or an engineering assessment?",
    a: "It is an engineering assessment. Findings are traced to physical causes on the floor and expressed as engineering requirements, not as a list of improvement themes.",
  },
  {
    q: "Does the audit include implementation?",
    a: "No. The 21 days are an assessment and recommendation process: understanding, analysis and a prioritised roadmap. Implementation is scoped separately, after you have decided which opportunities to pursue.",
  },
  {
    q: "What do we receive at the end?",
    a: "The operational process map, the seven-loss assessment, root-cause findings, prioritised opportunities, recommended engineering solutions and a phased implementation roadmap — presented in a closing review.",
  },
  {
    q: "What access do you need during the 21 days?",
    a: "Time with the people who run the operation, a walkthrough of the floor, and whatever historical production and maintenance data exists. Missing data is itself a finding, not a blocker.",
  },
];

export const EVIDENCE = [
  {
    value: "18",
    unit: "nutrunners",
    fact: "DC nutrunners connected to a wireless data-acquisition system.",
    client: "Bosch",
    work: "Wireless Factory Floor Data Acquisition",
  },
  {
    value: "~600",
    unit: "metres",
    fact: "Approximate coverage area stated for that wireless system.",
    client: "Bosch",
    work: "Wireless Factory Floor Data Acquisition",
  },
  {
    value: "5 + 5",
    unit: "channels",
    fact: "Hydraulic servo valves and LVDT feedback channels.",
    client: "TVS Motor Company",
    work: "Weld Frame Rectification",
  },
  {
    value: "OK / NOK",
    unit: "status",
    fact: "Production status identification with timestamped events.",
    client: "Ashok Leyland",
    work: "H-Engine Assembly Line SCADA",
  },
  {
    value: "Cp / Cpk",
    unit: "analysis",
    fact: "Statistical analysis of production and failure data.",
    client: "Bosch",
    work: "Wireless Factory Floor Data Acquisition",
  },
  {
    value: "RTSP",
    unit: "stream",
    fact: "Live streaming from in-bus Wi-Fi IP cameras to a central data centre.",
    client: "BMTC",
    work: "Mobile Video Surveillance, proof of concept",
  },
];

export const CASE_STUDIES = [
  {
    n: "01",
    client: "Ashok Leyland",
    title: "H-Engine Assembly Line SCADA Monitoring System",
    cat: "Industrial Automation / SCADA",
    body: "A centralised SCADA-based data acquisition and monitoring system for the H-Engine assembly line.",
    art: "scada",
    fig: "FIG. N-01 · ASSEMBLY LINE",
    specs: ["SCADA", "STATION STATE", "TIMESTAMPED EVENTS"],
  },
  {
    n: "02",
    client: "Bosch",
    title: "Wireless Factory Floor Data Acquisition",
    cat: "Industrial IoT / Wireless Data Acquisition",
    body: "A wireless monitoring system collecting data from 18 DC nutrunners across an approximately 600-metre coverage area.",
    art: "data",
    fig: "FIG. N-02 · WIRELESS MESH",
    specs: ["18 NUTRUNNERS", "~600 M COVERAGE", "Cp / Cpk"],
  },
  {
    n: "03",
    client: "BEML",
    title: "Cylinder Head Assembly System",
    cat: "Industrial Automation / Assembly",
    body: "An automated cylinder-head bolt-tightening system for the assembly station.",
    art: "torque",
    fig: "FIG. N-03 · TORQUE STATION",
    specs: ["AUTOMATED TIGHTENING", "TORQUE CONTROL", "ASSEMBLY STATION"],
  },
  {
    n: "04",
    client: "Log9",
    title: "Exploding Battery VR Simulation",
    cat: "Virtual Reality / Immersive Simulation",
    status: "Completed",
    body: "A VR-based simulation project focused on an exploding battery scenario.",
    art: "twin",
    fig: "FIG. N-04 · VR SCENARIO",
    specs: ["VR", "SIMULATION", "BATTERY SCENARIO"],
  },
  {
    n: "05",
    client: "Fishin' India Private Limited",
    title: "Underwater Tilapia Monitoring & Live-Streaming System",
    cat: "Underwater Monitoring / Live Video Streaming",
    status: "Completed",
    body: "An underwater monitoring solution for observing tilapia fish in a fisheries environment.",
    art: "underwater",
    fig: "FIG. N-05 · UNDERWATER POD",
    specs: ["UNDERWATER POD", "LIVE STREAM", "SONAR"],
  },
];

export const INITIATIVES = [
  {
    group: "Products & R&D",
    note: "Applications and software initiatives across AI, vision and developer tooling.",
    items: [
      {
        name: "BONA AI",
        kind: "Product / application initiative",
        body: "AI-powered business communication, lead generation and automation for SMEs and service businesses.",
      },
      {
        name: "BiziGPT",
        kind: "Product / application initiative",
        body: "WhatsApp-based AI business assistant for retailers and local businesses.",
      },
      {
        name: "JEV Vision Integration",
        kind: "Product / application initiative",
        body: "AI vision-based industrial inspection focused on sealant detection and operator compliance.",
      },
      {
        name: "BinWin AI Applications",
        kind: "Product / application initiative",
        body: "AI-enabled web application, admin dashboard, partner application and AI vision scanner.",
      },
      {
        name: "Pitwall",
        kind: "Product / application initiative",
        body: "Open-source AI developer command-centre plugin for Omarchy Linux.",
      },
    ],
  },
  {
    group: "Concepts & platform initiatives",
    note: "Platform and application concepts under exploration. Not launched products.",
    items: [
      {
        name: "OMGX-OS",
        kind: "Concept / platform initiative",
        body: "Multi-tenant AI agent orchestration platform concept.",
      },
      {
        name: "OMGX-app",
        kind: "Concept / platform initiative",
        body: "Voice-first agentic AI communication application concept.",
      },
      {
        name: "Mallika AI Receptionist",
        kind: "Concept / platform initiative",
        body: "AI receptionist concept for salon customer support and appointment booking.",
      },
      {
        name: "OMG Now",
        kind: "Concept / platform initiative",
        body: "Hyperlocal services and apartment-community gateway super-app concept.",
      },
    ],
  },
  {
    group: "Research",
    note: "Exploratory research into new forms of machine intelligence.",
    items: [
      {
        name: "Pattern Internet",
        kind: "Research",
        body: "Research into distributed pattern intelligence and decentralised agent architecture.",
      },
      {
        name: "Fruit Brain",
        kind: "Research",
        body: "Experimental research into dynamical intelligence and biologically inspired computing.",
      },
    ],
  },
];

export const HOW_WE_ENGINEER = [
  {
    n: "01",
    t: "Understand",
    d: "The line, the shift and the people running it — observed where the work happens.",
  },
  {
    n: "02",
    t: "Research",
    d: "Production, failure and quality data, read for what the process is actually doing.",
  },
  {
    n: "03",
    t: "Design",
    d: "Hardware, control and software designed as one system against the cause.",
  },
  {
    n: "04",
    t: "Prototype",
    d: "Built and exercised off-line, so the first version is not tested on production.",
  },
  {
    n: "05",
    t: "Engineer & integrate",
    d: "Installed inside the running plant and validated against the baseline it replaced.",
  },
];

/**
 * Stable deep-link anchor for a documented project on /projects.
 * The homepage case list and the projects directory resolve to the same id.
 * BEML's selected-project title and its heritage-record title describe the
 * same programme, so both point to the heritage entry.
 */
const ANCHOR_ALIAS: Record<string, string> = {
  "BEML|Cylinder Head Assembly System": "BEML|Automated Cylinder Head Bolt Tightening",
};

export function projectAnchor(client: string, title: string) {
  const key = ANCHOR_ALIAS[`${client}|${title}`] ?? `${client}|${title}`;
  return (
    "project-" +
    key
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}
