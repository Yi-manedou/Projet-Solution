import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";

function Services() {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    console.log("Services page loaded");
  }, []);

  const services = [
    {
      title: "Web Design",
      description: "Modern and elegant website designs.",
    },
    {
      title: "Development",
      description: "Fast and responsive web applications.",
    },
    {
      title: "SEO Optimization",
      description: "Improve your website visibility on search engines.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-8">Our Services</h1>

        <button
          onClick={() => setOpen(!open)}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl"
        >
          Choose Service
        </button>

        {open && (
          <div className="flex flex-col gap-3 items-center mt-6">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setSelectedService(service)}
                className="bg-white shadow px-6 py-3 rounded-xl w-60"
              >
                {service.title}
              </button>
            ))}
          </div>
        )}

        {selectedService && (
          <ServiceCard
            title={selectedService.title}
            description={selectedService.description}
          />
        )}
      </section>

      <Footer />
    </>
  );
}

export default Services;