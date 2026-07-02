import "./Card.css";

export default function Card({ image, title }) {
  return (
    <div className="card">
      <div className="overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover duration-500 hover:scale-110"
        />
      </div>

      <div className="bg-white flex items-center gap-3 p-5 rounded-b-lg shadow-md">
        <svg
          className="w-7 h-7 text-gray-400 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7" />
        </svg>

        <h2 className="text-xl md:text-2xl font-light">
          {title}
        </h2>
      </div>
    </div>
  );
}