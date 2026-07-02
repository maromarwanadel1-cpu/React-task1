export default function Navbar() {
  return (
    <div className="container mx-auto">
      <div className="navbar flex items-center justify-between px-6 py-6 lg:px-[150px] lg:py-[30px] text-white">
        {/* Logo */}
        <div className="text-2xl lg:text-3xl font-semibold">
          Travel.Co
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-6 tracking-[3px] text-sm uppercase cursor-pointer">
          <li>Home</li>
          <li>Blog</li>
          <li>Contact</li>
          <li>Page 1</li>
          <li>Page 2</li>
        </ul>

        {/* Mobile & Tablet Menu */}
        <button className="lg:hidden text-3xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
          >
            <path d="M0 0h24v24H0z" fill="none" />
            <path
              fill="currentColor"
              d="M1 11h22v2H1zm0 8h22v2H1zM1 3h22v2H1z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}