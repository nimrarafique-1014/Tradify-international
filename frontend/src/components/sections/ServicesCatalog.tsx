"use client";

import { useState } from "react";
import { V2ServicesSection } from "@/components/v2/V2ServicesSection";
import {
  PROJECT_SERVICES,
  ProjectInquiryForm,
} from "@/components/sections/ProjectInquiryForm";

const SERVICE_TO_FORM_MAP: Record<string, string> = {
  Branding: "Branding & Ads",
  "Web Design": "Web Design",
  "E-Commerce": "E-Commerce",
  "UI/UX Design": "UI/UX Design",
  "SEO & Growth": "SEO & Growth",
  Development: "Custom Development",
};

export function ServicesCatalog() {
  const [selectedService, setSelectedService] = useState<string>(PROJECT_SERVICES[0]);

  const handleRequestForm = (serviceTitle: string) => {
    const mapped = SERVICE_TO_FORM_MAP[serviceTitle] ?? serviceTitle;
    setSelectedService(mapped);
    const el = document.getElementById("project-inquiry-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="pt-8 lg:pt-12">
        <V2ServicesSection showAll onRequestForm={handleRequestForm} />
      </div>

      <ProjectInquiryForm
        embedded
        variant="v2"
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />
    </>
  );
}
