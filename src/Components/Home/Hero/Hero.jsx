import React, { useEffect, useState } from "react";
import Rcta from "../../cta/request_a_call_back";
import "./Hero.css";
const Hero = () => {
  const slides = [
    {
      src: "/images/professional-woman-hero.jpg",
      alt: "Professional woman learner in a modern office, looking confident",
    },
    {
      src: "src/Components/Home/Hero/professional-woman-hero-2.jpg",
      alt: "Professional woman presenting to a team in a modern office",
    },
    {
      src: "/images/professional-woman-hero-3.jpg",
      alt: "Professional woman with laptop in a coworking space",
    },
  ];

  const universities = [
    {
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/logo/iit-kanpur-logo-round.webp",
      name: "E&ICT Academy IIT Kanpur",
    },
    {
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/logo/iitg-logo.webp",
      name: "E&ICT Academy IIT Guwahati",
    },
    {
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/logo/iimv-brochure-logo.webp",
      name: "IIM Visakhapatnam",
    },
    {
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/IIMT-H.webp",
      name: "IIM Tiruchirappalli",
    },
    {
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/xlri-logo.jpg",
      name: "XLRI",
    },
    {
      name: "Walmart Global Tech India",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Walmart.webp",
    },
    {
      name: "Chegg Inc",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Chegg%20Inc.webp",
    },
    {
      name: "Atlassian",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/atlassian-v1.webp",
    },
    {
      name: "Razorpay",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/razorpay.svg",
    },
    {
      name: "Shell",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/shell.webp",
    },
    {
      name: "Gaurav Trivedi",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/gaurav-trivedi-v1.webp",
      s: "Assistant Professor",
      organization: "IIT Guwahati",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/iitg.webp",
    },
    {
      name: "Asad Abrar",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Asad%20Abrar.svg",
      img: "Ex-Group Product Manager",
      organization: "IIT Guwahati",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Meesho_logo.svg",
    },
    {
      name: "Harihara",
      position: "Senior Program Manager",
      organization: "Amazon",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Harihara-v1.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/amazon.webp",
    },
    {
      name: "Shailendra",
      position: "Ex-Vice President of Product",
      organization: "Change Engine",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Shailendra-v1.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/spinny.webp",
    },
    {
      name: "Rajib Roy",
      position: "Product Manager",
      organization: "Walmart Global Tech India",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Rajib-v1.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Walmart.webp",
    },
    {
      name: "Gaurav Verma",
      position: "Product Manager II",
      organization: "Chegg Inc",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Gaurav.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Chegg%20Inc.webp",
    },
    {
      name: "Premanku Chakraborty",
      position: "Senior Product Manager",
      organization: "Atlassian",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Premanku.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/atlassian-v1.webp",
    },
    {
      name: "Pratul Gupta",
      position: "Product Manager",
      organization: "Razorpay",
      im: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Pratul.webp",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/razorpay.svg",
    },
    // {
    //   img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/logo/soj-brochure-logo.webp",
    //   name: "SP Jain",
    // },
  ];

  const companies = [
    {
      name: "Walmart Global Tech India",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Walmart.webp",
    },
    {
      name: "Chegg Inc",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Chegg%20Inc.webp",
    },
    {
      name: "Atlassian",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/atlassian-v1.webp",
    },
    {
      name: "Razorpay",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/razorpay.svg",
    },
    {
      name: "Shell",
      img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/shell.webp",
    },
    // {
    //   name: "Monks Learning Labs",
    //   img: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/monks-learning-labs.webp",
    // },
  ];

  const faculty = [
    {
      name: "Gaurav Trivedi",
      position: "Assistant Professor",
      organization: "IIT Guwahati",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/gaurav-trivedi-v1.webp",
      organization_image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/iitg.webp",
    },
    {
      name: "Gaurav Trivedi",
      position: "Assistant Professor",
      organization: "IIT Guwahati",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Pratul.webp",
      organization_image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/iitg.webp",
    },
    {
      name: "Gaurav Trivedi",
      position: "Assistant Professor",
      organization: "IIT Guwahati",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Shailendra-v1.webp",
      organization_image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/iitg.webp",
    },
    {
      name: "Rajib Roy",
      position: "Product Manager",
      organization: "Walmart Global Tech India",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Rajib-v1.webp",
      organization_image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/Walmart.webp",
    },

    {
      name: "Premanku",
      position: "Senior Product Manager",
      organization: "Atlassian",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/Faculty/IITG-Faculty/Premanku.webp",
      organization_image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/company-images/atlassian-v1.webp",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      5000
    );
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <>
      <div className="main-container-4 xl:px-12 px-0  font-circular">
        {/*<div className="home-gradient-right" /> */}
        <div className="home-4-container w-full max-w-[85rem] flex justify-center relative md:flex-row flex-col xl:px-0 px-4 py-10">
          <div className="flex flex-col items-start justify-between md:justify-between  gap-20 md:grid md:grid-cols-2 md:items-start">
            {/* Copy + CTAs */}
            <div className="flex flex-col gap-6">
              <header className="space-y-3">
                {/* <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-600">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-amber-500"
                  aria-hidden="true"
                />
                Industry-Ready Learning
              </p> */}
                <h1 className="text-pretty capitalize text-3xl mt-4 md:text-left text-center font-semibold leading-tight md:text-4xl lg:text-6xl">
                  Advance your career with outcome-driven programs
                </h1>
                <p className="max-w-prose md:text-left text-center text-base leading-relaxed mt-8 text-gray-600">
                  Master in-demand skills with mentorship, hands-on projects,
                  and career support. Learn from experts and build a portfolio
                  that gets you hired.
                </p>
              </header>

              <div className="flex flex-col  md:items-start center gap-3 sm:flex-row">
                <button className="bg-[#1A73E8] p-2 rounded-md hover:bg-blue-500 text-white">
                  Explore Programs
                </button>
                <button
                  variant="outline"
                  className="border-gray-300 p-2 border-2 rounded-md bg-transparent"
                >
                  Get Free Counseling
                </button>
              </div>

              {/* Trust/proof points */}
              <ul className="mt-2 grid grid-cols-3 gap-4 text-sm md:text-left text-center text-gray-700 sm:max-w-md">
                <li className="flex flex-col">
                  <span className="font-semibold text-gray-900">200k+</span>
                  <span>Learners</span>
                </li>
                <li className="flex flex-col">
                  <span className="font-semibold text-gray-900">4.8/5</span>
                  <span>Avg. Rating</span>
                </li>
                <li className="flex flex-col">
                  <span className="font-semibold text-gray-900">
                    Top Hiring
                  </span>
                  <span>Partner Network</span>
                </li>
              </ul>
            </div>

            {/* Compact intake card replaced with a professional woman image */}
            <div className="home-4-container-right hidden md:py-0 py-16 md:flex justify-center">
              <div className="relative w-full max-w-xl lg:max-w-2xl">
                <img
                  loading="lazy"
                  src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/professional-woman-hero-2.jpg"
                  alt="home"
                  className="w-full h-[445px] rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="md:mt-10 mt-2 m-4 md:text-left text-center bg-gradient-to-r w-full bg-blue-100 px-6 py-3 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-gray-800 md:text-xl">
            ⏳ <span className="font-semibold ">Limited Seats!</span> New cohorts
            start soon. Apply early to secure your spot.
          </p>
          <button
            variant="ghost"
            className="text-blue-600 p-2 text-xl bg-white rounded-md md:rounded-none md:bg-transparent w-full md:w-[300px] mt-2 md:mt-0 semibold hover:underlin e"
          >
            View Upcoming Batches →
          </button>
        </div>

        {/* Small highlight strip */}
      </div>

      <section className="w-full rounded-md py-4 md:mt-12 mt-4 font-circular bg-gray-50">
        <h2 className="text-2xl font-bold text-center mb-10">
          Learn from Industry Leaders & Top Faculty
        </h2>

        {/* Universities Row */}
        <div className="w-full flex justify-center items-center mt-2 pb-10">
          {/* Static Grid for md and larger */}
          {/* <ul className="hidden sm:grid grid-cols-3 md:grid-cols-6 xl:grid-cols-6 gap-6 md:gap-8 xl:gap-12 mb-12">
      {universities.map((u, idx) => (
        <li key={idx} className="flex flex-col items-center">
          <img
            src={u.img}
            alt={u.name}
            className="h-14 object-contain transition"
          />
          <p className="mt-2 text-sm font-medium text-gray-700">{u.name}</p>
        </li>
      ))}
    </ul> */}

          {/* Infinite Scrolling for smaller screens */}
          <div className="overflow-hidden relative w-full">
            <div className="flex mt-4 whitespace-nowrap animate-marquee">
              {/* Duplicate items to ensure smooth looping */}
              {[...universities, ...universities].map((u, index) => (
                <div key={index} className="flex flex-col items-center px-8">
                  <img
                    src={u.img}
                    alt={u.name}
                    className="h-14 object-contain"
                  />
                  {/* <p className="mt-2 text-xs font-medium text-gray-700">{u.name}</p> */}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
