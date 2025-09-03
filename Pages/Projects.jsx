import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import ProjectCard from '../Components/ProjectCard';

export default function Projects() {
  const handleAWSConsoleClick = async () => {
    try {
      // Call backend API to get federated AWS Console URL
      const response = await fetch('/api/aws-console-link');
      const data = await response.json();
      
      if (data.consoleUrl) {
        window.open(data.consoleUrl, '_blank');
      } else {
        alert('Unable to generate AWS Console link. Please try again.');
      }
    } catch (error) {
      console.error('Error opening AWS Console:', error);
      alert('Error connecting to AWS Console. Please try again.');
    }
  };

  const awsProject = {
    title: "AWS: Secure DevOps + Auto-Remediation",
    summary: "Infrastructure as Code + CI/CD pipeline with security gates, least-privilege IAM, and automatic remediation for risky changes including public S3 buckets and open SSH access. Features 15-minute read-only console access for live demonstrations.",
    quickFacts: [
      "Terraform infrastructure provisioning with state management",
      "GitHub Actions CI/CD with security scanning gates",
      "S3/CloudFront/Lambda/API Gateway serverless architecture", 
      "EventBridge → Lambda automatic remediation workflows",
      "GuardDuty/CloudTrail security detections and alerts"
    ],
    buttons: [
      {
        label: "Open 15-min AWS Console (Read-Only)",
        onClick: handleAWSConsoleClick,
        disabled: false
      },
      {
        label: "Architecture",
        onClick: () => window.open('#', '_blank'),
        external: true,
        disabled: false
      },
      {
        label: "Repo", 
        onClick: () => window.open('#', '_blank'),
        external: true,
        disabled: false
      },
      {
        label: "Demo",
        onClick: () => window.open('#', '_blank'),
        external: true,
        disabled: false
      }
    ],
    disclaimer: "Credentials expire automatically after ~15 minutes. Strict read-only permissions (no data access).",
    accent: "orange"
  };

  const azureProject = {
    title: "Azure: Secure DevOps + Auto-Remediation", 
    summary: "Terraform infrastructure + CI/CD pipeline with role-based access control. Azure Functions automatically fix misconfigurations like public Blob containers and open Network Security Groups. Includes comprehensive Workbook dashboard for security posture review.",
    quickFacts: [
      "Terraform provisioning with Azure backend state storage",
      "Static Web Apps + Azure Functions serverless deployment",
      "Activity Logs → Function automated remediation triggers",
      "Azure Monitor + Defender security insights integration", 
      "Custom Workbook dashboards with security screenshots"
    ],
    buttons: [
      {
        label: "View Azure Security Dashboard",
        onClick: () => window.open('#', '_blank'),
        external: true,
        disabled: false
      },
      {
        label: "Architecture",
        onClick: () => window.open('#', '_blank'), 
        external: true,
        disabled: false
      },
      {
        label: "Repo",
        onClick: () => window.open('#', '_blank'),
        external: true,
        disabled: false
      },
      {
        label: "Demo",
        onClick: () => window.open('#', '_blank'),
        external: true, 
        disabled: false
      }
    ],
    accent: "blue"
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-blue-500/5" />
      <div className="absolute top-40 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex items-center gap-6 mb-12">
          <Link 
            to={createPageUrl("Home")}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">
            Projects
          </h1>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 mb-16">
          <ProjectCard {...awsProject} />
          <ProjectCard {...azureProject} />
        </div>
      </div>
    </div>
  );
}