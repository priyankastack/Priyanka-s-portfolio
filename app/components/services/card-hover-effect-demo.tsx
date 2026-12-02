"use client";

import { HoverEffect } from "@/app/components/ui/card-hover-effect";

export default function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-2 lg:px-8 mb-20 max-sm:mb-16 max-sm:mt-20">
      <h2 className="text-4xl lg:text-5xl font-bold text-center mt-36 mb-5 max-sm:mt-10 max-sm:mb-0">
        What I Can Do
      </h2>
      <HoverEffect items={services} />
    </div>
  );
}

export const services = [
  {
    id: "1",
    title: "Full-Stack Development",
    description:
      "💻 Build scalable, responsive web applications using modern front-end and back-end technologies. From polished interfaces to reliable server-side logic, I deliver complete, production-ready solutions.",
    link: "#service",
  },
  {
    id: "2",
    title: "Front-End Development",
    description:
      "🎨 Create fast, interactive and pixel-perfect user interfaces with React, Next.js and modern tooling. I focus on clean architecture, accessibility and a smooth user experience across all devices.",
    link: "#service",
  },
  {
    id: "3",
    title: "Back-End & API Development",
    description:
      "🛠 Develop secure, optimized back-end systems with Node.js, Express, MongoDB and MySQL. I design and integrate RESTful and GraphQL APIs that keep your front end and data layer communicating seamlessly.",
    link: "#service",
  },
  {
    id: "4",
    title: "Payment Integration",
    description:
      "💳 Integrate secure online payments into your product, including hosted and popup checkouts, subscriptions, webhooks and refunds. I work with leading payment gateways and can migrate existing providers with minimal disruption.",
    link: "#service",
  },
  {
    id: "5",
    title: "AI Chatbots & RAG Solutions",
    description:
      "🤖 Build intelligent chatbots and Retrieval-Augmented Generation (RAG) systems that answer from your own documents and data. Includes embeddings, vector search, prompt design and seamless integration into your website or app.",
    link: "#service",
  },
  {
    id: "6",
    title: "Voice Recorder & Voice Apps",
    description:
      "🎙 Develop voice-enabled applications such as in-browser audio recorders, speech-to-text transcription and voice-driven assistants. I handle recording, storage, playback and AI-powered processing end to end.",
    link: "#service",
  },
];