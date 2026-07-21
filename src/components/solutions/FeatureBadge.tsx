interface FeatureBadgeProps {
  title: string;
}

export default function FeatureBadge({
  title,
}: FeatureBadgeProps) {
  return (
    <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm">
      {title}
    </span>
  );
}