import "./SectionTwo.css";
import Card from "../Card/Card";

export default function SectionTwo() {

  const places = [
    {
      id: 1,
      title: "Santorini, Greece",
      image:
        "https://images01.nicepagecdn.com/28/58/2858f3748a025304669419b5dbd89dd3.jpeg",
    },

    {
      id: 2,
      title: "Vernazza, Italy",
      image:
        "https://images01.nicepagecdn.com/9e/af/9eaf6a4d06c28cd9596d0b792f4780b5.jpeg",
    },

    {
      id: 3,
      title: "San Francisco",
      image:
        "https://images01.nicepagecdn.com/2f/c9/2fc963db2b8f554519a2b21cc60d75a3.jpeg",
    },

    {
      id: 4,
      title: "Navagio, Greece",
      image:
        "https://images01.nicepagecdn.com/ef/2a/ef2a13068362a84ceee3efa5eaab583b.jpeg",
    },

    {
      id: 5,
      title: "Ao Nang, Thailand",
      image:
        "https://images01.nicepagecdn.com/29/8d/298d0a5cd8893ec3a947289a7347c9f0.jpeg",
    },

    {
      id: 6,
      title: "Phi Phi Islands, Thailand",
      image:
        "https://images01.nicepagecdn.com/6e/8c/6e8c81f6a006352a225d163d742b148c.jpeg",
    },
  ];

  return (
    <section className="section-two">
      <div className="container">

        <div className="title flex flex-col items-center gap-4">

          <h1 className="text-4xl text-[#478ac9] font-extralight text-center">
            Start Your Journey
          </h1>

          <p className="text-lg text-[#4c7397] text-center">
            The most searched countries in March
          </p>

        </div>

        <div className="cards mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {places.map((place) => (

            <Card
              key={place.id}
              image={place.image}
              title={place.title}
            />

          ))}

        </div>

      </div>
    </section>
  );
}