"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="bg-black/90 backdrop-blur-md text-white sticky top-0 z-50 border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

          <h1 className="text-2xl font-bold text-yellow-400 tracking-wide">
            SS Fortune City
          </h1>

          <div className="space-x-8 hidden md:flex text-sm font-light">
            <a className="hover:text-yellow-400 transition" href="#home">Home</a>
            <a className="hover:text-yellow-400 transition" href="#about">About</a>
            <a className="hover:text-yellow-400 transition" href="#services">Services</a>
            <a className="hover:text-yellow-400 transition" href="#projects">Projects</a>
            <a className="hover:text-yellow-400 transition" href="#why">Why Us</a>
            <a className="hover:text-yellow-400 transition" href="#contact">Contact</a>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative text-white text-center py-44 px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')] bg-cover bg-center scale-110"></div>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.4),transparent)]"></div>

        <div className="relative z-10" data-aos="fade-up">

          <h1 className="text-5xl md:text-7xl font-bold text-yellow-400">
            SS Fortune City
          </h1>

          <p className="mt-6 text-xl italic text-gray-200">
            “Where dreams meet design and land becomes legacy.”
          </p>

          <p className="mt-6 max-w-2xl mx-auto text-gray-300">
            Premium real estate development with trust, precision and luxury living standards.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <button className="bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
              Explore Projects
            </button>

            <button className="border border-yellow-400 text-yellow-400 px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition">
              Book Visit
            </button>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto py-24 px-6" data-aos="fade-up">
        <h2 className="text-4xl font-bold text-blue-950 mb-6">
          About SS Fortune City
        </h2>

        <p className="text-gray-700 text-lg leading-8">
          SS Fortune City is a trusted construction and real estate company
          specializing in residential layouts, plots, apartments, villas and contracting.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12 text-blue-950">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              ["🏡 Luxury Layouts","Premium gated communities with modern planning."],
              ["🏢 Apartments","Elegant high-rise living spaces."],
              ["🏗️ Contracting","End-to-end construction excellence."]
            ].map((s,i)=>(
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition"
                data-aos="zoom-in"
              >
                <h3 className="text-xl font-bold text-blue-950 mb-2">{s[0]}</h3>
                <p className="text-gray-600">{s[1]}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12 text-blue-950">
            Our Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <img className="rounded-xl shadow-lg hover:scale-105 transition"
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471" />

            <img className="rounded-xl shadow-lg hover:scale-105 transition"
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e" />

            <img className="rounded-xl shadow-lg hover:scale-105 transition"
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625" />

          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="py-24 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-10 text-blue-950">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition">
              <h3 className="font-semibold">Quality</h3>
              <p className="text-gray-600">Premium construction materials</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition">
              <h3 className="font-semibold">Trust</h3>
              <p className="text-gray-600">On-time delivery guarantee</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition">
              <h3 className="font-semibold">Design</h3>
              <p className="text-gray-600">Modern architecture</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 transition">
              <h3 className="font-semibold">Support</h3>
              <p className="text-gray-600">Customer-first approach</p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT (FIXED + FULL DETAILS BACK) */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-10">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-left mb-10">

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-yellow-500/20">
              <h3 className="text-yellow-400 font-semibold mb-2">📍 Address</h3>
              <p>SS Fortune City, Gajulpet, Nirmal District, Telangana, India.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-yellow-500/20">
              <h3 className="text-yellow-400 font-semibold mb-2">📞 Phone</h3>
              <p>+91 849907701, +91 9948880566</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-yellow-500/20">
              <h3 className="text-yellow-400 font-semibold mb-2">✉️ Email</h3>
              <p>ss.homes.and.developers@gmail.com</p>
            </div>

          </div>

          <iframe
            className="w-full h-72 rounded-xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15080.014161777159!2d78.32371129224991!3d19.107500613653926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcd8b7bfdebab4d%3A0x91a3d50f8830bb63!2sGajulpet%2C%20Telangana%20504106!5e0!3m2!1sen!2sin!4v1782910522806!5m2!1sen!2sin"
            loading="lazy"
            style={{ border: 0 }}
          />

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 py-10 text-center border-t border-yellow-500/20">
        <h3 className="text-yellow-400 text-xl font-bold">
          SS Fortune City
        </h3>
        <p className="mt-2">Luxury Real Estate • Construction • Development</p>
        <p className="text-sm mt-4">© 2026 All Rights Reserved</p>
      </footer>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/91849907701"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition"
      >
        💬 WhatsApp
      </a>

    </main>
  );
}