import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ExperienceSkills = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const skillsCategories = [
    {
      title: "Backend & Core",
      skills: ["Core Java", "Advanced Java", "Data Structures & Algorithms (DSA)"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)"]
    },
    {
      title: "Databases & Querying",
      skills: ["SQL", "MySQL", "PL/SQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "Amazon Web Services (AWS)"]
    }
  ];

  return (
    <section 
      id="skills" 
      className="bg-[#fcfcfc] py-28 px-6 md:px-12 w-full relative overflow-hidden bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:60px_60px] border-b border-gray-100"
    >
      {/* Decorative stars */}
      <div className="absolute top-10 left-10 text-red-500/10 pointer-events-none">
        <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-left" data-aos="fade-up">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-xs text-gray-600 font-bold mb-6 tracking-widest uppercase bg-white shadow-sm">
            Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-none tracking-tight">
            Skills & Experience<span className="text-[#ff2a2a]">.</span>
          </h2>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Experience (Timeline) */}
          <div className="lg:col-span-5 flex flex-col" data-aos="fade-right">
            <h3 className="text-2xl font-black text-gray-900 mb-8 pb-3 border-b-2 border-black tracking-tight">
              Work Experience
            </h3>
            
            <div className="relative border-l-2 border-gray-200 pl-8 ml-2 flex flex-col gap-12">
              {/* Timeline Item */}
              <div className="relative">
                {/* Red Timeline dot */}
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#ff2a2a] border-4 border-white shadow-md flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></div>
                </div>

                <span className="text-xs font-bold text-[#ff2a2a] bg-red-500/5 px-3 py-1 rounded-full border border-red-500/10 uppercase tracking-widest">
                  Internship
                </span>
                
                <h4 className="text-xl font-bold text-gray-900 mt-4">
                  Java Full Stack Developer Intern
                </h4>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-sm font-semibold text-gray-600 mt-1 mb-4">
                  <span>JSpiders</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Rajajinagar, Bengaluru</span>
                </div>
                
                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  Undergoing intensive training and hands-on project development in Java enterprise technologies. Gaining practical experience in frontend engineering, backend integration with Spring Boot, REST APIs, and database modeling, querying, and optimization with MySQL, PL/SQL, and SQL Server.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Skills Grid */}
          <div className="lg:col-span-7 flex flex-col" data-aos="fade-left" data-aos-delay="200">
            <h3 className="text-2xl font-black text-gray-900 mb-8 pb-3 border-b-2 border-black tracking-tight">
              Technical Skills
            </h3>

            <div className="flex flex-col gap-6 w-full">
              {skillsCategories.map((category, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-gray-200/60 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_40px_rgba(255,42,42,0.05)] hover:border-red-500/20 transition-all duration-500 flex flex-col gap-4"
                >
                  <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#ff2a2a]">
                    {category.title}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="px-4 py-2 text-xs md:text-sm font-bold rounded-2xl bg-gray-50 border border-gray-200 text-gray-700 hover:bg-black hover:text-white hover:border-black transition-all duration-300 shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ExperienceSkills;
