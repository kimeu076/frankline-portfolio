interface TechnologyBadgeProps {
  title: string;
}

export default function TechnologyBadge({
  title,
}: TechnologyBadgeProps) {
  return (
    <span className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
      {title}
    </span>
  );
}