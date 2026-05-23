"use client";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const handleHamburger = () => {
    setIsOpen(!isOpen);
  };

  const [success, setSuccess] = useState(false);
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const response = await fetch("https://formspree.io/f/movwpjnn", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      form.reset();
      setSuccess(true);
    }
  };
  return (
    <div className="bg-gray-100 overflow-hidden">
      <header className="bg-white sticky top-0 z-40 backdrop-blur border-b border-white/10">
        <div className="grid justify-between sm:justify-around sm:items-center grid-cols-3 sm:flex gap-1">
          <div className="ml-2 sm:ml-50">
            <img src="iims.png" alt="IIMS Logo" className="h-25 w-45 " />
          </div>
          <div className="sm:hidden text-center">
            <span className="text-[0.7rem] text-gray-700 font-semibold">
              INDIAN INSTITUTE OF MANAGEMENT SIRMAUR
            </span>
          </div>
          <div onClick={handleHamburger} className="text-4xl mx-auto my-auto sm:hidden">
            <GiHamburgerMenu />
          </div>
          <div className="w-full flex justify-center">
            <nav className={`flex flex-col sm:flex w-[50%] justify-around sm:flex-row sm:gap-x-14 sm:justify-around gap-4 py-5 text-gray-700 font-semibold text-[0.9rem] ${isOpen ? "block" : "hidden"} sm:block`}>
              <a href="#home" className="hover:text-blue-500 sm:flex-none transition">
                Home
              </a>
              <a href="#programs" className="hover:text-blue-500 sm:flex-none transition">
                Programs
              </a>
              <a href="#contact" className="hover:text-blue-500 sm:flex-none transition">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>
      <main>
        {/* Hero */}
        <section id="home" className=" text-gray-500 mt-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-10 sm:gap-6 p-6 sm:py-1 sm:px-16">
            <div className="m-5 sm:m-1 flex flex-col gap-5 sm:text-4xl">
              <span className="text-blue-900 sm:text-lg font-semibold border-slate-400 px-1 py-0.5 sm:px-3 rounded-lg text-[0.5rem]">
                - Be The Change
              </span>
              <h1 className="pt-2 pb-6 bg-clip-text text-transparent sm:text-6xl bg-linear-to-b from-blue-400 to-blue-800 text-4xl">
                India's First AI-Native MBA for Working Professionals.
              </h1>
              <h2 className="text-gray-700 sm:text-2xl text-sm ml-0 sm:ml-5 font-medium">
                Earn an MBA degree from IIM Sirmaur without quitting your job.
              </h2>
              <div>
                <button className="pt-5 ml-0 sm:ml-5">
                  <a href="#contact" className="text-black border bg-green-400 border-slate-400 px-3 font-semibold pb-2 pt-0.5 rounded-xl text-[1rem]" >Apply Now</a>
                </button>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border-2 p-1 border-black shadow-2xl">
              <video src="hero.mp4" className="h-full w-full rounded-lg" autoPlay muted loop />
            </div>
          </div>
        </section>
        {/* Program */}
        <section id="programs">
          <h1 className="text-3xl block sm:hidden sm:text-lg text-center sm:text-start ml-0 sm:px-20 font-semibold pt-10 sm:pt-26">Programs</h1>
          <div className="p-6 sm:p-30">
            <div className="border border-gray-500 p-1">
              <div className="mx-auto flex sm:hidden flex-col shadow-xl items-center">
                <img src="card.jpg" alt="online mba card" className="h-full w-full" />
              </div>
              <div className="pt-3 text-start sm:text-center">
                <span className="text-blue-900 sm:text-4xl sm:border-2 text-start font-semibold border border-slate-400 px-2 py-1 rounded-lg text-[0.8rem]">
                  AI Native MBA
                </span>
                <ul className="py-4">
                  <li>
                    <div className="flex items-center">
                      <div>
                        <FaCheckCircle className="text-green-500 text-[0.7rem] " />
                      </div>
                      <p className="text-[0.9rem] sm:text-3xl">100% Live Online Weekend Classes.</p>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <div>
                        <FaCheckCircle className="text-green-500 my-auto text-[0.7rem]" />
                      </div>
                      <p className="text-[0.9rem] sm:text-3xl">Direct IIM Alumni Status.</p>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <div>
                        <FaCheckCircle className="text-green-500 my-auto text-[0.7rem] " />
                      </div>
                      <p className="text-[0.9rem] sm:text-3xl">24-Month Duration with Campus Immersions.</p>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <div>
                        <FaCheckCircle className="text-green-500 my-auto text-[0.7rem]" />
                      </div>
                      <p className="text-[0.9rem] sm:text-3xl">Specializations: AI-Powered Finance, Marketing, and Operations.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* Eligibility Tag */}
        <section className="relative -top-12 sm:-top-40 sm:left-300 md:left-260 bg-blue-200 p-2 rounded-lg sm:w-[25%] w-[50%] text-[0.6rem] left-36">
          <div>
            <div>
              <ol>
                <li>
                  <span className="font-bold sm:text-lg">
                    Eligibility
                  </span>
                  <p className="sm:text-lg">
                    Bachelor's Degree (50%+) + Min. 2 Years Work Experience.
                  </p>
                </li>
                <li>
                  <span className="font-bold sm:text-lg">Application Deadline</span>
                  <p className="sm:text-lg">
                    31st July 2026.
                  </p>
                </li>
                <li>
                  <span className="font-bold sm:text-lg">Contact for Queries</span>
                  <p className="sm:text-lg">
                    +91 98765 43210.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>
        {/* Contact */}
        <section id="contact">
          <div className="mt-10 p-2 sm:p-20 sm:mt-0 relative -top-20 sm:-top-30">
            <div className="p-2 sm:px-20" id="contact">
               <h1 className="text-3xl text-center font-semibold pb-5 ">Get In Touch</h1>
              <div className="bg-gray-200 rounded-4xl text-black p-6 bg-cover ">
                <div className="max-w-2xl mx-auto px-4 py-6 ">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name*"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email*"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                      type="tel"
                      name="tel"
                      placeholder="Phone Number*"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                      type="text"
                      name="current designation"
                      placeholder="Current Designation*"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    {/* Anti-spam honeypot field */}
                    <input type="text" name="_gotcha" className="hidden" />

                    <input
                      type="text"
                      name="experience"
                      placeholder="Experience*"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                    ></input>

                    <button
                      type="submit"
                      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
                    >
                      Send Message
                    </button>
                  </form>

                  {success && (
                    <div className="mt-4 text-green-600 font-medium text-center">
                      ✅ Message sent successfully!
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-gray-700 text-white text-center py-4">
        <p>&copy; 2026 Indian Institute of Management Sirmaur. All rights reserved.</p>
        <div>
          <nav className="flex w-full p-5 justify-between sm:justify-around text-white font-semibold text-[0.9rem]">
              <a href="#home" className="hover:text-blue-500 transition">
                Home
              </a>
              <a href="#programs" className="hover:text-blue-500 transition">
                Programs
              </a>
              <a href="#contact" className="hover:text-blue-500 transition">
                Contact
              </a>
            </nav>
        </div>
      </footer>
    </div>
  );
}
