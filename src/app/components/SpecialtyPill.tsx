import React from "react";
import { specialties } from "../utils";

// use specialties array from utils to create a color map for each specialty and display the specialty name in the pill

const specialtyMap: { [key: string]: string } = {
  Bipolar: "bg-purple-200 text-purple-800 hover:bg-purple-300",
  LGBTQ: "bg-pink-200 text-pink-800 hover:bg-pink-300",
  "Medication/Prescribing": "bg-green-200 text-green-800 hover:bg-green-300",
  "Suicide History/Attempts":
    "bg-yellow-200 text-yellow-800 hover:bg-yellow-300",
  "General Mental Health (anxiety, depression, stress, grief, life transitions)":
    "bg-emerald-200 text-emerald-800 hover:bg-emerald-300",
  "Men's issues": "bg-blue-200 text-blue-800 hover:bg-blue-300",
  "Relationship Issues (family, friends, couple, etc)":
    "bg-red-200 text-red-800 hover:bg-red-300",
  "Trauma & PTSD": "bg-orange-200 text-orange-800 hover:bg-orange-300",
  "Personality disorders": "bg-teal-200 text-teal-800 hover:bg-teal-300",
  "Personal growth": "bg-amber-200 text-amber-800 hover:bg-amber-300",
  "Substance use/abuse": "bg-lime-200 text-lime-800 hover:bg-lime-300",
  Pediatrics: "bg-cyan-200 text-cyan-800 hover:bg-cyan-300",
  "Women's issues (post-partum, infertility, family planning)":
    "bg-sky-200 text-sky-800 hover:bg-sky-300",
  "Chronic pain": "bg-indigo-200 text-indigo-800 hover:bg-indigo-300",
  "Weight loss & nutrition":
    "bg-violet-200 text-violet-800 hover:bg-violet-300",
  "Eating disorders": "bg-fuchsia-200 text-fuchsia-800 hover:bg-fuchsia-300",
  "Diabetic Diet and nutrition": "bg-rose-200 text-rose-800 hover:bg-rose-300",
  "Coaching (leadership, career, academic and wellness)":
    "bg-purple-100 text-purple-800 hover:bg-purple-200",
  "Life coaching": "bg-pink-100 text-pink-800 hover:bg-pink-200",
  "Obsessive-compulsive disorders":
    "bg-green-100 text-green-800 hover:bg-green-200",
  "Neuropsychological evaluations & testing (ADHD testing)":
    "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
  "Attention and Hyperactivity (ADHD)":
    "bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
  "Sleep issues": "bg-blue-100 text-blue-800 hover:bg-blue-200",
  "Schizophrenia and psychotic disorders":
    "bg-red-100 text-red-800 hover:bg-red-200",
  "Learning disorders": "bg-orange-100 text-orange-800 hover:bg-orange-200",
  "Domestic abuse": "bg-teal-100 text-teal-800 hover:bg-teal-200",
};

export const SpecialtyPill = ({
  specialty,
  onClick,
}: {
  specialty: string;
  onClick: (specialty: string) => void;
}) => {
  const className = specialtyMap[specialty] || "bg-gray-200 text-gray-800";
  let trimmed_specialty = specialty;

  if (specialty.includes("(") && specialty.includes(")")) {
    trimmed_specialty = specialty.substring(0, specialty.indexOf("(")).trim();
  }

  return (
    <span
      className={`inline-block px-3 py-1 mx-1 my-1 rounded-full text-xs capitalize font-medium cursor-pointer relative group ${className}`}
      onClick={() => onClick(specialty)}
    >
      {trimmed_specialty}
      <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-max max-w-xs bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        {specialty}
      </span>
    </span>
  );
};
