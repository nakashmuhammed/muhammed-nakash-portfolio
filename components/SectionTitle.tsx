interface SectionTitleProps {
  badge?: string;
  title: string;
  highlight?: string;
  description?: string;
  center?: boolean;
}

export default function SectionTitle({
  badge,
  title,
  highlight,
  description,
  center = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}>
      {badge && (
        <div className={`mb-3.5 inline-flex ${center ? "justify-center" : ""}`}>
          <span className="eyebrow-badge">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
