export interface ProjectPlatform {
  description: string
  technologies: string[]
  features: string[]
  results: string[]
}

export interface Project {
  id: string
  title: string
  industry: string
  summary: string
  image: string
  technologies: string[]
  type: "web" | "mobile" | "both"
  overview: string
  challenge: string
  solution: string
  features: string[]
  results: string[]
  longTerm: string
  web?: ProjectPlatform
  mobile?: ProjectPlatform
}

export const projects: Project[] = [
  {
    id: "observability-sre-automation",
    title: "Observability & SRE Automation Platform",
    industry: "DevOps / SRE",
    summary:
      "Designed and standardized Datadog dashboards and built Python automation scripts to reduce manual dashboard creation time from hours to minutes.",
    image: "/datadog-observability-dashboard-monitoring.jpg",
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Next.js",
      "PostgreSQL",
      "Datadog API",
      "AWS",
      "Azure",
      "React Native",
      "Docker",
    ],
    type: "both",
    overview:
      "An enterprise observability and automation platform that standardizes Datadog dashboards, automates monitor creation, and provides mobile tools for SRE teams to visualize dashboards and incident insights.",
    challenge:
      "SRE teams were spending hours manually creating and maintaining Datadog dashboards across multiple environments. Inconsistent dashboard standards led to confusion, and teams lacked mobile access to critical incident data during on-call rotations.",
    solution:
      "Built a comprehensive automation platform using Python and FastAPI to standardize dashboard creation with widgets, monitors, and template variables. Integrated AWS and Azure for secure deployment and secrets management. Developed React Native internal tools for mobile dashboard visualization.",
    features: [],
    results: [],
    longTerm:
      "Platform became the foundation for all observability workflows at BdnT Labs, with continuous expansion of automation capabilities and integration with additional cloud providers.",
    web: {
      description:
        "Web application for automating Datadog dashboard creation and standardization using Python and FastAPI, with React.js/Next.js frontend for configuration and monitoring.",
      technologies: ["Python", "FastAPI", "React.js", "Next.js", "PostgreSQL", "Datadog API", "AWS", "Azure", "Docker"],
      features: [
        "Automated Datadog dashboard generation with standardized templates",
        "Python scripts to sync dashboards and regenerate monitors across environments",
        "API key validation and configuration push automation",
        "AWS and Azure integration for secure deployment workflows",
        "Template variables and layout engines for flexible dashboard design",
        "Dashboard version control and rollback capabilities",
      ],
      results: [
        "Reduced manual dashboard creation time from hours to minutes",
        "Achieved 100% dashboard standardization across teams",
        "Improved SRE team efficiency by 60%",
        "Automated monitor validation preventing configuration errors",
      ],
    },
    mobile: {
      description:
        "React Native mobile application for SRE teams to visualize Datadog dashboards, monitor incidents, and respond to alerts on-the-go.",
      technologies: ["React Native", "Redux", "Datadog API", "AWS", "Push Notifications"],
      features: [
        "Real-time dashboard visualization on mobile devices",
        "Push notifications for critical incidents and alerts",
        "Mobile incident response and acknowledgment",
        "Offline dashboard caching for areas with poor connectivity",
        "Quick access to recent incidents and metrics",
      ],
      results: [
        "Enabled mobile incident response with React Native tools",
        "Improved on-call response time by 40%",
        "100% adoption rate among SRE team members",
      ],
    },
  },
  {
    id: "upadhi-ai-job-portal",
    title: "Upadhi.ai - AI Job Portal Platform",
    industry: "HR Tech / AI",
    summary:
      "Developed a scalable AI-powered job portal platform with React.js, Next.js, and React Native, featuring OpenAI integration for intelligent job discovery.",
    image: "/ai-job-portal-recruitment-platform.jpg",
    technologies: [
      "React Native",
      "Redux",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "GraphQL",
      "MongoDB",
      "Jenkins",
      "SonarQube",
      "AWS",
      "OpenAI",
    ],
    type: "both",
    overview:
      "A comprehensive AI-powered job portal connecting job seekers with opportunities through intelligent matching, featuring web and mobile applications with advanced search, notifications, and OpenAI-powered recommendations.",
    challenge:
      "Traditional job portals overwhelm users with irrelevant listings and lack personalized recommendations. Job seekers needed an intelligent platform that understands their skills and preferences, while employers needed better candidate matching.",
    solution:
      "Built a full-stack platform with React.js and Next.js frontend, Node.js backend, and React Native mobile apps. Integrated OpenAI for intelligent job matching and resume parsing. Implemented Firebase and AWS services for real-time notifications and secure storage.",
    features: [],
    results: [],
    longTerm:
      "Platform continues to grow with additional AI features, including interview scheduling automation and skill gap analysis for job seekers.",
    web: {
      description:
        "Web platform built with Next.js and Node.js for comprehensive job search, employer dashboards, and AI-powered job recommendations.",
      technologies: ["Next.js", "React.js", "Node.js", "PostgreSQL", "GraphQL", "OpenAI", "AWS", "Jenkins"],
      features: [
        "AI-powered job recommendations using OpenAI",
        "Resume parsing and skill extraction",
        "Advanced job search with filters and saved searches",
        "Employer dashboard with candidate analytics",
        "Application tracking system (ATS) integration",
        "GraphQL APIs for efficient data fetching",
      ],
      results: [
        "Improved job matching accuracy by 45% with AI integration",
        "Achieved high code quality standards through Jenkins and SonarQube",
        "Supported thousands of job listings and applications",
        "Reduced time-to-hire for employers by 30%",
      ],
    },
    mobile: {
      description:
        "Cross-platform mobile app built with React Native for on-the-go job searching, applications, and real-time notifications.",
      technologies: ["React Native", "Redux", "GraphQL", "AWS SNS", "Firebase", "Push Notifications"],
      features: [
        "Real-time job alerts via AWS SNS and push notifications",
        "One-tap job applications with saved profiles",
        "In-app chat with recruiters",
        "Offline job bookmarking and resume access",
        "Location-based job recommendations",
      ],
      results: [
        "Successfully launched on iOS and Android platforms",
        "Achieved 4.5+ star rating on app stores",
        "50% of job applications submitted via mobile",
        "Daily active user engagement increased by 35%",
      ],
    },
  },
  {
    id: "execera-ai-governance",
    title: "Execera.ai - Board Governance & Agentic Intelligence Platform",
    industry: "Enterprise / AI",
    summary:
      "Architected an enterprise governance platform using multi-agent AI orchestration, vector databases, and FastAPI microservices for meetings, agendas, and intelligent insights.",
    image: "/board-governance-ai-platform-meetings.jpg",
    technologies: [
      "Python",
      "FastAPI",
      "Django",
      "React.js",
      "Next.js 14",
      "PostgreSQL",
      "pgvector",
      "Qdrant",
      "Celery",
      "Redis",
      "Groq",
      "OpenAI",
      "AWS",
      "GCP",
    ],
    type: "web",
    overview:
      "An advanced board governance platform leveraging multi-agent AI to provide intelligent insights, document analysis, and risk detection for enterprise board meetings and decision-making processes.",
    challenge:
      "Board members struggle with information overload from lengthy documents and need quick insights for strategic decisions. Manual document review is time-consuming, and critical risks can be overlooked in complex board materials.",
    solution:
      "Designed modular FastAPI microservices with vector-based ingestion pipelines using pgvector and Qdrant. Integrated Groq and OpenAI for document summarization, Q&A, and risk detection. Built real-time dashboards with PDF viewers and highlight systems.",
    features: [
      "Multi-agent AI orchestration for intelligent document analysis",
      "Vector-based document ingestion with pgvector and Qdrant",
      "Real-time document Q&A and summarization using LLMs",
      "Automated risk detection and compliance monitoring",
      "Meeting agenda management with AI-powered insights",
      "Celery-based async pipelines for document processing",
    ],
    results: [
      "Reduced document review time by 70%",
      "Improved LLM accuracy through optimized RAG pipelines",
      "Reduced latency and increased throughput for real-time queries",
      "Automated risk detection catching 95% of compliance issues",
      "Enhanced board decision-making with AI-powered insights",
    ],
    longTerm:
      "Platform expanded to serve multiple enterprise clients with continuous improvements in AI accuracy and additional governance features.",
  },
  {
    id: "ists-scholarship-tracking",
    title: "ISTS - Intelligent Scholarship Tracking System",
    industry: "Education / Government",
    summary:
      "Built an end-to-end scholarship lifecycle platform with Django DRF, scoring rubrics, fraud detection, and React/Next.js portals for applicants, evaluators, and admins.",
    image: "/scholarship-management-education-platform.jpg",
    technologies: ["Python", "Django", "DRF", "FastAPI", "PostgreSQL", "Redis", "Celery", "AWS", "React.js", "Next.js"],
    type: "web",
    overview:
      "A comprehensive scholarship management system streamlining the entire lifecycle from application submission to approval, featuring automated scoring, fraud detection, and multi-portal architecture.",
    challenge:
      "Manual scholarship processing was slow, error-prone, and lacked transparency. Evaluators struggled with inconsistent scoring methods, and administrators needed better visibility into application pipelines and fraud detection.",
    solution:
      "Developed Django DRF workflows with standardized scoring rubrics and automated fraud detection algorithms. Created separate React/Next.js portals for applicants, evaluators, and administrators. Implemented FastAPI microservices for real-time scoring and document validation.",
    features: [
      "Automated application scoring with configurable rubrics",
      "AI-powered fraud detection and document validation",
      "Multi-portal architecture for different user roles",
      "Real-time scoring and analytics dashboards",
      "AWS S3 integration for secure document storage",
      "Automated notifications via AWS SES",
    ],
    results: [
      "Reduced scholarship processing time by 80%",
      "Achieved 98% fraud detection accuracy",
      "Processed thousands of applications efficiently",
      "Improved scoring consistency across evaluators",
      "Enhanced transparency with real-time status tracking",
    ],
    longTerm:
      "System continues to manage scholarship programs with ongoing enhancements in AI-powered evaluation and expanded integration with educational institutions.",
  },
  {
    id: "sosin-ias-exam-platform",
    title: "SOSIN IAS - Group-Based Mock Test Platform",
    industry: "Education Technology",
    summary:
      "Built a cross-platform mobile application for UPSC exam preparation with real-time collaboration, analytics, and React.js web dashboards.",
    image: "/exam-preparation-mock-test-mobile-app.jpg",
    technologies: [
      "Python",
      "Django",
      "React Native",
      "React.js",
      "Node.js",
      "PostgreSQL",
      "GraphQL",
      "AWS Lambda",
      "S3",
      "DynamoDB",
    ],
    type: "both",
    overview:
      "A comprehensive exam preparation platform for UPSC aspirants featuring group-based mock tests, real-time collaboration, detailed analytics, and cross-platform mobile and web applications.",
    challenge:
      "UPSC aspirants needed a platform for realistic exam simulation with peer collaboration and detailed performance analytics. Existing solutions lacked mobile-first experiences and real-time features for group study sessions.",
    solution:
      "Developed React Native apps for iOS and Android with real-time collaboration features. Built React.js web dashboards for exam management and student analytics. Implemented Django backend with AWS Lambda for scalable serverless functions.",
    features: [],
    results: [],
    longTerm:
      "Platform continues to serve UPSC aspirants with regular content updates and additional features for personalized learning paths.",
    web: {
      description:
        "Web dashboard built with React.js for exam creation, management, and detailed student analytics with administrative controls.",
      technologies: ["React.js", "Django", "Node.js", "PostgreSQL", "GraphQL", "AWS Lambda"],
      features: [
        "Exam creation and management interface",
        "Detailed performance analytics and progress tracking",
        "Student management and group organization",
        "Question bank management with categories",
        "Real-time exam monitoring dashboard",
        "Comprehensive reports and insights",
      ],
      results: [
        "Enabled efficient exam management for administrators",
        "Provided detailed analytics for performance improvement",
        "Reduced exam setup time by 70%",
        "Improved content quality with analytics-driven insights",
      ],
    },
    mobile: {
      description:
        "Cross-platform mobile application built with React Native for taking mock tests, collaborating with peers, and tracking exam preparation progress.",
      technologies: ["React Native", "Redux", "GraphQL", "AWS Lambda", "DynamoDB", "Push Notifications"],
      features: [
        "Group-based mock tests with real-time collaboration",
        "Offline exam support with auto-sync",
        "Performance tracking and progress visualization",
        "Peer comparison and leaderboards",
        "Push notifications for exam reminders",
        "Dark mode for comfortable reading during long study sessions",
      ],
      results: [
        "Successfully launched iOS and Android applications",
        "Supported thousands of concurrent users during mock tests",
        "Achieved 99.5% uptime during critical exam periods",
        "Improved student engagement with group study features",
      ],
    },
  },
  {
    id: "rectra-josh-fan-apps",
    title: "Rectra & Josh Fan Apps - Entertainment Platforms",
    industry: "Entertainment / Media",
    summary:
      "Developed cross-platform React Native apps with in-app purchases, video playback, chat support, and recommendation features, optimized for high concurrency.",
    image: "/video-streaming-entertainment-mobile-app.jpg",
    technologies: ["React Native", "Node.js", "Python", "Django", "AWS", "Kubernetes", "Redis"],
    type: "mobile",
    overview:
      "Entertainment mobile applications featuring video streaming, discovery, social features, and personalized recommendations, built with React Native for cross-platform deployment.",
    challenge:
      "Building engaging entertainment apps that handle high-traffic video streaming, provide smooth user experiences, and support monetization through in-app purchases while maintaining low latency.",
    solution:
      "Developed React Native applications with optimized video playback, efficient caching strategies, and seamless in-app purchase flows. Implemented backend services with Node.js and Python/Django, deployed on Kubernetes for high availability. Used Redis for caching and session management.",
    features: [
      "High-quality video playback with adaptive streaming",
      "Personalized content recommendations",
      "In-app purchases and subscription management",
      "Real-time chat and social features",
      "User onboarding and profile customization",
      "Kubernetes orchestration for scalability",
    ],
    results: [
      "Supported high concurrent users with minimal latency",
      "Achieved smooth video playback on various network conditions",
      "Implemented successful monetization through in-app purchases",
      "Enhanced user engagement with recommendation algorithms",
      "Maintained 99.9% uptime with Kubernetes orchestration",
    ],
    longTerm: "Apps continue to grow user base with regular feature updates and performance optimizations.",
  },
]
