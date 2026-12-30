"use client";

import { useState } from "react";
import { V2ServicesSection } from "@/components/v2/V2ServicesSection";
import {
  PROJECT_SERVICES,
  ProjectInquiryForm,
} from "@/components/sections/ProjectInquiryForm";

export function ServicesCatalog() {
  const [selectedService, setSelectedService] = useState<string>(PROJECT_SERVICES[0]);

  const handleRequestForm = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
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
