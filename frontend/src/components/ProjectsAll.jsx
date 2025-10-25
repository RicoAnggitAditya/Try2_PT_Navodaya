import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { projects } from "../data/mock";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const ProjectsAll = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  // ✅ Tambahkan kategori baru
  const categories = [
    "All",
    "Technology Infrastructure",
    "Information & Communication",
    "Professional Services",
    "Design & Social Media",
    "Property",
    "Creative Technology",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl font-bold text-[#1A237E]"
          >
            All Projects
          </motion.h1>
          <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
            Discover our complete portfolio showcasing diverse projects across
            technology, design, property, and creative industries.
          </p>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-[#FF6F00] text-white hover:bg-[#FF6F00]/90"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-2 border-gray-100 hover:border-[#FF6F00] hover:shadow-2xl transition-all duration-300">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#FF6F00] text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.year}
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-[#FF6F00] font-medium mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A237E] mb-3 group-hover:text-[#FF6F00] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <Button
                    onClick={() => navigate(`/project/${project.id}`)}
                    variant="ghost"
                    className="text-[#FF6F00] hover:text-[#FF6F00] hover:bg-[#FF6F00]/10 p-0 h-auto font-semibold flex items-center gap-1"
                  >
                    View Details
                    <ExternalLink
                      size={16}
                      className="group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsAll;
