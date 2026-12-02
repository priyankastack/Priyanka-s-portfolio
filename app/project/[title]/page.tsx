"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import { TracingBeam } from "@/app/components/ui/tracing-beam";
import Image from "next/image";

const ofcprojects = [
  {
    projectId: 1,
    Title: "Eatinout",
    description:
      "EatinOut is a smart dining platform that helps users discover the best restaurants, explore menus, and find personalized offers. Non-subscribed users can browse restaurants and view basic deal information, while subscribed users can save offers to their wallet and redeem them using a secure code at the restaurant. Restaurant owners can manage their restaurants, create offers, and track redemptions, and admins have full control over users, restaurants, and offers. Built with Next.js, Tailwind, MongoDB, and Stripe, EatinOut delivers a smooth and reliable dining experience",
    keyFeatures: [
      "Restaurant search with filters like cuisine, category, location, and menu items",
      "Non-subscribed users can explore restaurants and view basic deal details",
      "Subscribed users can save offers to wallet and redeem using a unique code",
      "Secure Stripe-powered subscription system",
      "Restaurant owners can add restaurants and manage offers",
      "Offers instantly visible to users on the home screen",
      "Role-based dashboards for users, owners, and admins",
      "Admin controls to manage users, restaurants, and offers",
      "Responsive UI optimized for mobile and desktop",
      "AI-powered components using V0 and Lovable Cursor",
    ],
    img: "/images/eatinout.png",
    view: "https://www.eatinout.co.uk/",
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Stripe",
      "Calendly",
      "AI Tools: V0",
      "Lovable Cursor",
      "Deployment : Azure",
    ],
  },
  {
    projectId: 2,
    Title: "Fintrack CRM",
    description:
      "Fintrack is an all-in-one platform for buying, renting, and managing properties in Australia. It combines property search and Customer Relationship Management (CRM) functionalities to offer a holistic solution. Key Features: Property Search: User-friendly interface for browsing properties based on location and price.",
    keyFeatures: [
      "Customer onboarding and comprehensive profile management",
      "Secure data handling with industry-standard encryption",
      "Advanced analytics dashboard for real-time financial insights",
      "Customizable workflows tailored for different departments",
      "Integration with banking systems and third-party APIs",
      "Role-based access control to ensure data security",
      "Automated reporting, documentation, and compliance support",
      "Mobile-responsive interface for on-the-go and field operations",
    ],
    img: "/images/fintrack.png",
    view: "https://software.fintrack.com.au/factfind",
    techStack: [
      "React",
      "Redux",
      "TypeScript",
      "Tailwind CSS",
      ".Net",
      "MYSQL",
      "Deployment : Azure",
    ],
  },
  {
    projectId: 3,
    Title: "WTF Giveaways",
    description:
      "WTF Giveaways is an online competition platform where users can browse live giveaways, purchase entries and take part in prize draws. It includes an AI assistant built on a Retrieval-Augmented Generation (RAG) pipeline, which answers user questions accurately from the platform's own content.",
    keyFeatures: [
      "Browse live giveaways with clear prize details and entry information",
      "Simple, secure entry purchase and checkout flow with DNA Payments",
      "AI assistant powered by Retrieval-Augmented Generation (RAG) for accurate, context-aware answers",
      "Semantic search over platform content using the Qdrant vector database",
      "Natural, reliable responses generated with the Claude API",
      "Responsive, mobile-first interface for all screen sizes",
      "Fast page loads and SEO-friendly structure",
    ],
    img: "/images/wtf.png",
    view: "https://www.wtf-giveaways.co.uk",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Payment Gateway : DNA",
      "Deployment : Azure",
    ],
  },
  {
    projectId: 4,
    Title: "FabCab",
    description:
      "FabCap is an independent investment firm built on the belief that the strongest businesses are founded by people who deeply understand their industries. Backed by decades of entrepreneurial experience, FabCap partners with intrapreneurs and operators who have seen real problems first-hand and are ready to build practical, sustainable businesses. Rather than chasing hype, FabCap focuses on fast execution, real-world solutions, and long-term value creation by supporting builders with capital, expertise, and honest guidance.",
    keyFeatures: [
      "Instant ride booking with smart dispatching",
      "Live driver tracking with accurate ETA updates",
      "Secure and flexible payment options",
      "User and driver rating & feedback system",
      "Intelligent route optimization for faster trips",
      "24/7 customer assistance and support",
      "Multi-language experience for global users",
    ],
    img: "/images/fabcap.png",
    view: "https://www.fabcap.co.uk/",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Deployment : Azure",
    ],
  },
  {
    projectId: 5,
    Title: "AnthemInfotech Official Website",
    description:
      "AnthemInfotech Official Website is a responsive and modern website built for AnthemInfotech, showcasing their services, portfolio, and contact information.",
    keyFeatures: [
      "Responsive design for all devices",
      "SEO-friendly structure for better visibility",
      "Modern UI with smooth animations",
      "Fast loading times and optimized performance",
      "Easy navigation and user-friendly interface",
      "Contact form with validation",
      "Integration with social media platforms",
    ],
    img: "/images/anthem.png",
    view: "https://antheminfotech.com/",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Qdrant",
      "Claude API",
      "RAG",
      "Deployment : FileZilla (FTP)",
    ],
  },
];

function ProjectDetails() {
  const params = useParams();

  // decode URL-encoded title
  const decodedTitle = decodeURIComponent((params.title as string) ?? "");

  // find matching project
  const project = ofcprojects.find(
    (p) => p.Title.toLowerCase() === decodedTitle.toLowerCase()
  );

  if (!project) {
    return (
      <div className="text-center py-20 text-xl">
        Project not found 🚫
      </div>
    );
  }

  return (
    <TracingBeam className="px-6">
      <div className="max-w-3xl mx-auto pt-6 space-y-8">
        {/* Title */}
        <h1 className="text-3xl font-bold">{project.Title}</h1>

        {/* Image */}
        <Image
          src={project.img}
          alt={project.Title}
          width={1000}
          height={600}
          className="rounded-xl object-cover"
        />

        {/* Description */}
        <p className="text-gray-300 text-lg">{project.description}</p>

        {/* Tech Stack */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-sm rounded-full bg-neutral-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features */}
        {project.keyFeatures && (
          <div>
            <h2 className="text-xl font-semibold">Highlights</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {project.keyFeatures.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Links */}
        {project.view && (
          <div className="flex gap-4 pb-2">
            <a
              href={project.view}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-md bg-white text-black font-medium"
            >
              Live Demo
            </a>
          </div>
        )}
      </div>
    </TracingBeam>
  );
}

export default function ProjectDetailsPage() {
  return (
    <Suspense
      fallback={<div className="text-center py-20 text-xl">Loading...</div>}
    >
      <ProjectDetails />
    </Suspense>
  );
}