import type { SpecializedTraining } from "@/types/training";
import { useState } from "react";

interface SpecializedTrainingSectionProps {
  training: SpecializedTraining;
}

export default function SpecializedTrainingSection({ training }: SpecializedTrainingSectionProps) {
  const {
    image,
    category,
    discipline,
    description,
    duration,
    applicationFees,
    cost,
    topic,
    programObjectives,
    careerOpportunities,
    benefits,
    servicesIncluded,
  } = training;

  const [popupType, setPopupType] = useState<
    "programObjectives" | "careerOpportunities" | "benefits" | "servicesIncluded" | null
  >(null);

  const renderList = (items?: string[]) =>
    items?.map((item, index) => (
      <li key={index} className="list-disc ml-5 mb-1">
        {item}
      </li>
    ));

  const isInstallation = discipline === "Corporate Installations and Maintenance";

  return (
    <div className="flex flex-col md:flex-row gap-6 bg-white rounded-lg shadow-md mb-10 p-5">
      <img src={image} alt={discipline} className="w-full md:w-1/2 object-cover" />

      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold text-[#dd183b]">{discipline}</h2>
        <p className="text-gray-700 mt-2 mb-4">{description}</p>

        {duration && <p><strong>Duration:</strong> {duration}</p>}
        {applicationFees && <p><strong>Application Fee:</strong> {applicationFees}</p>}
        {cost && <p><strong>Cost:</strong> {cost}</p>}
        {topic && <p><strong>Topic:</strong> {topic}</p>}

        <div className="flex gap-3 flex-wrap mt-5">
          {isInstallation ? (
            <>
              <button
                onClick={() => setPopupType("servicesIncluded")}
                className="border px-4 py-2 rounded hover:border-[#dd183b] hover:text-[#dd183b] cursor-pointer"
              >
                Services Included
              </button>

              <button
                onClick={() => setPopupType("benefits")}
                className="border px-4 py-2 rounded cursor-pointer hover:border-[#dd183b] hover:text-[#dd183b] "
              >
                Benefits
              </button>
            </>
          ) : category === "Corporate IT Solutions" ? (
            <button
              onClick={() => setPopupType("benefits")}
              className="border px-4 py-2 rounded hover:border-[#dd183b] hover:text-[#dd183b] cursor-pointer"
            >
              Benefits
            </button>
          ) : (
            <>
              <button
                onClick={() => setPopupType("programObjectives")}
                className="border px-4 py-2 rounded hover:border-[#dd183b] hover:text-[#dd183b] cursor-pointer"
              >
                Program Objectives
              </button>

              <button
                onClick={() => setPopupType("careerOpportunities")}
                className="border px-4 py-2 rounded hover:border-[#dd183b] hover:text-[#dd183b] cursor-pointer"
              >
                Career Opportunities
              </button>
            </>
          )}
        </div>
      </div>

      {/* POPUP */}
      {popupType && (
        <div className="fixed top-1/2 left-1/2 bg-white border p-6 rounded shadow-xl -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[50%] z-50">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-semibold text-[#dd183b]">
              {popupType === "programObjectives"
                ? "Program Objectives"
                : popupType === "careerOpportunities"
                ? "Career Opportunities"
                : popupType === "benefits"
                ? "Benefits"
                : "Services Included"}
            </h1>

            <button onClick={() => setPopupType(null)} className="text-xl font-bold cursor-pointer">
              ✕
            </button>
          </div>

          <ul className="max-h-[50vh] overflow-y-auto">
            {popupType === "programObjectives" && renderList(programObjectives)}
            {popupType === "careerOpportunities" && renderList(careerOpportunities)}
            {popupType === "benefits" && renderList(benefits)}
            {popupType === "servicesIncluded" && renderList(servicesIncluded)}
          </ul>
        </div>
      )}
    </div>
  );
}
