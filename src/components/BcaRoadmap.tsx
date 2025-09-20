import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, 
  Code, 
  Lightbulb, 
  Trophy, 
  Clock, 
  Users, 
  Star,
  ChevronDown,
  Play,
  CheckCircle,
  Target,
  Zap,
  Award,
  TrendingUp
} from "lucide-react";

const BcaRoadmap = () => {
  const [openSemester, setOpenSemester] = useState<number | null>(null);
  const [completedSemesters, setCompletedSemesters] = useState<Set<number>>(new Set());
  const [currentSemester, setCurrentSemester] = useState<number>(0);
  const [showStats, setShowStats] = useState(false);

  const roadmap = [
    {
      year: "Year 1 – Foundation",
      description: "Building strong fundamentals in computer science and programming",
      color: "from-blue-500 to-cyan-500",
      icon: <BookOpen className="w-6 h-6" />,
      semesters: [
        {
          name: "Semester 1",
          duration: "6 months",
          difficulty: "Beginner",
          subjects: [
            "Computer Fundamentals",
            "Discrete Mathematics",
            "Programming in C",
            "Basic Computer Architecture",
            "Communication and Presentation Skills",
            "Seminar",
          ],
          skills: [
            "Learn C Programming deeply",
            "Logical & Mathematical Thinking",
            "Computer Architecture Understanding",
            "Problem Solving Basics",
          ],
          projects: ["Calculator in C", "Student Record System", "Basic Architecture Study"],
          careerPaths: ["Software Developer", "System Programmer"],
          marketDemand: "High",
        },
        {
          name: "Semester II",
          duration: "6 months",
          difficulty: "Beginner-Intermediate",
          subjects: [
            "Computer-Oriented Statistical Methods",
            "Data Structures",
            "Environmental Science & Ethics",
            "Operating Systems",
            "Database Management Systems",
            "Workshop (Communication Skills)",
          ],
          skills: [
            "Master Data Structures (stack, queue, tree, graph)",
            "Understand OS basics (process, memory, file mgmt)",
            "Database Design & Management",
            "Algorithm Design",
          ],
          projects: ["Library Management System", "OS Simulation Project", "Database Design Project"],
          careerPaths: ["Backend Developer", "System Administrator"],
          marketDemand: "Very High",
        },
      ],
    },
    {
      year: "Year 2 – Core Programming & Development",
      description: "Diving deep into programming paradigms and software development",
      color: "from-purple-500 to-pink-500",
      icon: <Code className="w-6 h-6" />,
      semesters: [
        {
          name: "Semester III",
          duration: "6 months",
          difficulty: "Intermediate",
          subjects: [
            "Accounting and Management Control",
            "Computer System Organization",
            "Software Engineering",
            "Object-Oriented Programming & C++",
            "Modern Programming Tools and Techniques (Lab: VB)",
          ],
          skills: ["OOP Concepts in C++", "Software Engineering Principles", "Visual Basic Programming", "System Organization"],
          projects: ["Banking System using OOP", "VB Application Development", "Software Engineering Project"],
          careerPaths: ["Full Stack Developer", "Database Administrator"],
          marketDemand: "Very High",
        },
        {
          name: "Semester IV",
          duration: "6 months",
          difficulty: "Intermediate",
          subjects: [
            "Computer Networks",
            "Design and Analysis of Algorithms",
            "Java Programming",
            "Software Testing",
            "Project Work",
          ],
          skills: ["Java Programming", "Algorithm Analysis", "Network Protocols", "Software Testing Methodologies"],
          projects: ["Java Application Development", "Network Protocol Implementation", "Testing Framework"],
          careerPaths: ["Java Developer", "Network Engineer", "QA Engineer"],
          marketDemand: "Extremely High",
        },
      ],
    },
    {
      year: "Year 3 – Advanced Tech & Specialization",
      description: "Specializing in cutting-edge technologies and industry applications",
      color: "from-green-500 to-teal-500",
      icon: <Lightbulb className="w-6 h-6" />,
      semesters: [
        {
          name: "Semester V",
          duration: "6 months",
          difficulty: "Advanced",
          subjects: [
            "Unix Programming",
            "Object-Oriented Analysis and Design (OOAD) using UML",
            "Client-Server Computing",
            "Web Technologies",
            "Project Work",
          ],
          skills: ["Unix/Linux Programming", "UML Design", "Client-Server Architecture", "Web Development"],
          projects: ["Unix Shell Programming", "UML Design Project", "Client-Server Application"],
          careerPaths: ["System Administrator", "Web Developer", "Software Architect"],
          marketDemand: "Extremely High",
        },
        {
          name: "Semester VI",
          duration: "6 months",
          difficulty: "Advanced",
          subjects: [
            "Design and Analysis of Algorithms",
            "Client-Server Computing",
            "Project Work",
            "Electives (Mobile Application Development, Cloud Computing)",
          ],
          skills: ["Advanced Algorithm Design", "Distributed Systems", "Mobile Development", "Cloud Technologies"],
          projects: ["Major Project", "Mobile Application", "Cloud-based Solution"],
          careerPaths: ["Software Engineer", "Mobile Developer", "Cloud Engineer"],
          marketDemand: "Very High",
        },
      ],
    },
  ];

  const getSemesterIndex = (yearIndex: number, semesterIndex: number) => {
    return yearIndex * 2 + semesterIndex;
  };

  const toggleSemesterComplete = (semesterIndex: number) => {
    const newCompleted = new Set(completedSemesters);
    if (newCompleted.has(semesterIndex)) {
      newCompleted.delete(semesterIndex);
    } else {
      newCompleted.add(semesterIndex);
    }
    setCompletedSemesters(newCompleted);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-green-400 bg-green-400/20";
      case "Beginner-Intermediate": return "text-yellow-400 bg-yellow-400/20";
      case "Intermediate": return "text-orange-400 bg-orange-400/20";
      case "Advanced": return "text-red-400 bg-red-400/20";
      default: return "text-gray-400 bg-gray-400/20";
    }
  };

  const getMarketDemandColor = (demand: string) => {
    switch (demand) {
      case "High": return "text-blue-400 bg-blue-400/20";
      case "Very High": return "text-purple-400 bg-purple-400/20";
      case "Extremely High": return "text-pink-400 bg-pink-400/20";
      default: return "text-gray-400 bg-gray-400/20";
    }
  };

  const totalSemesters = roadmap.reduce((acc, year) => acc + year.semesters.length, 0);
  const completionPercentage = (completedSemesters.size / totalSemesters) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
        <div className="relative container mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-12"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                BCA Roadmap
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-8">
              Your complete journey through Bachelor of Computer Applications - from fundamentals to industry expertise
            </p>
            
            {/* Progress Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-6 mb-8"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{completedSemesters.size}/{totalSemesters}</div>
                    <div className="text-sm text-gray-300">Completed</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">{Math.round(completionPercentage)}%</div>
                    <div className="text-sm text-gray-300">Progress</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/20">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <div>
                    <div className="text-2xl font-bold text-white">3</div>
                    <div className="text-sm text-gray-300">Years</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">Overall Progress</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 pb-16">
        <div className="space-y-16">
          {roadmap.map((yearItem, yearIdx) => (
            <motion.div
              key={yearIdx}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: yearIdx * 0.2 }}
              className="space-y-8"
            >
              {/* Year Header */}
              <div className="text-center">
                <motion.div
                  className={`inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r ${yearItem.color} text-white shadow-2xl`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {yearItem.icon}
                  <div className="text-left">
                    <h2 className="text-3xl font-bold">{yearItem.year}</h2>
                    <p className="text-sm opacity-90">{yearItem.description}</p>
                  </div>
                </motion.div>
              </div>

              {/* Semesters Grid */}
              <div className="grid gap-8 md:grid-cols-2">
                {yearItem.semesters.map((sem, semIdx) => {
                  const uniqueIndex = getSemesterIndex(yearIdx, semIdx);
                  const isCompleted = completedSemesters.has(uniqueIndex);
                  const isOpen = openSemester === uniqueIndex;
                  
                  return (
                    <motion.div
                      key={semIdx}
                      className={`relative overflow-hidden rounded-3xl shadow-2xl backdrop-blur-sm border transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-gradient-to-br from-green-600/90 to-emerald-600/90 border-green-400/50' 
                          : 'bg-gradient-to-br from-slate-800/90 to-slate-700/90 border-white/10'
                      }`}
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      layout
                    >
                      {/* Semester Header */}
                      <div 
                        className="p-6 cursor-pointer"
                        onClick={() => setOpenSemester(isOpen ? null : uniqueIndex)}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <h3 className="text-2xl font-bold text-white">{sem.name}</h3>
                            <motion.button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSemesterComplete(uniqueIndex);
                              }}
                              className={`p-2 rounded-full transition-colors ${
                                isCompleted ? 'text-white' : 'text-gray-400 hover:text-white'
                              }`}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <CheckCircle className="w-6 h-6" />
                            </motion.button>
                          </div>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="w-6 h-6 text-white" />
                          </motion.div>
                        </div>

                        {/* Quick Info */}
                        <div className="flex flex-wrap gap-3 mb-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(sem.difficulty)}`}>
                            {sem.difficulty}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-medium text-blue-400 bg-blue-400/20">
                            <Clock className="w-3 h-3 inline mr-1" />
                            {sem.duration}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getMarketDemandColor(sem.marketDemand)}`}>
                            <TrendingUp className="w-3 h-3 inline mr-1" />
                            {sem.marketDemand} Demand
                          </span>
                        </div>

                        <p className="text-gray-300 text-sm">
                          {sem.subjects.length} subjects • {sem.skills.length} skills • {sem.projects.length} projects
                        </p>
                      </div>

                      {/* Expanded Content */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="px-6 pb-6"
                          >
                            <div className="space-y-6 pt-6 border-t border-white/20">
                              {/* Subjects */}
                              <div>
                                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                  <BookOpen className="w-5 h-5 text-blue-400" />
                                  Subjects
                                </h4>
                                <div className="grid gap-2 sm:grid-cols-2">
                                  {sem.subjects.map((sub, subIdx) => (
                                    <motion.div
                                      key={subIdx}
                                      className="px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500/80 to-blue-600/80 text-white text-sm backdrop-blur-sm border border-blue-400/30"
                                      whileHover={{ scale: 1.02, backgroundColor: "rgba(59, 130, 246, 0.9)" }}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3, delay: subIdx * 0.05 }}
                                    >
                                      {sub}
                                    </motion.div>
                                  ))}
                                </div>
                              </div>

                              {/* Skills */}
                              <div>
                                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                  <Zap className="w-5 h-5 text-green-400" />
                                  Key Skills
                                </h4>
                                <div className="grid gap-2">
                                  {sem.skills.map((skill, skIdx) => (
                                    <motion.div
                                      key={skIdx}
                                      className="px-4 py-3 rounded-xl bg-gradient-to-r from-green-500/80 to-green-600/80 text-white text-sm backdrop-blur-sm border border-green-400/30"
                                      whileHover={{ scale: 1.02, backgroundColor: "rgba(34, 197, 94, 0.9)" }}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3, delay: skIdx * 0.05 }}
                                    >
                                      {skill}
                                    </motion.div>
                                  ))}
                                </div>
                              </div>

                              {/* Projects */}
                              <div>
                                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                  <Target className="w-5 h-5 text-yellow-400" />
                                  Projects
                                </h4>
                                <div className="grid gap-2">
                                  {sem.projects.map((proj, prIdx) => (
                                    <motion.div
                                      key={prIdx}
                                      className="px-4 py-3 rounded-xl bg-gradient-to-r from-yellow-500/80 to-orange-500/80 text-white text-sm backdrop-blur-sm border border-yellow-400/30"
                                      whileHover={{ scale: 1.02, backgroundColor: "rgba(245, 158, 11, 0.9)" }}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.3, delay: prIdx * 0.05 }}
                                    >
                                      {proj}
                                    </motion.div>
                                  ))}
                                </div>
                              </div>

                              {/* Career Paths */}
                              <div>
                                <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                  <Award className="w-5 h-5 text-purple-400" />
                                  Career Opportunities
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                  {sem.careerPaths.map((career, cIdx) => (
                                    <motion.span
                                      key={cIdx}
                                      className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/80 to-pink-500/80 text-white text-sm backdrop-blur-sm border border-purple-400/30"
                                      whileHover={{ scale: 1.05 }}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ duration: 0.3, delay: cIdx * 0.1 }}
                                    >
                                      {career}
                                    </motion.span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Click on any semester to explore detailed curriculum, mark your progress, and track your learning journey through the comprehensive BCA program.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-5 h-5 inline mr-2" />
                Start Learning
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-white/10 text-white rounded-full font-semibold backdrop-blur-sm border border-white/20"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowStats(!showStats)}
              >
                <Star className="w-5 h-5 inline mr-2" />
                View Statistics
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BcaRoadmap;