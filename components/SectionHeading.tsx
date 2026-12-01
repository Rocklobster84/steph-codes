interface SectionHeadingProps {
  title: string;
  subtitle: string;
  className?: string;
}

const SectionHeading = ({ title, subtitle, className = "" }: SectionHeadingProps) => {
  return (
    <div className={`w-full max-w-5xl mx-auto px-6 ${className}`}>
      <div className="h-0.5 w-full bg-white" />
      <div className="flex gap-5 w-[80px] md:w-[100px]" aria-hidden="true">
        <div className="w-0.5 h-12 md:h-16 bg-white" />
        <div className="w-0.5 h-12 md:h-16 bg-white" />
      </div>
      <h2 className="titles mt-6 text-4xl md:text-6xl font-bold uppercase text-white">
        {title}
      </h2>
      <p className="mt-3 text-2xl md:text-3xl text-white">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionHeading;
