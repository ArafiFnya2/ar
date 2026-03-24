const AnimatedText = ({ text = "", isVisible, delay = 0 }) => {
  return (
    <span className="relative inline-flex overflow-hidden">
      {text.split("").map((char, i) => (
        <span key={i} className="relative inline-block overflow-hidden">
          {/* Main Layer */}
          <span
            className={`inline-block transition-transform duration-700 ease-out 
            ${isVisible ? "translate-y-0" : "translate-y-full"} 
            group-hover:-translate-y-full`}
            style={{
              transitionDelay: isVisible ? `${delay + (i * 30)}ms` : "0ms",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
          {/* Hover Layer (The one that rolls in from bottom) */}
          <span
            className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-700 ease-out group-hover:translate-y-0"
            style={{
              transitionDelay: `${i * 30}ms`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
};

export default AnimatedText;

