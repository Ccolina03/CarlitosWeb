export const profile = {
  name: "Carlos Colina",
  role: "Software Engineer",
  team: "Kora Global Orchestration",
  company: "Confluent",
  location: "Toronto",
  email: "carloslimatoronto2003@gmail.com",
  summary:
    "Computer Engineering co-op at the University of Alberta, graduating December 2026. I work on Kafka cluster linking at Confluent.",
  education: {
    school: "University of Alberta",
    degree: "BSc Computer Engineering, Co-op",
    years: "Graduating Dec 2026",
  },
  links: {
    github: "https://github.com/Ccolina03",
    linkedin: "https://www.linkedin.com/in/ccolina03",
  },
};

export type Experience = {
  role: string;
  org: string;
  team?: string;
  location: string;
  dates: string;
  current?: boolean;
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer I",
    org: "Confluent",
    team: "Kora Global Orchestration",
    location: "Toronto",
    dates: "Present",
    current: true,
    points: [
      "Client switchover for active-passive Cluster Linking.",
      "One cluster takes the traffic. The other mirrors it. On failover, clients move over to the mirror.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Confluent",
    team: "Kora Global Orchestration",
    location: "Toronto",
    dates: "Aug 2025 – Dec 2025",
    points: [
      "Billing for private cross-cloud Cluster Linking.",
      "Traffic between clouds needed its own price, not one flat rate.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Confluent",
    location: "Toronto",
    dates: "May 2025 – Jul 2025",
    points: [
      "Priority links on shared Cluster Linking.",
      "Critical topics get fetch time ahead of noisy neighbors on the same link.",
    ],
  },
  {
    role: "Software Developer Intern",
    org: "Ovintiv",
    location: "Edmonton",
    dates: "Jan 2024 – Dec 2024",
    points: [
      "Built a workflow portal in FastAPI and React that replaced 80+ spreadsheets and gave operators 2+ hours a day back.",
      "Queued heavy reports in Redis for Celery so the API stopped timing out.",
      "Logistics reports got about 40% faster by pooling Power BI calls.",
      "Parallelized Playwright tests in CI, from 25 minutes down to 4.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Litespace",
    location: "Edmonton",
    dates: "May 2023 – Aug 2023",
    points: [
      "Built 9 reusable React and TypeScript components for the PWA rebrand.",
      "Documented the NestJS, GraphQL, and RabbitMQ services for the move off the monolith.",
    ],
  },
];

export type Project = {
  name: string;
  summary: string;
  href?: string;
  tags: string[];
  status?: string;
};

export const projects: Project[] = [
  {
    name: "Tool-calling model",
    status: "In progress",
    summary:
      "The AI gap on my resume. Eval first, then fine-tune a small model so it calls tools correctly, then serve it and measure latency and cost.",
    tags: ["Python", "LoRA", "vLLM"],
  },
  {
    name: "SME Agent Network",
    summary:
      "Team agents with no central boss. The one that owns a ticket finds who else is in the blast radius, skips the rest, and writes a one-page design.",
    href: "https://github.com/Ccolina03/sme-agent-network",
    tags: ["Python", "FastAPI", "Next.js"],
  },
  {
    name: "TaskKeepr",
    summary:
      "Hack the North. React dashboards that summarize Teams standups with Cohere. Flask and CockroachDB behind the chatbot.",
    href: "https://github.com/Ccolina03/TaskKeepr",
    tags: ["React", "Flask", "Cohere"],
  },
  {
    name: "Zookeeper re-election",
    summary:
      "Leader re-election with Zookeeper sequential nodes and watchers, plus a service registry for nodes joining and leaving.",
    href: "https://github.com/Ccolina03/Java-Reelection-Leader",
    tags: ["Java", "Zookeeper"],
  },
];
