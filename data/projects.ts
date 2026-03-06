export type ProjectCategory = "Frontend" | "Backend" | "DevOps";

export interface CaseStudySection {
  heading: string;
  content: string;
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  role: string;
  year: string;
  tags: string[];
  stack: string[];
  category: ProjectCategory[];
  github: string;
  live: string;
  kpis: { label: string; value: string }[];
  caseStudy: CaseStudySection[];
}

export const projects: Project[] = [
  {
    slug: "azure-enterprise-app",
    name: "Azure Enterprise Application",
    summary:
      "Designed and deployed a secure cloud-backed enterprise application with Azure services and structured API design.",
    role: "Full-Stack Developer",
    year: "2025",
    tags: ["Azure", "Enterprise", "Security"],
    stack: ["C#", ".NET", "Azure Functions", "Azure SQL", "Entity Framework"],
    category: ["Frontend", "Backend", "DevOps"],
    github: "https://github.com/mckalenaidoo",
    live: "https://github.com/mckalenaidoo",
    kpis: [
      { label: "Cloud Services", value: "4" },
      { label: "Core Modules", value: "12" },
      { label: "API Endpoints", value: "30+" }
    ],
    caseStudy: [
      {
        heading: "Problem",
        content:
          "The project required a practical, secure architecture that could scale while staying understandable for academic and stakeholder review."
      },
      {
        heading: "Approach",
        content:
          "Built a clean layered architecture using C# and .NET, then integrated Azure cloud services for storage, processing, and deployment workflows."
      },
      {
        heading: "Outcome",
        content:
          "Delivered a stable application with clear API boundaries, efficient data handling, and cloud-ready deployment structure."
      }
    ]
  },
  {
    slug: "secure-api-crud-suite",
    name: "Secure API CRUD Suite",
    summary:
      "Developed a secure REST API platform with robust CRUD workflows, error handling, and SQL-driven analytics queries.",
    role: "Full-Stack Developer",
    year: "2024",
    tags: ["REST APIs", "SQL", "Security"],
    stack: ["ASP.NET Core", "SQL Server", "Postman", "SSMS", "GitHub"],
    category: ["Backend", "Frontend"],
    github: "https://github.com/mckalenaidoo",
    live: "https://github.com/mckalenaidoo",
    kpis: [
      { label: "CRUD Modules", value: "10+" },
      { label: "Automated Reports", value: "Multiple" },
      { label: "Test Coverage", value: "Core Flows" }
    ],
    caseStudy: [
      {
        heading: "Problem",
        content:
          "Needed a secure and maintainable backend that could support reporting requirements and reliable frontend integration."
      },
      {
        heading: "Approach",
        content:
          "Implemented structured API routing, validation, and standardized error handling with SQL-based reporting queries for insights."
      },
      {
        heading: "Outcome",
        content:
          "Produced a robust backend foundation suitable for enterprise-style workflows and repeatable future development."
      }
    ]
  },
  {
    slug: "softaa-dev-sprint",
    name: "SOFTAA Developer Sprint",
    summary:
      "Completed one month at SOFTAA, contributing to practical development tasks in a real working environment.",
    role: "Developer (1-Month Placement)",
    year: "2025",
    tags: ["Professional Experience", "Teamwork", "Delivery"],
    stack: ["JavaScript", "C#", "Version Control", "Agile Workflows"],
    category: ["Frontend", "Backend"],
    github: "https://github.com/mckalenaidoo",
    live: "https://github.com/mckalenaidoo",
    kpis: [
      { label: "Duration", value: "1 Month" },
      { label: "Team Collaboration", value: "Daily" },
      { label: "Delivery", value: "On Schedule" }
    ],
    caseStudy: [
      {
        heading: "Context",
        content:
          "Worked in a live development setting, applying classroom skills to real timelines, communication standards, and delivery expectations."
      },
      {
        heading: "Contribution",
        content:
          "Supported feature implementation and development tasks while adapting quickly to project standards and team workflows."
      },
      {
        heading: "Learning",
        content:
          "Strengthened practical engineering habits, collaboration skills, and confidence working in professional software environments."
      }
    ]
  }
];

export const projectMap = new Map(projects.map((project) => [project.slug, project]));
