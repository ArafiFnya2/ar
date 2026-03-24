
const Card = ({ image, title, description, link }) => {
  return (
    <div className="group flex flex-col cursor-default">
      <div className="h-90 w-full overflow-hidden rounded-t-lg bg-gray-200 relative">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-in-out scale-125 group-hover:scale-100"
        />
      </div>

      <div className="flex justify-between items-end px-4 py-6 bg-white rounded-b-[10px]">
        <div className="flex flex-col">
          <h2 className="text-6xl font-bold uppercase text-[#3a3a3a] tracking-tighter leading-none mb-2 font-['Neue75']">
            {title}
          </h2>
          <p className="text-gray-500 text-lg font-medium">{description}</p>
        </div>

        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
          <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="transparent"
              />
              <text className="text-[12px] font-bold uppercase fill-black tracking-widest">
                <textPath href="#circlePath" startOffset="0%">
                  • View Site • View Site • View Site
                </textPath>
              </text>
            </svg>
          </div>
          <div className="w-12 h-12 bg-[#333] rounded-full flex items-center justify-center text-white z-10">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
