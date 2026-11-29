export const profile = {
  name: "Carlos Colina",
  role: "Software Engineer",
  team: "Kora Global Orchestration",
  company: "Confluent",
  location: "Toronto",
  email: "colinacortez2003@gmail.com",
  summary:
    "Computer Engineering co-op at the University of Alberta, 2026. On the Cluster Linking team in Kora Global Orchestration at Confluent.",
  education: {
    school: "University of Alberta",
    degree: "BSc Computer Engineering, Co-op",
    years: "2026",
  },
  links: {
    github: "https://github.com/Ccolina03",
    linkedin: "https://www.linkedin.com/in/ccolina03",
  },
};

export const docs = [
  {
    label: "Client Switchover",
    href: "https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/dr-automatic-failover-tutorial.html",
  },
  {
    label: "Cluster Linking",
    href: "https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/index.html",
  },
];

export type Experience = {
  role: string;
  org: string;
  team?: string;
  location: string;
  dates: string;
  current?: boolean;
  points: string[];
  docs?: { label: string; href: string }[];
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer I",
    org: "Confluent",
    team: "Kora Global Orchestration",
    location: "Remote",
    dates: "Present",
    current: true,
    points: [
      "Building Client Switchover on Confluent Cloud. A state machine manages the active cluster, the passive cluster, and the topics between them. When a region fails, Kafka clients keep one address and move themselves to a standby that already has the data.",
    ],
    docs,
  },
  {
    role: "Software Engineer Intern",
    org: "Confluent",
    team: "Kora Global Orchestration",
    location: "Toronto",
    dates: "Aug 2025 – Dec 2025",
    points: [
      "Built billing for private cross-cloud Cluster Linking. A link inside one cloud and a link from AWS to Azure are not the same trip, so they are not the same bill.",
    ],
    docs: [
      {
        label: "Cluster Linking billing",
        href: "https://docs.confluent.io/cloud/current/billing/dimensions/cluster-linking.html",
      },
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Confluent",
    location: "Toronto",
    dates: "May 2025 – Jul 2025",
    points: [
      "Built priority fetch for shared Cluster Linking. One loud topic can no longer block the rest, so the critical topics go first.",
    ],
    docs: [
      {
        label: "Cluster Linking",
        href: "https://docs.confluent.io/cloud/current/multi-cloud/cluster-linking/index.html",
      },
    ],
  },
  {
    role: "Software Developer Intern",
    org: "Ovintiv",
    location: "Calgary",
    dates: "Jan 2024 – Dec 2024",
    points: [
      "Built OWL, the app the land team uses to run day-to-day work. FastAPI and React, for hundreds of people.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Litespace",
    location: "Edmonton",
    dates: "May 2023 – Aug 2023",
    points: [
      "React and TypeScript for the PWA rebrand, and the NestJS and GraphQL move off the monolith.",
    ],
  },
];

export type Project = {
  name: string;
  summary: string;
  code?: string;
  video?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Tool-calling model",
    summary:
      "Fine-tune a small model so it calls tools correctly, then serve it and measure latency and cost.",
    tags: ["Python", "PyTorch", "vLLM"],
  },
  {
    name: "Inference router",
    summary:
      "Route each request to the replica with free GPU memory and a warm copy of the prompt, so time to first token holds when short and long requests arrive together.",
    tags: ["Python", "vLLM"],
  },
  {
    name: "SME Agent Network",
    summary:
      "Team agents with no central boss. The one that owns a ticket finds the blast radius, skips the rest, and writes a one-page design.",
    code: "https://github.com/Ccolina03/sme-agent-network",
    video:
      "https://github.com/Ccolina03/sme-agent-network/blob/main/log-analytics-copilot/demo/sme-network-demo.webm",
    tags: ["Python", "FastAPI", "Next.js"],
  },
  {
    name: "LiveBusesVolume",
    summary:
      "Cameras already on the bus count riders. Kafka and Flink turn that into a live occupancy dashboard.",
    code: "https://github.com/Ccolina03/LiveBusVolume",
    video: "https://youtu.be/CI5sKFSr3U4",
    tags: ["Kafka", "Flink", "Python"],
  },
  {
    name: "TaskKeepr",
    summary:
      "Hack the North. A Teams bot that pulls schedule changes out of chat, plus a dashboard for the week.",
    code: "https://github.com/Ccolina03/TaskKeepr",
    video:
      "https://github.com/Matheus-Du/TaskKeepr/assets/90405643/a95bce3a-ea70-4ce2-9bdf-6fb87f467061",
    tags: ["React", "Flask", "Cohere"],
  },
  {
    name: "Zookeeper re-election",
    summary:
      "Leader re-election with sequential nodes. Each node watches only the one ahead of it.",
    code: "https://github.com/Ccolina03/Java-Reelection-Leader",
    tags: ["Java", "Zookeeper"],
  },
];
