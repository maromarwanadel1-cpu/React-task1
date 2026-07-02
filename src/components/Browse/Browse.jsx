import "./Browse.css";

export default function Browse() {
  return (
    <section className="py-20 px-6 md:px-10 lg:px-20 xl:px-32 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-16">
          {/* Left Side */}

          <div className="flex-1">
            <h2 className="text-4xl font-light mb-10">
              Browse Tours By Activity
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-16">
              <ul className="space-y-8 text-[#478ac9] text-xl">
                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Outdoor Activities
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Cultural & Thematic Tours
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Family Friendly Tours
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Holiday & Seasonal Tours
                </li>
              </ul>

              <ul className="space-y-8 text-[#478ac9] text-xl">
                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  City Tours
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Indulgence & Luxury Tours
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Relaxation Tours
                </li>

                <li className="cursor-pointer hover:text-sky-600 duration-300">
                  Wild & Adventure Tours
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side */}

          <div className="flex-1 lg:max-w-md">
            <h2 className="text-4xl font-light mb-6">Newsletter</h2>

            <p className="text-gray-500 text-lg mb-8">
              Subscribe for updates & promotions
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter a valid email address"
                className="flex-1 bg-gray-100 rounded-lg px-5 py-4 outline-none focus:ring-2 focus:ring-sky-400"
              />

              <button className="bg-[#478ac9] cursor-pointer text-white px-8 py-4 rounded-lg hover:bg-sky-600 duration-300">
                Submit
              </button>
            </div>

            <div className="flex items-center gap-8 text-3xl mt-10">
              <i className="fa-brands fa-facebook-f cursor-pointer hover:text-[#478ac9] duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
                  />
                </svg>
              </i>

              <i className="fa-brands fa-twitter cursor-pointer hover:text-[#478ac9] duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M22.46 6c-.77.35-1.6.58-2.46.69c.88-.53 1.56-1.37 1.88-2.38c-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29c0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15c0 1.49.75 2.81 1.91 3.56c-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.2 4.2 0 0 1-1.93.07a4.28 4.28 0 0 0 4 2.98a8.52 8.52 0 0 1-5.33 1.84q-.51 0-1.02-.06C3.44 20.29 5.7 21 8.12 21C16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56c.84-.6 1.56-1.36 2.14-2.23"
                  />
                </svg>
              </i>

              <i className="fa-brands fa-instagram cursor-pointer hover:text-[#478ac9] duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
                  />
                </svg>
              </i>

              <i className="fa-brands fa-youtube cursor-pointer hover:text-[#478ac9] duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="m10 15l5.19-3L10 9zm11.56-7.83c.13.47.22 1.1.28 1.9c.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83c-.25.9-.83 1.48-1.73 1.73c-.47.13-1.33.22-2.65.28c-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44c-.9-.25-1.48-.83-1.73-1.73c-.13-.47-.22-1.1-.28-1.9c-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83c.25-.9.83-1.48 1.73-1.73c.47-.13 1.33-.22 2.65-.28c1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44c.9.25 1.48.83 1.73 1.73"
                  />
                </svg>
              </i>

              <i className="fa-brands fa-linkedin-in cursor-pointer hover:text-[#478ac9] duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
                  />
                </svg>
              </i>

           
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
