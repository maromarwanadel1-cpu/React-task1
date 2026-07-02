import "./Header.css";

export default function Header() {
  return (
    <header className="header mt-16 md:mt-20 px-6 md:px-10 lg:px-20 xl:px-32">
      <div className="container mx-auto">
        <div className="max-w-xl flex flex-col justify-center gap-6 lg:gap-8 text-white">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-tight font-light">
            Travel
          </h1>

          <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
            Here are my favorite travel and adventure quotes, paired with
            images from my journeys around the world.
          </p>

          <button className="header__btn self-start">
            Read More
          </button>
        </div>
      </div>
    </header>
  );
}