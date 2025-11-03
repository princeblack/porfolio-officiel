import type { Dictionary } from "@/content/types";

export const dictionary: Dictionary = {
  locale: "en",
  nav: {
    brand: "Mahamadi Congo",
    links: [
      { href: "#services", label: "Services" },
      { href: "#projects", label: "Projects" },
      { href: "#insights", label: "Expertise" },
      { href: "#testimonials", label: "Testimonials" }
    ],
    contact: "Let's talk"
  },
  hero: {
    greeting: "Hello, I'm Mahamadi Congo",
    tagline: "Fullstack developer turned cybersecurity specialist building resilient digital products in Berlin.",
    notice:
      "I combine secure-by-design engineering with hands-on threat response. Choose the track you'd like to explore.",
    personaToggle: {
      label: "Focus area",
      developer: "Developer",
      cyber: "Cybersecurity"
    },
    skillsDrawer: {
      title: "Core skills",
      closeLabel: "Hide skills"
    }
  },
  personas: {
    developer: {
      heroTitle: "Secure-first Fullstack Engineering",
      heroPitch:
        "React, Node.js and cloud-native workflows to ship fast, scalable and secure digital experiences.",
      quickSummary:
        "From TA Europe to Zalando and Hoppipolla, I've delivered production-grade apps, mentoring teams on performance, accessibility and secure coding. I currently upskill in cybersecurity to bridge the gap between product velocity and security posture.",
      primaryCta: {
        label: "Book a discovery call",
        href: "mailto:contact@mahamadicongo.com"
      },
      secondaryCta: {
        label: "Download developer CV",
        href: "/assets/software-dev-cv.pdf",
        download: true
      },
      ribbon: [
        { label: "Secure Coding" },
        { label: "React Applications" },
        { label: "API Design" },
        { label: "Cloud & DevOps" },
        { label: "Performance Tuning" }
      ],
      services: [
        {
          title: "Fullstack Product Delivery",
          description:
            "Design and build end-to-end JavaScript solutions with React, Node.js, Express and MongoDB or PostgreSQL."
        },
        {
          title: "API Architecture & Integrations",
          description:
            "Design RESTful or GraphQL services, document standards, and ensure robust authentication and observability."
        },
        {
          title: "Secure Frontend Systems",
          description:
            "Implement component libraries, design systems and CI pipelines with static analysis and secure coding guardrails."
        },
        {
          title: "Cloud & DevOps Enablement",
          description:
            "Containerize applications, set up CI/CD, and deploy on AWS with focus on cost, resilience and security."
        }
      ],
      projects: [
        {
          title: "TA Europe · Infrastructure Advisory Suite",
          description:
            "Led the modernization of internal dashboards with React, Redux, and Node.js APIs. Reduced loading time by 47% and introduced reusable secure components.",
          stat: "1.9 years",
          media: {
            type: "image",
            src: "/assets/project-dev-taeurope.svg",
            alt: "Dashboard interface for TA Europe platform"
          },
          href: "https://www.taeurope.com",
          hrefLabel: "Project context"
        },
        {
          title: "Zalando SE · Experimentation Platform",
          description:
            "Collaborated on a large-scale experimentation platform, contributing UI modules and refining delivery processes across squads.",
          stat: "4 month internship",
          media: {
            type: "image",
            src: "/assets/project-dev-zalando.svg",
            alt: "Experimentation widgets on Zalando platform"
          },
          href: "https://www.zalando.com",
          hrefLabel: "Company website"
        },
        {
          title: "Portfolio & Open Source",
          description:
            "20+ repositories featuring React, Next.js, and Node.js solutions. Highlights include design systems, dashboard templates and security-focused utilities.",
          stat: "20+ repos",
          media: {
            type: "image",
            src: "/assets/project-dev-oss.svg",
            alt: "Open source projects grid"
          },
          href: "https://github.com/princeblack",
          hrefLabel: "View GitHub"
        }
      ],
      stats: [
        { label: "Production launches", value: "15+" },
        { label: "Years in JS ecosystem", value: "5+" },
        { label: "Secure coding workshops", value: "8" }
      ],
      testimonials: [
        {
          name: "Shobhit Pradhan",
          role: "MBA, M.Eng. Software Engineering, PMP, CSPO, SAFe POPM",
          quote:
            "Collaborating with Mahamadi in our tech department at TA Europe was an absolute pleasure. He transformed intricate designs into intuitive, user-centric interfaces and his deep React expertise accelerated our delivery. Beyond the code, his knowledge sharing and positive attitude strengthened the team — I endorse him wholeheartedly for any front-end role."
        },
        {
          name: "Patrick Da Silva",
          role: "Senior Software Consultant · ex-CTO",
          quote:
            "Mahamadi has always been a positive addition to our team — enthusiastic, a smart problem-solver, and a highly motivated front-end engineer. At Staiy he built UI components from scratch, debugged authentication flows, and improved backend API endpoints, all successfully. If you are looking to hire him, do not miss out."
        }
      ],
      availability:
        "Available for freelance missions, part-time consulting, or Berlin-based full-time roles focused on secure web applications."
    },
    cyber: {
      heroTitle: "Cybersecurity & System Administration",
      heroPitch:
        "Hardening infrastructures, orchestrating detection, and aligning operations with ISO 27001, BSI-Grundschutz and DSGVO.",
      quickSummary:
        "Currently completing the IHK-certified CloudCommand program, specialising in Windows/Linux administration, network security, threat hunting and incident response. I bridge developer experience with security strategy to build resilient environments.",
      primaryCta: {
        label: "Schedule a security assessment",
        href: "mailto:contact@mahamadicongo.com"
      },
      secondaryCta: {
        label: "Download cybersecurity CV",
        href: "/assets/it-security-cv.pdf",
        download: true
      },
      ribbon: [
        { label: "System Hardening" },
        { label: "Threat Hunting" },
        { label: "Incident Response" },
        { label: "Governance & Compliance" },
        { label: "Secure Cloud" }
      ],
      services: [
        {
          title: "Infrastructure Hardening",
          description:
            "Baseline Windows and Linux servers, enforce least privilege, configure patching automation and auditing."
        },
        {
          title: "Security Operations Support",
          description:
            "Implement monitoring playbooks, triage alerts, and coordinate incident response with clear runbooks."
        },
        {
          title: "Risk & Compliance Alignment",
          description:
            "Map controls to ISO 27001, BSI-Grundschutz and GDPR, producing documentation ready for audits."
        },
        {
          title: "Penetration Testing Prep",
          description:
            "Design threat models, coordinate purple-team exercises, and translate findings into actionable backlog items."
        }
      ],
      projects: [
        {
          title: "IHK Abschlussprojekt · Secure Infrastructure Rollout",
          description:
            "Design of a secure-by-default infrastructure blueprint including network segmentation, AD hardening, and SIEM onboarding with full documentation.",
          stat: "In progress",
          media: {
            type: "image",
            src: "/assets/project-cyber-abschluss.svg",
            alt: "Secure network topology diagram"
          },
          href: "#",
          hrefLabel: "Project outline"
        },
        {
          title: "Threat Hunting Labs",
          description:
            "Hands-on labs covering malware analysis, log enrichment, and detection engineering to harden SOC processes.",
          stat: "40+ hunt scenarios",
          media: {
            type: "image",
            src: "/assets/project-cyber-lab.svg",
            alt: "Threat hunting dashboard visualization"
          },
          href: "#",
          hrefLabel: "Lab notes"
        },
        {
          title: "Security Governance Kits",
          description:
            "Template library for ISO 27001 controls, incident response plans, and phishing awareness campaigns for SMEs.",
          stat: "12+ policy kits",
          media: {
            type: "image",
            src: "/assets/project-cyber-governance.svg",
            alt: "Policy documentation binder illustration"
          },
          href: "#",
          hrefLabel: "Request access"
        }
      ],
      stats: [
        { label: "Security certifications", value: "5" },
        { label: "Network playbooks", value: "10+" },
        { label: "Languages", value: "FR / EN / DE" }
      ],
      testimonials: [
        {
          name: "CloudCommand Faculty",
          role: "Training Lead",
          quote:
            "Mahamadi rapidly translates theory into practice, delivering clear documentation and resilient system baselines."
        },
        {
          name: "Freelance Clients",
          role: "SMB & Startups",
          quote:
            "His developer background ensures security controls are realistic, automated, and aligned with shipping product."
        }
      ],
      availability:
        "Open to junior cybersecurity roles, blue-team rotations, and freelance engagements focused on secure infrastructure."
    }
  },
  insightSection: {
    title: "Cross-domain expertise that scales with your ambitions",
    subtitle:
      "Pairing fullstack engineering discipline with cybersecurity rigour to ship features faster — without sacrificing resilience."
  },
  finalCta: {
    title: "Have an ambitious project in mind?",
    subtitle: "Let's architect a secure and elegant solution together.",
    primary: "Start a project",
    secondary: "Download résumé"
  },
  legalPages: {
    impressum: {
      title: "Impressum",
      intro: "Legal disclosure pursuant to § 5 TMG for this website.",
      lastUpdated: "January 2025",
      sections: [
        {
          heading: "Responsible for this website",
          body: [
            "Mahamadi Congo",
            "Berlin, Germany",
            "Email: contact@mahamadicongo.com"
          ]
        },
        {
          heading: "Professional Status",
          body: [
            "Freelance fullstack engineer and cybersecurity specialist.",
            "VAT ID: available upon request.",
            "Supervisory authority: Gewerbeamt Berlin."
          ]
        },
        {
          heading: "Editorial Responsibility",
          body: ["Content responsibility lies with Mahamadi Congo."]
        },
        {
          heading: "EU Dispute Resolution",
          body: [
            "The European Commission provides a platform for online dispute resolution (ODR): https://ec.europa.eu/consumers/odr.",
            "I am neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board."
          ]
        }
      ]
    },
    privacy: {
      title: "Privacy Policy",
      intro: "This statement explains how personal data is processed when you visit this website.",
      lastUpdated: "January 2025",
      sections: [
        {
          heading: "Data Controller",
          body: [
            "Mahamadi Congo",
            "Email: contact@mahamadicongo.com"
          ]
        },
        {
          heading: "Server Logs",
          body: [
            "When you access this website, technical logs (e.g., IP address, browser type, timestamp) may be processed by the hosting provider to ensure security and stability.",
            "These logs are automatically deleted after 30 days."
          ]
        },
        {
          heading: "Contacting Me",
          body: [
            "If you contact me via email, I will process the information you submit solely to handle your request.",
            "Data is deleted once the request is completed unless statutory retention obligations apply."
          ]
        },
        {
          heading: "Your Rights",
          body: [
            "You have the right to access, rectify, erase, or restrict processing of your personal data, as well as the right to data portability.",
            "You can withdraw consent at any time. To exercise these rights, contact me at contact@mahamadicongo.com.",
            "You also have the right to lodge a complaint with a supervisory authority."
          ]
        },
        {
          heading: "Security",
          body: [
            "I apply technical and organisational measures to protect your data against unauthorised access.",
            "Despite these measures, internet-based data transmission may have security gaps."
          ]
        }
      ]
    }
  },
  contact: {
    emailLabel: "Email",
    locationLabel: "Location",
    availabilityLabel: "Availability",
    availability: "Available for freelance contracts and full-time opportunities."
  },
  footer: {
    rights: "© 2025 Mahamadi Congo. All rights reserved.",
    socialLabel: "Connect",
    legal: {
      impressum: "Impressum",
      privacy: "Privacy"
    }
  }
};
