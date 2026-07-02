import Navbar from "../../components/Navbar/Navbar";
import Header from "../../components/Header/Header";
import SectionTwo from "../../components/SectionTwo/SectionTwo";
import Browse from "../../components/Browse/Browse";
export default function Home() {
  return (
    <div>
      <div
        className={
          "bg-[url(https://images01.nicepagecdn.com/04/c9/04c92f4b1888be1f59c0cf8549526806.jpeg)] bg-cover bg-center h-screen w-full"
        }
      >
        <Navbar />
        <Header />
      </div>
      <div className="Cards-section">
        <SectionTwo />
      </div>
      <div className="Browse-section">
        <Browse />
      </div>
    </div>
  );
}
