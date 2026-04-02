import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TeamCard from "../components/TeamCard";

function About() {
  return (
    <>
      <Navbar />

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>

          <p className="text-slate-500 max-w-3xl mx-auto text-lg">
            Solution is a creative agency specialized in web development, design
            and digital solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3 text-blue-600">Mission</h2>

            <p className="text-slate-500">
              Deliver simple and professional websites.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3 text-blue-600">Vision</h2>

            <p className="text-slate-500">
              Help companies grow online with modern solutions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3 text-blue-600">Values</h2>

            <p className="text-slate-500">Quality, creativity and teamwork.</p>
          </div>
        </div>

        <h2 className="text-4xl font-bold text-center mb-10">Our Team</h2>

        <div className="flex flex-wrap justify-center gap-8">
          <TeamCard
            name="Ali Hassan"
            role="Developer"
            image="https://i.pravatar.cc/200?img=11"
          />

          <TeamCard
            name="Sara Benali"
            role="Designer"
            image="https://i.pravatar.cc/200?img=32"
          />

          <TeamCard
            name="Youssef Amrani"
            role="Project Manager"
            image="https://i.pravatar.cc/200?img=15"
          />
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
