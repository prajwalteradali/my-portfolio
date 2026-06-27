import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Projects = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const projectsList = [
    {
      number: "01",
      title: "Design of Dual-Module System for Autonomous Transportation and Goods Protection",
      category: "Embedded & Autonomous Systems",
      description: "This project focuses on developing an autonomous transportation system with two integrated modules: one for automatic movement of goods and another for goods protection. The transportation module uses sensors and control systems to navigate and deliver items without human intervention. The protection module monitors the goods using security features such as obstacle detection, tracking, and alerts. The system enhances efficiency, safety, and reliability in logistics and material handling applications.",
      skills: ["Embedded C", "Microcontrollers", "Sensor Integration", "Control Systems", "Obstacle Detection"],
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#ff2a2a] group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      )
    },
    {
      number: "02",
      title: "Movie Booking Application",
      category: "Java Full Stack Web App",
      description: "A web-based platform that allows users to browse movies, view show timings, select seats, and book tickets online. Includes a user-friendly interface for customers and an admin panel for managing movies, theaters, schedules, and bookings. Features real-time seat availability checks to prevent duplicate bookings.",
      skills: ["Java", "Spring Boot", "REST APIs", "JavaScript", "HTML & CSS", "MySQL / PostgreSQL"],
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#ff2a2a] group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
          <line x1="7" y1="2" x2="7" y2="22"/>
          <line x1="17" y1="2" x2="17" y2="22"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <line x1="2" y1="7" x2="7" y2="7"/>
          <line x1="2" y1="17" x2="7" y2="17"/>
          <line x1="17" y1="17" x2="22" y2="17"/>
          <line x1="17" y1="7" x2="22" y2="7"/>
        </svg>
      )
    },
    {
      number: "03",
      title: "Cafe Food Ordering Application",
      category: "Java Full Stack Web App",
      description: "A web-based ordering application that allows customers to browse menu items, customize orders, add items to the cart, and make secure payments. Cafe staff can manage menu items, pricing, and track order status in real time via an admin panel. Designed to reduce manual processing and improve cafe operational efficiency.",
      skills: ["Java", "Spring Boot", "REST APIs", "JavaScript", "HTML & CSS", "MySQL / PostgreSQL"],
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#ff2a2a] group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
          <line x1="6" y1="1" x2="6" y2="4"/>
          <line x1="10" y1="1" x2="10" y2="4"/>
          <line x1="14" y1="1" x2="14" y2="4"/>
        </svg>
      )
    }
  ];

  return (
    <section 
      id="projects" 
      className="bg-[#080808] py-28 px-6 md:px-12 w-full relative overflow-hidden border-t border-gray-900"
    >
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-700/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20" data-aos="fade-up">
          <div>
            <div className="inline-block border border-red-500/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-6 tracking-widest uppercase bg-red-500/5">
              Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight">
              Featured Projects<span className="text-[#ff2a2a]">.</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm md:text-base max-w-sm font-medium mt-6 md:mt-0 leading-relaxed">
            A showcase of my projects bridging web development, full-stack enterprise systems, and embedded technology.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, idx) => (
            <div 
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 150}
              className="group bg-[#121212]/80 border border-white/5 rounded-3xl p-8 flex flex-col justify-between hover:border-red-500/30 hover:bg-[#141414] transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_40px_rgba(255,42,42,0.1)] relative overflow-hidden min-h-[480px]"
            >
              {/* Background Card Number */}
              <span className="absolute -top-6 -right-4 text-[7rem] md:text-[8rem] font-black font-sans leading-none text-white/[0.02] group-hover:text-red-500/[0.04] transition-colors duration-500 select-none">
                {project.number}
              </span>

              {/* Card Top: Icon & Category */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-[#ff2a2a] group-hover:border-red-500 transition-all duration-500">
                    {project.icon}
                  </div>
                  <span className="text-[10px] md:text-xs font-bold tracking-wider text-gray-500 uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-[#ff2a2a] transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              {/* Card Bottom: Skills Used */}
              <div>
                <div className="h-[1px] w-full bg-white/5 mb-6"></div>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-white/5 border border-white/10 text-gray-300 hover:border-red-500/30 hover:text-white transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
