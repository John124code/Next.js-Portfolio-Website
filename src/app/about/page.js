'use client';

import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get to know the person behind the code
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <Image
              src="/profile-placeholder.jpg"
              alt="John Doe"
              width={400}
              height={400}
              className="rounded-lg shadow-lg"
              style={{ objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE2MCIgcj0iNjAiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+YXRoIGQ9Ik0xMDAgMzQwQzEwMCAyNzEuNjM0IDE0My40MzEgMjE0IDIwMCAyMTRDMjU2LjU2OSAyMTQgMzAwIDI3MS42MzQgMzAwIDM0MEgxMDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=";
              }}
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Hello, I'm John Doe
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              I'm a passionate full stack developer with over 5 years of experience 
              building web applications. I love creating digital experiences that 
              are both beautiful and functional.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              My journey in web development started during college, and since then, 
              I've had the opportunity to work with amazing teams and build products 
              that have positively impacted thousands of users.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or enjoying the outdoors with 
              my camera in hand.
            </p>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Experience
          </h2>
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Senior Full Stack Developer
                </h3>
                <span className="text-gray-500 dark:text-gray-400">2022 - Present</span>
              </div>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                TechCorp Solutions
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Lead development of scalable web applications using React, Node.js, and AWS. 
                Mentored junior developers and implemented best practices that improved 
                team productivity by 40%.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Full Stack Developer
                </h3>
                <span className="text-gray-500 dark:text-gray-400">2020 - 2022</span>
              </div>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                StartupXYZ
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Built and maintained multiple web applications serving 50K+ users. 
                Collaborated with design team to implement pixel-perfect UIs and 
                optimized application performance.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Junior Developer
                </h3>
                <span className="text-gray-500 dark:text-gray-400">2019 - 2020</span>
              </div>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                WebDev Agency
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Developed responsive websites and web applications for various clients. 
                Gained experience in modern frontend frameworks and backend technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Education
          </h2>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Bachelor of Science in Computer Science
              </h3>
              <span className="text-gray-500 dark:text-gray-400">2015 - 2019</span>
            </div>
            <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
              State University
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Graduated Magna Cum Laude with a focus on software engineering and 
              web development. Completed senior capstone project building a 
              full-stack application for student organizations.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Frontend
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>React & Next.js</li>
                <li>TypeScript & JavaScript</li>
                <li>Tailwind CSS & Styled Components</li>
                <li>HTML5 & CSS3</li>
                <li>Responsive Design</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Backend
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>Node.js & Express</li>
                <li>Python & Django</li>
                <li>RESTful APIs</li>
                <li>GraphQL</li>
                <li>Microservices</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Tools & Database
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>MongoDB & PostgreSQL</li>
                <li>AWS & Docker</li>
                <li>Git & GitHub</li>
                <li>Jest & Cypress</li>
                <li>CI/CD Pipelines</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
