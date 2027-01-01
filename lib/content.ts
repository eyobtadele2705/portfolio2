// All the text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Eyob Tadele",
  headline: "Backend engineer for payments and telecom",
  intro:
    "I build secure Java and Spring Boot microservices. I currently lead a team of 7+ backend developers at Safaricom Ethiopia, and I have integrated around 10 payment gateways at Flocash.",
  location: "Addis Ababa, Ethiopia",
  email: "eyobtadele2705@gmail.com",
  phone: "+251913561981",
  github: "https://github.com/eyobtadele2705",
  linkedin: "https://www.linkedin.com/in/eyob-tadele-103764216/",
  cv: "/Eyob_Tadele_CV.pdf",
  photo: "/eyob-profile.jpg",
}

export const navItems = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

export const experiences = [
  {
    title: "Spring Boot Developer",
    company: "Safaricom Ethiopia",
    period: "Aug 2025 to present",
    location: "Addis Ababa, Ethiopia",
    points: [
      "Lead a team of 7+ backend developers delivering services for the Sales and Distribution Department.",
      "Carry out system design and architecture reviews for Spring Boot microservices.",
      "Develop fast, reliable backend services and keep the microservices stable and secure.",
      "Integrate third-party systems through REST and SOAP APIs, including payment services.",
      "Containerize services and set up CI/CD pipelines.",
      "Document APIs with Swagger and OpenAPI.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    company: "Flocash",
    period: "Oct 2022 to present",
    location: "Remote",
    points: [
      "Integrated around 10 domestic and international payment gateways, including transaction processing.",
      "Design and develop REST and SOAP APIs with Java Spring Boot and FastAPI.",
      "Secure APIs with OAuth and SAML.",
      "Build web interfaces with Angular, React and JavaScript.",
      "Deploy and orchestrate containers with Docker and Kubernetes.",
      "Contribute to CI/CD pipelines with Jenkins and code quality checks with SonarQube.",
      "Work with PostgreSQL, MySQL, Oracle and MongoDB.",
    ],
  },
]

// Add a `link` to any project to show a "View project" link under it.
export const projects: {
  title: string
  description: string
  technologies: string[]
  link?: string
}[] = [
  {
    title: "One Platform App",
    description:
      "A central backend for sales and distribution across multiple regions and sites. It covers user management, onboarding, inventory, third-party integrations, and point of sale for physical and non-physical stock.",
    technologies: ["Spring Boot", "PostgreSQL", "REST APIs", "Microservices"],
  },
  {
    title: "Issuer App",
    description:
      "A full-stack card management system. It handles user authentication, card issuing and registration, payments, deposits and transaction logs, and connects to jCard and external card processors.",
    technologies: ["Spring Boot", "Flutter", "PostgreSQL", "Docker"],
  },
  {
    title: "Payment and API integration",
    description:
      "Connects payment processing and other third-party services to a financial application, with secure data flow between systems.",
    technologies: ["Spring Boot", "PostgreSQL", "Maven"],
  },
  {
    title: "API Testing Framework",
    description: "An automated testing framework for REST APIs, with detailed reports and CI/CD integration.",
    technologies: ["Java", "Selenium", "Robot Framework", "Jenkins", "Docker"],
  },
]

export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "C++", "HTML", "CSS"] },
  { group: "Backend", items: ["Spring Boot", "Spring Cloud", "FastAPI", "Maven"] },
  { group: "Web and mobile", items: ["Angular", "React", "Next.js", "Flutter"] },
  { group: "APIs and security", items: ["REST", "SOAP", "OAuth2", "SAML", "JWT", "Swagger / OpenAPI"] },
  { group: "Payments", items: ["Gateway integration", "Card issuing", "Transaction processing"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Cassandra", "CockroachDB"] },
  { group: "DevOps", items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "SonarQube", "Git"] },
  { group: "Monitoring", items: ["ELK Stack", "Grafana", "Grafana Alloy", "Prometheus", "Loki"] },
  { group: "Testing", items: ["JUnit", "Selenium", "Robot Framework", "Functional testing"] },
]

export const education = {
  degree: "BSc in Software Engineering",
  school: "Addis Ababa Science and Technology University",
  year: "Graduated 2021",
  gpa: "GPA 3.61 / 4.0",
}
