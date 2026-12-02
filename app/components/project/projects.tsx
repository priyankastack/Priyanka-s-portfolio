import React from "react";
import Carousel from "@/app/components/project/Subcard";
import OfcCarousel from "@/app/components/project/ofcSubcard";

const projects = [
  {
    projectId: 1,
    Title: "AI Voice Summariser",
    shortUrl: "priyankastack/ai-voice-summariser",
    description:
      "AI Voice Summariser: Upload audio or record your voice to get an accurate transcript and a concise AI-generated summary, with multi-language support, secure login and saved history.",
    img: "/images/voice-summariser.png",
    repo: "https://github.com/priyankastack/ai-voice-summariser",
    type: "web",
    view: "https://ai-voice-summariser.vercel.app",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "FastAPI", "Groq Whisper API", "Claude API"],
  },
  
  
   {
    projectId: 2,
    Title: "Sharp Image Upload",
    shortUrl: "priyankastack/sharp-image-upload",
    description:
      "A Next.js application that uploads images, optimizes them with Sharp, converts them to WebP and stores them in Cloudinary. It compares original and optimized file sizes, shows the reduction in the UI, and saves image metadata in MongoDB.",
    img: "/images/sharp.png",
    repo: "https://github.com/priyankastack/sharp-image-upload",
    type: "web",
    view: "https://v0-sharpimage-upload.vercel.app/",
    techStack: ["Next.js", "React", "TypeScript", "Sharp", "Cloudinary", "MongoDB", "Mongoose", "Tailwind CSS"],
  },

   {
    projectId: 3,
    Title: "DocuSense AI",
    shortUrl: "priyankastack/DocuSense-AI",
    description:
      "DocuSense AI lets users upload a document or an image and instantly receive clear, structured insights about its content. It supports PDF and Word files, and uses the Claude API to analyze and explain what the file contains.",
    img: "/images/docusense.png",
    repo: "https://github.com/priyankastack/DocuSense-AI",
    type: "web",
    view: "https://docu-sense-ai.vercel.app/",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Claude API", "PDF Parsing", "Mammoth", "Markdown"],
  },
 
];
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
    view: "https://www.eatinout.co.uk",
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Stripe",
      "Calendly",
      "AI Tools: V0",
      "Lovable Cursor",
    ],
  },
  {
    projectId: 2,
    Title: "Fintrack CRM",
    description:
"Fintrack is an all-in-one platform for buying, renting, and managing properties in Australia. It combines property search and Customer Relationship Management (CRM) functionalities to offer a holistic solution. Key Features: Property Search: User-friendly interface for browsing properties based on location, price.",
    keyFeatures: [
      "Customer onboarding and comprehensive profile management",
      "Secure data handling with industry-standard encryption",
      "Advanced analytics dashboard for real-time financial insights",
      "Customizable workflows tailored for different departments",
      "Integration with banking systems and third-party APIs",
      "Role-based access control to ensure data security",
      "Automated reporting, documentation, and compliance support",
      "Mobile-responsive interface for on-the-go and field operations",
    ]
    ,

    img: "/images/fintrack.png",
    view: "https://software.fintrack.com.au/factfind",
    techStack: ["React", "Redux", "TypeScript", "Tailwind CSS", ".Net", "MYSQL", "Azure"],
  },
    {
    projectId: 3,
    Title: "WTF Giveaways",
    description:
      "WTF Giveaways is an online competition platform where users can browse live giveaways, purchase entries and take part in prize draws. The website offers a fast, secure and engaging experience across mobile and desktop.",
    keyFeatures: [
      "Browse live giveaways with clear prize details and entry information",
      "Simple, secure entry purchase and checkout flow",
      "User accounts with entry history and order tracking",
      "Responsive, mobile-first interface for all screen sizes",
      "Fast page loads and SEO-friendly structure",
      "Clean, engaging UI with smooth interactions",
    ],
    img: "/images/wtf.png",
    view: "https://www.wtf-giveaways.co.uk",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Payment Gateway:DNA", "Deployment : Azure"],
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
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Azure"],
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
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Qdrant", "Claude API", "RAG","File Zilla"],
  },
];
const MyProjects = () => {
  return (
    <>
    <div className="lg:w-[85%] w-[100%] m-auto h-full py-20">
        <h2 className="text-4xl lg:text-5xl mb-20 md:text-5xl font-bold text-center">
         Professional Projects
        </h2>
        <OfcCarousel ofcprojects={ofcprojects} />  
             
      </div>
      <div className="lg:w-[85%] w-[100%] m-auto h-full py-20">
       
        <h2 className="text-4xl lg:text-5xl mb-20 md:text-5xl font-bold text-center">
         Personal Projects
        </h2>
        <Carousel projects={projects} />       
      </div>
    </>
  );
};

export default MyProjects;