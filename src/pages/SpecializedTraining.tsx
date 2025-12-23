import { useState } from "react";
import { trainings } from "@/data/trainings";
import SpecializedTrainingSection from "@/components/SpecializedTrainingSection";

function SpecializedTraining() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ===== Filter Logic =====
  const filteredTrainings =
    selectedCategory === "All"
      ? trainings
      : trainings.filter(
          (training) => training.category === selectedCategory
        );

  return (
    <>
      {/* Header */}
      <h1 className="bg-[hsl(var(--color-primary))] text-gray-50 py-14 font-bold text-4xl md:text-6xl text-center">
        Specialized Trainings
      </h1>

       <section className="container py-10 dark:text-black">
      {/* Filter Buttons */}
      <div className="flex gap-4 mb-8 flex-wrap justify-center">
        {["All", "Associate Degree Program", "Diploma Program", "Corporate IT Solutions"].map(
          (category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-md border cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#dd183b] text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {category}
            </button>
          )
        )}
      </div>

      {/* Filtered List */}
      {filteredTrainings.map((training) => (
        <SpecializedTrainingSection
          key={training.id}
          training={training}
        />
      ))}
    </section>
    
    </>
   
  );
}

export default SpecializedTraining;
