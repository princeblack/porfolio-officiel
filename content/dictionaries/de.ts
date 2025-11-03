import type { Dictionary } from "@/content/types";

export const dictionary: Dictionary = {
  locale: "de",
  nav: {
    brand: "Mahamadi Congo",
    links: [
      { href: "#services", label: "Leistungen" },
      { href: "#projects", label: "Projekte" },
      { href: "#insights", label: "Expertise" },
      { href: "#testimonials", label: "Feedback" }
    ],
    contact: "Kontakt"
  },
  hero: {
    greeting: "Hallo, ich bin Mahamadi Congo",
    tagline:
      "Fullstack-Entwickler und angehender Cybersecurity-Spezialist – ich entwickle belastbare digitale Produkte in Berlin.",
    notice:
      "Ich verbinde Secure-by-Design-Engineering mit praxisnaher Incident Response. Wähle, welchen Schwerpunkt du entdecken möchtest.",
    personaToggle: {
      label: "Schwerpunkt",
      developer: "Entwicklung",
      cyber: "Cybersecurity"
    },
    skillsDrawer: {
      title: "Kernkompetenzen",
      closeLabel: "Skills ausblenden"
    }
  },
  personas: {
    developer: {
      heroTitle: "Secure-first Fullstack Engineering",
      heroPitch:
        "React, Node.js und Cloud-Workflows für schnelle, skalierbare und sichere Anwendungen.",
      quickSummary:
        "Bei TA Europe, Zalando und Hoppipolla habe ich produktionsreife Anwendungen geliefert, Teams zu Performance, Accessibility und Secure Coding begleitet und Design-Systeme aufgebaut. Aktuell vertiefe ich Cybersecurity, um Geschwindigkeit und Sicherheit zusammenzuführen.",
      primaryCta: {
        label: "Kennenlerngespräch buchen",
        href: "mailto:contact@mahamadicongo.com"
      },
      secondaryCta: {
        label: "Developer-CV herunterladen",
        href: "/assets/software-dev-cv.pdf",
        download: true
      },
      ribbon: [
        { label: "Secure Coding" },
        { label: "React-Anwendungen" },
        { label: "API-Design" },
        { label: "Cloud & DevOps" },
        { label: "Performance" }
      ],
      services: [
        {
          title: "Fullstack Produktentwicklung",
          description:
            "Konzeption und Umsetzung moderner JavaScript-Lösungen mit React, Node.js, Express sowie MongoDB oder PostgreSQL."
        },
        {
          title: "API-Architektur & Integrationen",
          description:
            "REST- oder GraphQL-Schnittstellen inkl. Authentifizierung, Observability und verständlicher Dokumentation."
        },
        {
          title: "Sichere Frontend-Systeme",
          description:
            "Design-Systeme, Komponent-Bibliotheken und CI-Pipelines mit automatischen Security-Checks und Tests."
        },
        {
          title: "Cloud- & DevOps-Enablement",
          description:
            "Container, CI/CD und Bereitstellung auf AWS mit Fokus auf Kosten, Resilienz und Sicherheit."
        }
      ],
      projects: [
        {
          title: "TA Europe · Infrastructure Advisory Suite",
          description:
            "Modernisierung interner Dashboards mit React, Redux und Node.js. Ladezeiten um 47 % reduziert und wiederverwendbare sichere Komponenten eingeführt.",
          stat: "1,9 Jahre",
          media: {
            type: "image",
            src: "/assets/project-dev-taeurope.svg",
            alt: "Dashboard-Interface der TA-Europe-Plattform"
          },
          href: "https://www.taeurope.com",
          hrefLabel: "Projektkontext"
        },
        {
          title: "Zalando SE · Experimentation Platform",
          description:
            "Mitentwicklung einer großskaligen Experimentierplattform – UI-Module geliefert und Lieferprozesse zwischen Squads abgestimmt.",
          stat: "4 Monate",
          media: {
            type: "image",
            src: "/assets/project-dev-zalando.svg",
            alt: "Experiment-Widgets auf der Zalando-Plattform"
          },
          href: "https://www.zalando.com",
          hrefLabel: "Unternehmensseite"
        },
        {
          title: "Portfolio & Open Source",
          description:
            "20+ Repositories mit React-, Next.js- und Node.js-Solutions: Design-Systeme, Dashboard-Templates und Security-orientierte Tools.",
          stat: "20+ Repos",
          media: {
            type: "image",
            src: "/assets/project-dev-oss.svg",
            alt: "Grid aus Open-Source-Projekten"
          },
          href: "https://github.com/princeblack",
          hrefLabel: "GitHub öffnen"
        }
      ],
      stats: [
        { label: "Produktiv-Launches", value: "15+" },
        { label: "Jahre im JS-Ökosystem", value: "5+" },
        { label: "Secure Coding Workshops", value: "8" }
      ],
      testimonials: [
        {
          name: "Shobhit Pradhan",
          role: "MBA, M.Eng. Software Engineering, PMP, CSPO, SAFe POPM",
          quote:
            "Die Zusammenarbeit mit Mahamadi in unserem Tech-Team bei TA Europe war eine Freude. Er verwandelt komplexe Designs in intuitive, nutzerzentrierte Interfaces und beschleunigte dank seiner tiefen React-Expertise unsere Auslieferung. Sein Wissenstransfer und seine positive Art stärkten den Teamzusammenhalt – ich empfehle ihn für jede Frontend-Rolle."
        },
        {
          name: "Patrick Da Silva",
          role: "Senior Software Consultant · Ex-CTO",
          quote:
            "Mahamadi war stets eine Bereicherung für unser Team – enthusiastisch, lösungsorientiert und hoch motiviert als Frontend Engineer. Bei Staiy entwickelte er UI-Komponenten von Grund auf, behob Authentifizierungsprobleme und arbeitete erfolgreich an Backend-Endpoints. Wer ihn einstellen möchte, sollte die Chance nicht verpassen."
        }
      ],
      availability:
        "Verfügbar für Freelance-Mandate, Teilzeit-Consulting oder Festanstellung in Berlin mit Fokus auf sichere Webanwendungen."
    },
    cyber: {
      heroTitle: "Cybersecurity & Systemadministration",
      heroPitch:
        "Härtung von Infrastrukturen, Detection-Orchestrierung und Compliance nach ISO 27001, BSI-Grundschutz und DSGVO.",
      quickSummary:
        "Kurz vor Abschluss des IHK-zertifizierten CloudCommand-Programms mit Schwerpunkt Windows/Linux-Administration, Netzwerksicherheit, Threat Hunting und Incident Response. Ich verbinde Entwickler-Background mit Security-Strategie für belastbare Umgebungen.",
      primaryCta: {
        label: "Security-Check vereinbaren",
        href: "mailto:contact@mahamadicongo.com"
      },
      secondaryCta: {
        label: "Cybersecurity-CV herunterladen",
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
          title: "Infrastruktur-Härtung",
          description:
            "Baseline für Windows- und Linux-Server, Least-Privilege-Modelle, Patch-Automatisierung und Auditing."
        },
        {
          title: "Security Operations Support",
          description:
            "Monitoring-Playbooks etablieren, Alerts triagieren und Incident-Response-Einsätze mit klaren Runbooks koordinieren."
        },
        {
          title: "Risiko- & Compliance-Alignment",
          description:
            "Kontrollen nach ISO 27001, BSI-Grundschutz und DSGVO abbilden und auditfähige Dokumentation erstellen."
        },
        {
          title: "Penetrationtest-Vorbereitung",
          description:
            "Threat Models aufsetzen, Purple-Team-Exercises planen und Findings in umsetzbare Backlog-Items übersetzen."
        }
      ],
      projects: [
        {
          title: "IHK-Abschlussprojekt · Sichere Infrastruktur",
          description:
            "Entwurf eines sicheren Infrastruktur-Blueprints inkl. Netzwerksegmentierung, AD-Härtung und SIEM-Onboarding mit vollständiger Dokumentation.",
          stat: "in Arbeit",
          media: {
            type: "image",
            src: "/assets/project-cyber-abschluss.svg",
            alt: "Diagramm einer sicheren Netzwerk-Topologie"
          },
          href: "#",
          hrefLabel: "Projektüberblick"
        },
        {
          title: "Threat-Hunting-Labs",
          description:
            "Hands-on Labs zu Malware-Analyse, Log-Anreicherung und Detection Engineering für robuste SOC-Prozesse.",
          stat: "40+ Szenarien",
          media: {
            type: "image",
            src: "/assets/project-cyber-lab.svg",
            alt: "Threat-Hunting-Dashboard"
          },
          href: "#",
          hrefLabel: "Lab-Notizen"
        },
        {
          title: "Security Governance Kits",
          description:
            "Vorlagenbibliothek für ISO-27001-Kontrollen, Incident-Response-Pläne und Phishing-Awareness-Kampagnen für KMU.",
          stat: "12+ Policies",
          media: {
            type: "image",
            src: "/assets/project-cyber-governance.svg",
            alt: "Illustration von Sicherheitsdokumenten"
          },
          href: "#",
          hrefLabel: "Zugang anfragen"
        }
      ],
      stats: [
        { label: "Security-Zertifizierungen", value: "5" },
        { label: "Netzwerk-Playbooks", value: "10+" },
        { label: "Sprachen", value: "FR / EN / DE" }
      ],
      testimonials: [
        {
          name: "CloudCommand Faculty",
          role: "Training Lead",
          quote:
            "Mahamadi setzt Theorie schnell in Praxis um, liefert klare Dokumentation und robuste System-Baselines."
        },
        {
          name: "Freelance-Kunden",
          role: "KMU & Start-ups",
          quote:
            "Dank Entwickler-Hintergrund sind Security-Maßnahmen realistisch, automatisiert und produktionsnah."
        }
      ],
      availability:
        "Offen für Junior-Cybersecurity-Rollen, Blue-Team-Rotationen und Freelance-Mandate rund um sichere Infrastrukturen."
    }
  },
  insightSection: {
    title: "Domainübergreifende Expertise für ambitionierte Teams",
    subtitle:
      "Ich verbinde Fullstack-Engineering mit Cybersecurity, um Features schneller und sicherer in Produktion zu bringen."
  },
  finalCta: {
    title: "Ein ambitioniertes Projekt geplant?",
    subtitle: "Lass uns gemeinsam eine sichere und elegante Lösung gestalten.",
    primary: "Projekt starten",
    secondary: "Lebenslauf herunterladen"
  },
  legalPages: {
    impressum: {
      title: "Impressum",
      intro: "Pflichtangaben gemäß § 5 TMG für diese Website.",
      lastUpdated: "Januar 2025",
      sections: [
        {
          heading: "Verantwortlich für den Inhalt",
          body: [
            "Mahamadi Congo",
            "Berlin, Deutschland",
            "E-Mail: contact@mahamadicongo.com"
          ]
        },
        {
          heading: "Beruflicher Status",
          body: [
            "Freiberuflicher Fullstack Engineer und Cybersecurity-Spezialist.",
            "USt-IdNr.: auf Anfrage erhältlich.",
            "Zuständige Aufsichtsbehörde: Gewerbeamt Berlin."
          ]
        },
        {
          heading: "Redaktionelle Verantwortung",
          body: ["Für die Inhalte dieser Website ist Mahamadi Congo verantwortlich."]
        },
        {
          heading: "EU-Streitschlichtung",
          body: [
            "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr.",
            "Ich bin weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen."
          ]
        }
      ]
    },
    privacy: {
      title: "Datenschutzerklärung",
      intro: "Diese Erklärung informiert darüber, wie personenbezogene Daten beim Besuch dieser Website verarbeitet werden.",
      lastUpdated: "Januar 2025",
      sections: [
        {
          heading: "Verantwortliche Stelle",
          body: [
            "Mahamadi Congo",
            "E-Mail: contact@mahamadicongo.com"
          ]
        },
        {
          heading: "Server-Logfiles",
          body: [
            "Beim Aufruf der Website verarbeitet der Hosting-Provider technische Protokolle (z. B. IP-Adresse, Browsertyp, Zeitpunkt), um Sicherheit und Stabilität zu gewährleisten.",
            "Diese Logfiles werden automatisch nach 30 Tagen gelöscht."
          ]
        },
        {
          heading: "Kontaktaufnahme",
          body: [
            "Wenn Sie per E-Mail Kontakt aufnehmen, verarbeite ich die übermittelten Angaben ausschließlich zur Bearbeitung der Anfrage.",
            "Die Daten werden nach Abschluss der Anfrage gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen."
          ]
        },
        {
          heading: "Ihre Rechte",
          body: [
            "Sie haben das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung sowie das Recht auf Datenübertragbarkeit.",
            "Eine erteilte Einwilligung können Sie jederzeit widerrufen. Wenden Sie sich dazu an contact@mahamadicongo.com.",
            "Zudem haben Sie das Recht auf Beschwerde bei einer Aufsichtsbehörde."
          ]
        },
        {
          heading: "Sicherheit",
          body: [
            "Ich treffe technische und organisatorische Maßnahmen, um Ihre Daten vor unbefugtem Zugriff zu schützen.",
            "Dennoch kann die Datenübertragung im Internet Sicherheitslücken aufweisen."
          ]
        }
      ]
    }
  },
  contact: {
    emailLabel: "E-Mail",
    locationLabel: "Standort",
    availabilityLabel: "Verfügbarkeit",
    availability: "Verfügbar für Freelance- und Festanstellungen."
  },
  footer: {
    rights: "© 2025 Mahamadi Congo. Alle Rechte vorbehalten.",
    socialLabel: "Netzwerk",
    legal: {
      impressum: "Impressum",
      privacy: "Datenschutz"
    }
  }
};
