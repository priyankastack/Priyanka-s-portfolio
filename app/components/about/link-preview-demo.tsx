"use client";
import { LinkPreview } from "@/app/components/ui/link-preview";
import { IoLogoGithub } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Link from "next/link";

export default function LinkPreviewDemo() {
  return (
    <div className="flex justify-center items-center flex-col px-4">
      <h2 className="text-4xl lg:text-5xl font-bold m-4 mb-10">About me</h2>
      <div className="text-neutral-400 max-sm:text-neutral-300 text-lg lg:text-xl md:text-2xl max-w-5xl mx-auto mb-10 text-center">
        I&apos;m a front-end developer at{" "}
        <LinkPreview url="https://antheminfotech.com/" className="font-bold">
          Anthem Infotech Pvt Ltd
        </LinkPreview>
        , where I build production-grade React and Next.js applications. Beyond
        my day job, I work with clients on{" "}
        <span className="font-bold text-white">
          secure payment integrations, AI chatbots with RAG, and voice-enabled
          applications
        </span>
        . I care about clean code, fast interfaces and products that solve real
        problems. Explore my work, and let&apos;s build something reliable
        together.
      </div>
      <div className="socialmediaIcons flex justify-between items-center gap-4 text-2xl">
        <div
          className="socialMediaIcon p-3 rounded-full"
          style={{ boxShadow: "0 0 5px" }}
        >
          <Link href="https://github.com/priyankastack" target="_blank">
            <IoLogoGithub />
          </Link>
        </div>
        <div
          className="socialMediaIcon p-3 rounded-full"
          style={{ boxShadow: "0 0 5px" }}
        >
          <Link
            href="https://www.linkedin.com/in/priyankasingh81"
            target="_blank"
          >
            <FaLinkedinIn />
          </Link>
        </div>
        <div
          className="socialMediaIcon p-3 rounded-full"
          style={{ boxShadow: "0 0 5px" }}
        >
          <Link
            href="https://mail.google.com/mail/?view=cm&fs=1&to=priyanka.stack@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <HiOutlineMail />
          </Link>
        </div>
      </div>
    </div>
  );
}