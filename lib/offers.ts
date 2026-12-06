import type { SketchKind } from "@/components/visuals/Sketch";

/** The four technology verticals and what each one offers (copy supplied by OMGX AI). */
export type Offer = {
  id: string;
  n: string;
  title: string;
  short: string;
  art: SketchKind;
  intro: string;
  items: { t: string; d: string }[];
};

export const OFFERS: Offer[] = [
  {
    id: "ai",
    n: "01",
    title: "Artificial Intelligence & Machine Learning",
    short: "AI & ML",
    art: "vision",
    intro:
      "We develop intelligent applications and AI-powered systems that help businesses automate processes, make smarter decisions and solve complex challenges.",
    items: [
      {
        t: "Generative AI & Enterprise AI Solutions",
        d: "Custom generative AI applications, LLM integrations, enterprise AI assistants and knowledge-based intelligent systems.",
      },
      {
        t: "AI Agents & Intelligent Workflow Automation",
        d: "Autonomous AI agents, multi-agent orchestration, conversational AI, voice-based applications and intelligent business process automation.",
      },
      {
        t: "Computer Vision & Visual Intelligence",
        d: "Object detection, image and video analysis, AI-powered visual inspection, industrial vision integration and intelligent monitoring.",
      },
      {
        t: "Machine Learning & Predictive Intelligence",
        d: "Custom machine learning models, predictive analytics, anomaly detection, pattern recognition and intelligent decision-support systems.",
      },
    ],
  },
  {
    id: "automation",
    n: "02",
    title: "Industrial Automation & Robotics",
    short: "Automation",
    art: "scada",
    intro:
      "We engineer customised industrial automation and robotic systems that improve manufacturing efficiency, production reliability and operational performance.",
    items: [
      {
        t: "Industrial Automation & Control Systems",
        d: "PLC programming, SCADA and HMI development, VFD and motor control, machine integration and automated production sequences.",
      },
      {
        t: "Robotics & Motion Engineering",
        d: "Robotic system integration, servo and motion control, automated material handling, hydraulic and pneumatic automation.",
      },
      {
        t: "Smart Manufacturing & Industrial IoT",
        d: "Industrial machine monitoring, production data acquisition, real-time production visibility, machine connectivity and manufacturing data integration.",
      },
      {
        t: "Automated Testing & Process Engineering",
        d: "Custom automated test rigs, inspection systems, measurement and feedback systems, production quality monitoring and process optimisation.",
      },
    ],
  },
  {
    id: "immersive",
    n: "03",
    title: "Immersive Technologies — AR / VR / XR",
    short: "AR / VR / XR",
    art: "twin",
    intro:
      "We create immersive digital experiences, interactive simulations and spatial applications that transform training, visualisation and human interaction with technology.",
    items: [
      {
        t: "Virtual Reality (VR) Applications",
        d: "Commercial VR application development, immersive industrial training, virtual safety simulations, equipment simulations and interactive virtual environments.",
      },
      {
        t: "Augmented Reality (AR) Applications",
        d: "AR-assisted operator guidance, industrial safety applications, equipment visualisation, interactive digital overlays and enterprise AR experiences.",
      },
      {
        t: "Extended Reality (XR) Training Platforms",
        d: "Enterprise XR training platforms, immersive learning experiences, interactive training content development and XR content deployment.",
      },
      {
        t: "Interactive 3D & Simulation Environments",
        d: "Interactive 3D environments, engineering simulations, virtual facility visualisation, scenario-based simulations and custom immersive experiences.",
      },
    ],
  },
  {
    id: "hardware",
    n: "04",
    title: "Hardware Engineering & Integration",
    short: "Hardware",
    art: "data",
    intro:
      "We combine electronics, embedded systems, sensors and software to develop customised hardware solutions and integrated engineering systems.",
    items: [
      {
        t: "Embedded Systems & Electronics",
        d: "Embedded systems development, microcontroller-based applications, custom electronic controllers, firmware development and electronics prototyping.",
      },
      {
        t: "Sensor & Device Integration",
        d: "Industrial sensor integration, data acquisition systems, measurement and monitoring systems, camera integration and sensor-based applications.",
      },
      {
        t: "Industrial Communication & Connectivity",
        d: "Serial communication, TCP/IP-based device integration, industrial networking, hardware communication interfaces and device-to-server connectivity.",
      },
      {
        t: "Custom Hardware–Software Engineering",
        d: "Hardware–software integration, specialised engineering prototypes, custom monitoring systems, automated electronic systems and end-to-end system integration.",
      },
    ],
  },
];

/** Flagship solutions from the company profile. `kind` selects the animated interface preview. */
export type Flagship = {
  id: string;
  kind: "andon" | "xr" | "vr";
  eyebrow: string;
  title: [string, string];
  promise: string;
  body: string;
  features: string[];
  caption: string;
  verticals: string;
};

export const FLAGSHIPS: Flagship[] = [
  {
    id: "agentic-andon-scada",
    kind: "andon",
    eyebrow: "Agentic AI for operations",
    title: ["Agentic backend for", "ANDON / SCADA"],
    promise: "Observe. Understand. Act.",
    body: "Add intelligence to your existing ANDON, SCADA, PLC, MES or ERP, or build a complete local AI-first operations layer. Our agents monitor, analyse, alert and take action across your plant workflows.",
    features: [
      "Real-time monitoring and intelligent alerts",
      "AI agents for investigation and escalation",
      "Vision AI for quality and condition monitoring",
      "Voice interface for hands-free operations",
      "Works with existing systems or as a complete solution",
      "Edge / private intranet deployment",
    ],
    caption: "From signals to intelligent action.",
    verticals: "AI + Automation",
  },
  {
    id: "xr-maintenance",
    kind: "xr",
    eyebrow: "Industrial XR for maintenance",
    title: ["XR glasses for", "maintenance"],
    promise: "Right information. Right at the machine.",
    body: "Hands-free guidance, live assistance and AI-powered insights, so your maintenance and operations teams can resolve issues faster and with confidence.",
    features: [
      "Step-by-step spatial work instructions",
      "Machine context and torque specifications",
      "Remote expert support (live and asynchronous)",
      "Safety guidance and compliance checks",
      "AI-assisted troubleshooting",
      "Works in the real environment, no stopping production",
    ],
    caption: "Guidance where the hands are.",
    verticals: "Immersive + AI",
  },
  {
    id: "vr-training",
    kind: "vr",
    eyebrow: "Immersive XR for training",
    title: ["VR training", "studio"],
    promise: "Practice in virtual. Perform in real.",
    body: "Immersive, procedure-based training using your actual machines, processes and SOPs. Build skills, respond to failures safely and reduce training time on the real line.",
    features: [
      "Procedure-based training modules",
      "Normal, abnormal and fault scenario simulation",
      "Training analytics for supervisors",
      "Step-by-step guidance with spatial cues",
      "AI coaching and performance assessment",
      "Private / offline deployment for secure environments",
    ],
    caption: "Learn by doing. Build confidence.",
    verticals: "Immersive",
  },
];

export const BENEFITS = ["Higher productivity", "Lower downtime", "Safer operations", "Skilled workforce", "Future-ready factory"];

export const PHILOSOPHY = {
  line: "Save money. Save time. Improve efficiency.",
  body: "We bring artificial intelligence, industrial engineering, immersive technologies and hardware integration together to develop practical solutions for real-world challenges.",
};
