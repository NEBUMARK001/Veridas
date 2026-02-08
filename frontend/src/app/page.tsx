"use client";

import React from "react";
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Hero from "@/components/ui/animated-shader-hero";
import Navbar from "@/components/Navbar";

import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative w-full min-h-screen bg-[#050511] overflow-x-hidden text-slate-100 font-sans selection:bg-indigo-500/30">
      <Navbar />

      <Hero
        trustBadge={{
          text: "V2.0 is now live - SOC2 Compliant & Multi-Tenant",
          icons: ["✨"]
        }}
        headline={{
          line1: "New Era of Enterprise",
          line2: "Knowledge Retrieval"
        }}
        subtitle="Let our RAG engine do the heavy lifting. Securely chat with your documents, extract hidden insights, and get citation-backed answers instantly."
        buttons={{
          primary: {
            text: "Start Free Trial",
            onClick: () => router.push('/signup')
          },
          secondary: {
            text: "View Demo",
            onClick: () => router.push('/demo')
          }
        }}
      />

      <TrustedBy />
      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
