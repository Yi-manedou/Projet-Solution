import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    console.log("Contact page loaded");
  }, []);

  const handleSubmit = () => {
    if (!name || !email || !message) {
      setResult("Please fill all fields");
    } else {
      setResult("Message sent successfully");
    }
  };

  return (
    <>
      <Navbar />

      <section className="py-20 px-6">
        <div className="max-w-xl mx-auto bg-white shadow rounded-2xl p-10">
          <h1 className="text-4xl font-bold text-center mb-8">Contact Us</h1>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-xl p-3"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-xl p-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Your Message"
              className="border rounded-xl p-3 h-32"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white py-3 rounded-xl"
            >
              Send Message
            </button>

            {result && <p className="text-center text-slate-600">{result}</p>}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
