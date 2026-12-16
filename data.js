// ============================================================
//  Edit this file to update your portfolio. No build step needed.
// ============================================================
const portfolio = {
  name: "Chinmaya M",
  role: "DevOps & Cloud Engineer",
  greeting:
    "Computer Science graduate focused on AWS, DevOps and cloud infrastructure. I automate delivery with CI/CD, Docker, Kubernetes, Terraform and GitOps.",
  resume: "", // set to "resume.pdf" to show the download button
  email: "chinmayamadhavan@gmail.com",
  phone: "", // add a number here to show it
  location: "India",

  socials: [
    { name: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/chinmaya-03" },
    { name: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://www.linkedin.com/in/chinmaya-m-831572251/" },
    { name: "Email", icon: "fa-solid fa-envelope", url: "https://mail.google.com/mail/?view=cm&fs=1&to=chinmayamadhavan@gmail.com" },
  ],

  // ---------- "What I do" ----------
  whatIDo: [
    {
      title: "DevOps & Cloud",
      points: [
        "⚡ Build automated CI/CD pipelines with Jenkins and GitHub Actions",
        "⚡ Provision AWS infrastructure as code with reusable Terraform modules",
        "⚡ Ship containers to Kubernetes (EKS) with Helm and GitOps via ArgoCD",
        "⚡ Add security gates (Trivy, SonarQube, OWASP) and monitoring (Prometheus, Grafana)",
      ],
      icons: [
        ["Amazon Web Services", "devicon-amazonwebservices-plain-wordmark"],
        ["Docker", "devicon-docker-plain"],
        ["Kubernetes", "devicon-kubernetes-plain"],
        ["Terraform", "devicon-terraform-plain"],
        ["Jenkins", "devicon-jenkins-line"],
        ["ArgoCD", "devicon-argocd-plain"],
        ["Helm", "devicon-helm-plain"],
        ["Prometheus", "devicon-prometheus-original"],
        ["Grafana", "devicon-grafana-plain"],
        ["Linux", "devicon-linux-plain"],
        ["Bash", "devicon-bash-plain"],
        ["GitHub Actions", "devicon-githubactions-plain"],
        ["Git", "devicon-git-plain"],
        ["Python", "devicon-python-plain"],
      ],
    },
  ],

  // ---------- Skill groups ----------
  skillGroups: [
    { name: "Cloud", items: ["AWS EC2", "VPC", "ALB", "EKS", "S3", "IAM", "RDS", "DynamoDB", "CloudFront", "Lambda", "API Gateway"] },
    { name: "CI/CD & GitOps", items: ["Jenkins", "Git", "GitHub", "GitHub Actions", "ArgoCD"] },
    { name: "Containers & Orchestration", items: ["Docker", "Docker Compose", "Kubernetes", "Helm"] },
    { name: "Infrastructure as Code", items: ["Terraform"] },
    { name: "DevSecOps", items: ["Trivy", "SonarQube", "OWASP Dependency-Check"] },
    { name: "Observability", items: ["Prometheus", "Grafana", "CloudWatch"] },
    { name: "Networking", items: ["VPC", "Public/Private Subnets", "CIDR", "Security Groups", "Load Balancers"] },
    { name: "Languages & Scripting", items: ["Python", "Java", "JavaScript (ES6+)", "SQL", "Bash", "HTML", "CSS"] },
    { name: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  ],

  education: [
    {
      school: "VIT Bhopal University",
      degree: "B.Tech in Computer Science and Engineering",
      duration: "2022 – 2026",
      detail: "CGPA: 8.2 / 10",
    },
  ],

  experience: [
    {
      company: "Slash Mark IT Solutions (OPC) Pvt. Ltd.",
      role: "SDE Intern",
      duration: "Apr 2026 – Jun 2026",
      points: [
        "Converted client project requirements into full-stack features using React, Node.js, Express.js and MongoDB, delivering working modules on schedule.",
        "Secured application data by building REST APIs with CRUD operations and JWT-based authentication, restricting access to authorized users only.",
        "Improved release stability by testing API workflows in Postman and resolving frontend–backend integration issues before deployment.",
      ],
    },
  ],

  // Set "github" / "demo" to a URL to show the button, or "" to hide it.
  projectGroups: [
    {
      title: "DevOps & Cloud Projects",
      projects: [
        {
          name: "OpsDesk: End-to-End DevOps Pipeline on EKS",
          tech: ["Jenkins", "Docker", "Kubernetes", "AWS EKS", "Helm", "ArgoCD", "Trivy", "SonarQube", "Prometheus", "Grafana"],
          points: [
            "Built a Jenkins pipeline that scans, tests and builds a MERN app, running 130 automated tests with Trivy and SonarQube checks.",
            "Deployed to AWS EKS through GitOps with Helm and ArgoCD, so Jenkins never needs access to the cluster.",
            "Scaled from 2 to 5 pods in about 30 seconds under load, with Grafana dashboards and email alerts from Alertmanager.",
          ],
          github: "https://github.com/chinmaya-03/OpsDesk",
          demo: "",
        },
        {
          name: "Multi-Environment AWS Infrastructure with Terraform",
          tech: ["Terraform", "AWS EC2", "S3", "DynamoDB", "Security Groups", "nginx"],
          points: [
            "Wrote one reusable Terraform module that creates separate dev, staging and production environments on AWS.",
            "Sized each environment separately: one EC2 instance for dev and staging, two with larger disks for production.",
            "Provisioned EC2 with nginx, S3, DynamoDB and security groups, with SSH limited to a single IP address.",
          ],
          github: "https://github.com/chinmaya-03/terraform-multi-env",
          demo: "",
        },
        {
          name: "Serverless Lead Capture on AWS",
          tech: ["Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront", "SES", "IAM"],
          points: [
            "Built a serverless backend with API Gateway and Lambda that validates each lead and stores it in DynamoDB.",
            "Served the site over HTTPS with CloudFront from a private S3 bucket, using Origin Access Control.",
            "Sent email notifications through SES and gave the Lambda role least-privilege IAM permissions.",
          ],
          github: "https://github.com/chinmaya-03/serverless-lead-capture-aws",
          demo: "",
        },
      ],
    },
    // Add more groups here later, e.g. { title: "Other Projects", projects: [ ... ] },
  ],

  certifications: [
    {
      title: "AWS Solutions Architect – Associate",
      issuer: "Certification Program, Ethnus (VIT) · Apr 2025",
      icon: "fa-brands fa-aws",
    },
    {
      title: "Full-Stack Certification (MERN)",
      issuer: "Ethnus",
      icon: "fa-solid fa-layer-group",
    },
  ],
};
