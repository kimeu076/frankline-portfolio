"use client";

interface Props {
  selected: string;
  onChange: (category: string) => void;
}

const categories = [
  "All",
  "Web Solutions",
  "Financial Systems",
  "Business Central & ERP",
  "Enterprise Integrations",
];

export default function CategoryFilter({
  selected,
  onChange,
}: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-14">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-6 py-3 rounded-full transition-all duration-300 font-medium

          ${
            selected === category
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white border border-slate-200 hover:border-blue-600 hover:text-blue-600"
          }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
}