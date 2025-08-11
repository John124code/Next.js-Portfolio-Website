'use client';

import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with user authentication, shopping cart, payment processing, and admin dashboard. Built with modern technologies for optimal performance and user experience.",
      longDescription: "This comprehensive e-commerce solution includes features like product catalog, user authentication, shopping cart functionality, secure payment processing with Stripe, order management, and an admin dashboard for inventory management. The platform is fully responsive and optimized for SEO.",
      image: "/project1-placeholder.jpg",
      technologies: ["Next.js", "React", "Stripe", "MongoDB", "Tailwind CSS", "Node.js"],
      liveUrl: "https://example-ecommerce.com",
      githubUrl: "https://github.com/johndoe/ecommerce-platform",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
      longDescription: "This task management application enables teams to collaborate effectively with features like real-time updates, task assignment, project timelines, file sharing, and progress tracking. Built with Socket.io for real-time communication and PostgreSQL for robust data management.",
      image: "/project2-placeholder.jpg",
      technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Express", "Redux"],
      liveUrl: "https://example-taskmanager.com",
      githubUrl: "https://github.com/johndoe/task-manager",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather dashboard featuring interactive charts, location-based forecasts, and detailed weather analytics.",
      longDescription: "An intuitive weather dashboard that provides comprehensive weather information including current conditions, 7-day forecasts, interactive charts showing temperature and precipitation trends, and location-based weather alerts. Features a clean, responsive design with dark mode support.",
      image: "/project3-placeholder.jpg",
      technologies: ["React", "Chart.js", "Weather API", "Tailwind CSS", "Geolocation"],
      liveUrl: "https://example-weather.com",
      githubUrl: "https://github.com/johndoe/weather-dashboard",
      featured: false
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      description: "A comprehensive social media management dashboard for scheduling posts, analytics, and managing multiple social platforms.",
      longDescription: "This social media management tool allows users to manage multiple social media accounts from one dashboard. Features include post scheduling, analytics tracking, engagement metrics, content calendar, and automated posting across platforms like Twitter, Facebook, and Instagram.",
      image: "/project4-placeholder.jpg",
      technologies: ["Vue.js", "Python", "Django", "PostgreSQL", "Redis", "Celery"],
      liveUrl: "https://example-socialdash.com",
      githubUrl: "https://github.com/johndoe/social-dashboard",
      featured: false
    },
    {
      id: 5,
      title: "Recipe Sharing Platform",
      description: "A community-driven recipe sharing platform with user profiles, recipe collections, and cooking tips.",
      longDescription: "A vibrant community platform where cooking enthusiasts can share recipes, create collections, rate dishes, and connect with other home cooks. Features include recipe search with filters, nutritional information, step-by-step cooking guides, and user-generated content moderation.",
      image: "/project5-placeholder.jpg",
      technologies: ["Next.js", "Firebase", "React", "Tailwind CSS", "Algolia Search"],
      liveUrl: "https://example-recipes.com",
      githubUrl: "https://github.com/johndoe/recipe-platform",
      featured: false
    },
    {
      id: 6,
      title: "Financial Tracker",
      description: "A personal finance management application with expense tracking, budgeting tools, and financial insights.",
      longDescription: "A comprehensive personal finance application that helps users track expenses, set budgets, monitor financial goals, and gain insights into spending patterns. Features include bank account integration, automated categorization, bill reminders, and detailed financial reports with visualizations.",
      image: "/project6-placeholder.jpg",
      technologies: ["React Native", "Node.js", "MongoDB", "Express", "Chart.js", "Plaid API"],
      liveUrl: "https://example-finance.com",
      githubUrl: "https://github.com/johndoe/finance-tracker",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  const ProjectCard = ({ project, featured = false }) => (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden ${featured ? 'lg:col-span-2' : ''}`}>
      <div className="relative h-64">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          onError={(e) => {
            e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjE1MCIgeT0iMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzlDQTNBRiIvPgo8dGV4dCB4PSIyMDAiIHk9IjE2MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNjM3NEIxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Qcm9qZWN0PC90ZXh0Pgo8L3N2Zz4K";
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {featured ? project.longDescription : project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm px-3 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-4 py-2 rounded-md transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Code
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            My Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Here's a collection of projects I've worked on, showcasing different 
            technologies and problem-solving approaches. Each project represents 
            a unique challenge and learning experience.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Featured Projects
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured={true} />
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Other Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Interested in Working Together?
            </h2>
            <p className="text-lg mb-6">
              I'm always excited to take on new challenges and collaborate on innovative projects.
            </p>
            <Link
              href="/contact"
              className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
