const logos = [
  ["slack", "slack.svg"],
  ["framer", "framer.svg"],
  ["netflix", "netflix.svg"],
  ["google", "google.svg"],
  ["linkedin", "linkedin.svg"],
  ["instagram", "instagram.svg"],
  ["facebook", "facebook.svg"],
];

const InfiniteScroll = () => {
  return (
    <div className="relative mx-auto mt-20 w-full max-w-5xl select-none overflow-hidden">
      <style>{`
        @keyframes infinite-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .infinite-scroll-track {
          animation: infinite-scroll 30s linear infinite;
        }
      `}</style>

      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />

      <div className="infinite-scroll-track flex w-max will-change-transform">
        {[...logos, ...logos].map(([name, file], index) => (
          <img
            key={`${name}-${index}`}
            alt={name}
            className="mx-6 h-10 w-auto object-contain"
            draggable="false"
            src={`https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/companyLogo/${file}`}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent md:w-40" />
    </div>
  );
};

export default InfiniteScroll;
