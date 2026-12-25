export const experience = [
  {
    company: "Raylu",
    location: "New York, NY",
    role: "Software Engineer",
    dates: "Jun 2026 - Present",
    stack: ["TypeScript", "agentic tooling", "LLMs"],
    bullets: [
      "Proposed and led a federated query engine that search, lists, and AI agents (including MCP tools) now run on; designed its query language for LLMs to call directly.",
      "Cut p90 search latency by 59% through platform-wide search and filtering improvements.",
      "Led rebuild of customer CRM integrations into a shared platform; proposed event-driven writes.",
      "Led and mentored junior engineers who now build on the CRM integration and search systems.",
      "Set the design for company-wide change data capture, with pipelines live in production.",
      "Designed and tested in-house AI retrieval and grounding; shipped version cut costs over 90%.",
      "Drove a monorepo-wide developer experience overhaul; cut cold backend build time by 70%.",
    ],
  },
  {
    company: "Google",
    location: "Mountain View, CA",
    role: "Software Engineer, YouTube Music",
    dates: "Jun 2021 - Jul 2025",
    stack: ["Java", "C++", "Go", "Python", "SQL"],
    bullets: [
      "Designed and built the offline playback, saved music and usage metrics libraries for a YouTube partner API, which replaced bespoke integrations and lets partners build their own.",
      "Led podcasts on Android Auto (250M+ compatible cars) from design to launch, delivering about a third of the team's annual goal.",
      "Owned YouTube Music on Android Auto; rebuilt Android Automotive's Bluetooth media center.",
      "Led expanded Casting support and music pinning; launched native support for Apple HomePod.",
      "Built full-stack YouTube Music features, from the Android client to the database.",
      "Experimented with and enabled new recommendations based on contextual integration signals.",
      "Cross-trained as an SRE and served in the on-call rotation for Music-based infrastructure services.",
    ],
  },
  {
    company: "American Express",
    location: "New York, NY",
    role: "Software Engineer",
    dates: "Mar 2019 - Apr 2021",
    stack: ["Java", "React", "Node", "Python", "Docker", "MongoDB", "CouchDB"],
    bullets: [
      "Led pivot from monolithic model serving to a cloud-based Models as a Service architecture.",
      "Productionized machine learning models and built tooling to manage and analyze their versions.",
      "Led migration of a monolithic Java layer to scalable Python microservices on the cloud.",
    ],
  },
] as const;

export const education = [
  {
    school: "Stevens Institute of Technology",
    location: "Hoboken, NJ",
    dates: "Aug 2014 - Jan 2019",
    details: ["B.E. in Software Engineering", "Presidential Scholarship"],
  },
  {
    school: "Stuyvesant High School",
    location: "New York, NY",
    dates: "Aug 2010 - Jun 2014",
    details: [],
  },
] as const;

export const skills = [
  "Java",
  "C++",
  "Go",
  "Python",
  "JavaScript",
  "TypeScript",
  "SQL",
  "N1QL",
  "PostgreSQL",
  "Redis",
  "OpenSearch",
  "MongoDB",
  "CouchDB",
  "Temporal",
  "Pub/Sub",
  "React",
  "Node",
  "Docker",
] as const;
