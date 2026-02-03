import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, GitBranch, Shield, Code2, Server, Database, Lock, Terminal, Layers, CheckCircle, Users, FileText } from 'lucide-react';

const TechnicalSkills = () => {
  const categories = [
    {
      title: "Cloud & Infrastructure",
      icon: <Cloud className="w-6 h-6" />,
      skills: [
        "AWS (EC2, EKS, RDS, VPC, CloudFormation, CDK)",
        "Azure (DevOps, AKS, App Service, Key Vault, SQL, Databricks)",
        "GCP (Compute, Cloud Storage, BigQuery)",
        "Infrastructure as Code (Terraform, CloudFormation, ARM/Bicep)",
        "Kubernetes (EKS, AKS)",
        "Docker",
        "Network design (VPC, VNet, load balancing, auto-scaling)",
        "Linux Administration (Ubuntu, Red Hat, CentOS)",
        "System Administration (Linux, macOS)"
      ],
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "DevOps & CI/CD",
      icon: <GitBranch className="w-6 h-6" />,
      skills: [
        "Jenkins",
        "AWS CodePipeline",
        "GitHub Actions",
        "Azure DevOps",
        "Terraform",
        "Ansible",
        "GitOps",
        "Workflow automation",
        "Automated testing (Selenium, Robot Framework)",
        "Workflow & process automation",
        "Jira automation & workflow optimization"
      ],
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      title: "Security & Compliance",
      icon: <Shield className="w-6 h-6" />,
      skills: [
        "IAM/RBAC",
        "OAuth2, OIDC, JWT, mTLS",
        "Encryption (at-rest, in-transit)",
        "Secrets management (Vault)",
        "CDR, ACCC, ISM, PSPF",
         "ISM, PSPF, Essential 8",
        "Healthcare privacy frameworks",
        "Defence security standards (OPSEC)",
        "NV1 security clearance (Active)"
      ],
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Languages & Tools",
      icon: <Terminal className="w-6 h-6" />,
      skills: [
        "Java (Spring Boot)",
        "Python",
        "Bash/Shell scripting",
        "PostgreSQL",
        "MongoDB",
        "DynamoDB",
        "SQL Server / Azure SQL",
        "Time-Series Databases (InfluxDB, TimescaleDB)"
      ],
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      title: "Architecture & Design",
      icon: <Layers className="w-6 h-6" />,
      skills: [
        "End-to-end system architecture design",
        "Microservices architecture patterns",
        "API design (RESTful, OpenAPI 3.0)",
        "BPMN process modelling",
        "Cloud migration strategy & execution",
        "Infrastructure security architecture",
        "Disaster recovery & high availability design",
        "Technical documentation (Confluence, architecture diagrams)"
      ],
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      title: "Testing & Quality Assurance",
      icon: <CheckCircle className="w-6 h-6" />,
      skills: [
        "API testing (Postman, REST Client)",
        "Test automation (Robot Framework, Selenium, Jest)",
        "Integration testing (TypeScript Jest)",
        "Security testing (SAST, DAST, Snyk)",
        "Performance testing",
        "Regression test automation",
        "CI/CD pipeline testing integration"
      ],
      color: "text-rose-600",
      bg: "bg-rose-50"
    },
    {
      title: "Leadership & Stakeholder Management",
      icon: <Users className="w-6 h-6" />,
      skills: [
        "C-level executive advisory & consulting",
        "Technical workshops & training facilitation",
        "Team mentoring & capability uplift",
        "Client relationship management",
        "Stakeholder presentations & briefings",
        "Cross-functional team collaboration",
        "Technical steering committees",
        "Risk & compliance advisory"
      ],
      color: "text-cyan-600",
      bg: "bg-cyan-50"
    },
    {
      title: "Documentation & Collaboration",
      icon: <FileText className="w-6 h-6" />,
      skills: [
        "Technical documentation (Confluence, Markdown)",
        "Architecture decision records (ADRs)",
        "Runbooks & operational playbooks",
        "API documentation (Swagger/OpenAPI)",
        "System design documentation",
        "Migration & integration guides",
        "Compliance & audit documentation",
        "Knowledge transfer & training materials"
      ],
      color: "text-teal-600",
      bg: "bg-teal-50"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-16 bg-neutral-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"></div>
      
      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-bold tracking-wider uppercase text-sm">Expertise</span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-neutral-900">Technical Skills</h2>
          <div className="w-20 h-1.5 bg-accent rounded-full mx-auto mt-6"></div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-6 flex flex-col h-full border border-neutral-100 group"
            >
              <div className={`w-12 h-12 ${cat.bg} ${cat.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {cat.icon}
              </div>
              
              <h3 className="text-lg font-bold text-neutral-900 mb-4 pb-2 border-b border-neutral-100">
                {cat.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <span 
                    key={skillIdx}
                    className="inline-block px-3 py-1.5 bg-neutral-50 text-neutral-700 text-xs font-medium rounded-lg border border-neutral-100 hover:bg-accent hover:text-white hover:border-accent transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalSkills;