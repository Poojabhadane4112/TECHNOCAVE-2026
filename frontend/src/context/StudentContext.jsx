import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "hackheist_student_state_v1";

const DEFAULT_STATE = {
  user: {
    name: "Pooja",
    email: "pooja.student@hackheist.edu",
    role: "Student",
    targetRole: "Full-Stack Software Engineer",
    graduationYear: "2027",
    bio: "Computer Science undergraduate focused on building data-driven web applications and mastering algorithms.",
  },
  settings: {
    darkMode: false,
    emailNotifications: true,
    weeklyDigest: true,
    aiSuggestions: true,
    placementAlerts: true,
    scoringWeights: {
      academics: 25,
      technical: 30,
      projects: 25,
      softSkills: 20,
    },
  },
  profile: {
    college: "National Institute of Technology",
    degree: "B.Tech",
    branch: "Computer Science & Engineering",
    year: "3",
    semester: "5",
    cgpa: "8.52",
    tenthPercentage: "91.4",
    twelfthPercentage: "88.6",
    backlogs: "0",
    attendance: "89",
    strengths: "Data Structures, Java, Database Management, React & Web Development",
    achievements: "Finalist at Smart Campus Hackathon, Merit Scholarship Holder (2024)",
  },
  semesters: [
    { id: 1, semester: "Semester 1", sgpa: 8.1, subjects: 6, status: "Completed" },
    { id: 2, semester: "Semester 2", sgpa: 8.4, subjects: 6, status: "Completed" },
    { id: 3, semester: "Semester 3", sgpa: 8.7, subjects: 7, status: "Completed" },
    { id: 4, semester: "Semester 4", sgpa: 8.9, subjects: 7, status: "Current" },
  ],
  academicStrengths: [
    "Data Structures",
    "Java",
    "Database Management",
    "Web Development",
    "Operating Systems",
  ],
  skills: [
    { id: 1, name: "Java", category: "Technical", level: 88, tag: "Language", lastUpdated: "2 days ago" },
    { id: 2, name: "React & JavaScript", category: "Technical", level: 84, tag: "Frontend", lastUpdated: "1 week ago" },
    { id: 3, name: "Data Structures & Algorithms", category: "Technical", level: 79, tag: "Core CS", lastUpdated: "3 days ago" },
    { id: 4, name: "SQL & Databases", category: "Technical", level: 82, tag: "Backend", lastUpdated: "5 days ago" },
    { id: 5, name: "Python", category: "Technical", level: 74, tag: "Language", lastUpdated: "2 weeks ago" },
    { id: 6, name: "Node.js & Express", category: "Technical", level: 68, tag: "Backend", lastUpdated: "1 week ago" },
    { id: 7, name: "System Design", category: "Technical", level: 55, tag: "Architecture", lastUpdated: "3 weeks ago" },
    { id: 8, name: "Analytical Problem Solving", category: "Soft", level: 76, tag: "Core", lastUpdated: "4 days ago" },
    { id: 9, name: "Communication", category: "Soft", level: 68, tag: "Interpersonal", lastUpdated: "1 week ago" },
    { id: 10, name: "Leadership & Teamwork", category: "Soft", level: 62, tag: "Collaboration", lastUpdated: "2 weeks ago" },
    { id: 11, name: "Time Management", category: "Soft", level: 78, tag: "Productivity", lastUpdated: "6 days ago" },
  ],
  projects: [
    {
      id: 1,
      title: "Smart Student Competency System",
      category: "Full Stack",
      status: "Completed",
      date: "Aug 2026",
      description: "Centralized student analytics platform with competency scoring, placement readiness evaluation, and RAG-based personalized insights.",
      techStack: ["React", "Node.js", "PostgreSQL", "RAG"],
      github: "https://github.com/pooja/hackheist",
      demo: "https://hackheist.vercel.app",
      impact: "Tracks 10+ competency dimensions across student cohorts",
    },
    {
      id: 2,
      title: "DSA Visual Practice Tracker",
      category: "Web App",
      status: "Completed",
      date: "May 2026",
      description: "Spaced-repetition problem tracker visualizing topic mastery across arrays, graphs, dynamic programming, and trees.",
      techStack: ["React", "Vite", "LocalStorage"],
      github: "https://github.com/pooja/dsa-tracker",
      demo: "",
      impact: "Improved daily problem-solving consistency by 45%",
    },
    {
      id: 3,
      title: "Campus Placement Prep Portal",
      category: "Full Stack",
      status: "Completed",
      date: "Feb 2026",
      description: "Curated repository of mock interviews, aptitude quizzes, and company-wise coding sheets for final-year students.",
      techStack: ["Java", "Spring Boot", "MySQL", "HTML/CSS"],
      github: "https://github.com/pooja/placement-portal",
      demo: "",
      impact: "Used by 120+ classmates during mock placement drives",
    },
    {
      id: 4,
      title: "AI Resume Keyword Analyzer",
      category: "AI / ML",
      status: "Completed",
      date: "Nov 2025",
      description: "NLP-based tool that compares student resumes against job descriptions to surface missing technical skills.",
      techStack: ["Python", "FastAPI", "NLP", "TF-IDF"],
      github: "https://github.com/pooja/resume-analyzer",
      demo: "",
      impact: "Highlights ATS skill gaps in under 2 seconds",
    },
    {
      id: 5,
      title: "RAG Career Guidance Assistant",
      category: "AI / ML",
      status: "In Progress",
      date: "Dec 2026",
      description: "Vector-retrieval assistant grounded in verified placement rubrics, course syllabi, and alumni interview logs.",
      techStack: ["Python", "Embeddings", "Vector DB", "React"],
      github: "https://github.com/pooja/rag-career-guide",
      demo: "",
      impact: "Delivers source-backed career roadmaps",
    },
    {
      id: 6,
      title: "Real-Time Peer Code Review Board",
      category: "Web App",
      status: "Planned",
      date: "Jan 2027",
      description: "Collaborative study workspace for peer feedback on GitHub pull requests and hackathon prototypes.",
      techStack: ["React", "WebSockets", "Node.js"],
      github: "",
      demo: "",
      impact: "Targeted for spring semester coding club",
    },
  ],
  achievements: [
    {
      id: 1,
      title: "Smart Campus Hackathon — Finalist",
      category: "Hackathon",
      issuer: "Department Innovation Cell",
      date: "Sep 2026",
      badge: "Top 5 Team",
      description: "Built an AI-assisted student competency analyzer in 24 hours among 60+ participating teams.",
    },
    {
      id: 2,
      title: "Oracle Certified Java Foundations",
      category: "Certification",
      issuer: "Oracle Academy",
      date: "Jun 2026",
      badge: "Verified",
      description: "Scored 91% in core Java OOP, collections, exception handling, and streams.",
    },
    {
      id: 3,
      title: "Dean's Merit Scholarship",
      category: "Award",
      issuer: "University Academic Council",
      date: "Apr 2026",
      badge: "Top 10%",
      description: "Awarded for sustaining a CGPA above 8.5 across consecutive semesters.",
    },
    {
      id: 4,
      title: "AWS Cloud Practitioner Essentials",
      category: "Certification",
      issuer: "AWS Training & Certification",
      date: "Jan 2026",
      badge: "Completed",
      description: "Foundational understanding of cloud architecture, IAM, storage, and deployment.",
    },
    {
      id: 5,
      title: "300+ Coding Problems Milestone",
      category: "Competition",
      issuer: "LeetCode & HackerRank",
      date: "Nov 2025",
      badge: "5★ Problem Solving",
      description: "Consistent daily practice covering greedy algorithms, trees, graphs, and DP.",
    },
    {
      id: 6,
      title: "Technical Club Workshop Lead",
      category: "Leadership",
      issuer: "CS Student Association",
      date: "Aug 2025",
      badge: "Mentor",
      description: "Hosted a React & Git bootcamp for 85+ first-year engineering students.",
    },
  ],
  milestones: [
    { id: 1, title: "First Hackathon", completed: true },
    { id: 2, title: "Java Certification", completed: true },
    { id: 3, title: "5 Projects Completed", completed: true },
    { id: 4, title: "10 Projects", completed: false },
    { id: 5, title: "Internship", completed: false },
  ],
  tasks: [
    { id: 1, title: "Add RAG demo screenshots", date: "Today", done: false },
    { id: 2, title: "Practice 2 System Design case studies", date: "Tomorrow", done: false },
    { id: 3, title: "Upload AWS certificate PDF", date: "25 Dec", done: false },
    { id: 4, title: "Mock interview with placement cell", date: "This week", done: false },
  ],
  growthHistory: [
    { month: "Jul", score: 54 },
    { month: "Aug", score: 62 },
    { month: "Sep", score: 70 },
    { month: "Oct", score: 69 },
    { month: "Nov", score: 76 },
    { month: "Dec", score: 82 },
  ],
  activities: [
    { id: 1, title: "Profile updated", description: "Academic information was reviewed", time: "Today" },
    { id: 2, title: "New project added", description: "Smart Student Competency System", time: "2 days ago" },
    { id: 3, title: "Skill updated", description: "Java proficiency raised to 88%", time: "5 days ago" },
  ],
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      user: { ...DEFAULT_STATE.user, ...(parsed.user || {}) },
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
        scoringWeights: {
          ...DEFAULT_STATE.settings.scoringWeights,
          ...(parsed.settings?.scoringWeights || {}),
        },
      },
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const addActivity = (title, description) => {
    setState((prev) => ({
      ...prev,
      activities: [
        { id: Date.now(), title, description, time: "Just now" },
        ...prev.activities.slice(0, 9),
      ],
    }));
  };

  const setDarkMode = (value) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        darkMode: typeof value === "function" ? value(prev.settings.darkMode) : value,
      },
    }));
  };

  const updateUser = (patch) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
    addActivity("Account updated", "User preferences were saved");
  };

  const updateSettings = (patch) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
        scoringWeights: patch.scoringWeights
          ? { ...prev.settings.scoringWeights, ...patch.scoringWeights }
          : prev.settings.scoringWeights,
      },
    }));
  };

  const updateProfile = (profileData) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...profileData } }));
    addActivity("Profile updated", "Academic information was saved");
  };

  const addSemester = (sem) => {
    setState((prev) => ({
      ...prev,
      semesters: [...prev.semesters, { ...sem, id: Date.now(), sgpa: Number(sem.sgpa), subjects: Number(sem.subjects) }],
    }));
    addActivity("Semester added", `${sem.semester} recorded (SGPA ${sem.sgpa})`);
  };

  const deleteSemester = (id) => {
    setState((prev) => ({
      ...prev,
      semesters: prev.semesters.filter((s) => s.id !== id),
    }));
  };

  const addAcademicStrength = (strength) => {
    const clean = strength.trim();
    if (!clean) return;
    setState((prev) => {
      if (prev.academicStrengths.includes(clean)) return prev;
      return { ...prev, academicStrengths: [...prev.academicStrengths, clean] };
    });
  };

  const removeAcademicStrength = (strength) => {
    setState((prev) => ({
      ...prev,
      academicStrengths: prev.academicStrengths.filter((s) => s !== strength),
    }));
  };

  const addSkill = (skill) => {
    setState((prev) => ({
      ...prev,
      skills: [{ ...skill, id: Date.now(), level: Number(skill.level), lastUpdated: "Just now" }, ...prev.skills],
    }));
    addActivity("Skill added", `${skill.name} (${skill.level}%) added to ${skill.category} skills`);
  };

  const updateSkill = (id, patch) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch, level: Number(patch.level ?? s.level), lastUpdated: "Just now" } : s)),
    }));
  };

  const deleteSkill = (id) => {
    setState((prev) => ({ ...prev, skills: prev.skills.filter((s) => s.id !== id) }));
  };

  const addProject = (project) => {
    setState((prev) => ({
      ...prev,
      projects: [{ ...project, id: Date.now() }, ...prev.projects],
    }));
    addActivity("New project added", project.title);
  };

  const updateProject = (id, patch) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deleteProject = (id) => {
    setState((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
  };

  const addAchievement = (achievement) => {
    setState((prev) => ({
      ...prev,
      achievements: [{ ...achievement, id: Date.now() }, ...prev.achievements],
    }));
    addActivity("Achievement logged", achievement.title);
  };

  const deleteAchievement = (id) => {
    setState((prev) => ({ ...prev, achievements: prev.achievements.filter((a) => a.id !== id) }));
  };

  const toggleMilestone = (id) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m)),
    }));
  };

  const addMilestone = (title) => {
    const clean = title.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      milestones: [...prev.milestones, { id: Date.now(), title: clean, completed: false }],
    }));
  };

  const toggleTask = (id) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  const metrics = useMemo(() => {
    const techSkills = state.skills.filter((s) => s.category === "Technical");
    const softSkills = state.skills.filter((s) => s.category === "Soft");

    const technicalAvg = techSkills.length
      ? Math.round(techSkills.reduce((acc, s) => acc + Number(s.level), 0) / techSkills.length)
      : 0;

    const softAvg = softSkills.length
      ? Math.round(softSkills.reduce((acc, s) => acc + Number(s.level), 0) / softSkills.length)
      : 0;

    const avgCgpa = state.semesters.length
      ? Number((state.semesters.reduce((acc, s) => acc + Number(s.sgpa), 0) / state.semesters.length).toFixed(2))
      : Number(state.profile.cgpa) || 0;

    const academicScore = Math.min(100, Math.round(avgCgpa * 10));

    const completedProjects = state.projects.filter((p) => p.status === "Completed").length;
    const inProgressProjects = state.projects.filter((p) => p.status === "In Progress").length;
    const projectScore = Math.min(100, Math.round(completedProjects * 18 + inProgressProjects * 9));

    const achievementScore = Math.min(100, Math.round(state.achievements.length * 14));

    const w = state.settings.scoringWeights;
    const totalWeight = w.academics + w.technical + w.projects + w.softSkills || 100;
    const overallScore = Math.round(
      (academicScore * w.academics +
        technicalAvg * w.technical +
        projectScore * w.projects +
        softAvg * w.softSkills) /
        totalWeight
    );

    const problemSolvingSkill =
      state.skills.find((s) => s.name.toLowerCase().includes("problem"))?.level ??
      state.skills.find((s) => s.name.toLowerCase().includes("data structures"))?.level ??
      technicalAvg;

    const communicationSkill =
      state.skills.find((s) => s.name.toLowerCase().includes("communication"))?.level ?? softAvg;

    const leadershipSkill =
      state.skills.find((s) => s.name.toLowerCase().includes("leadership"))?.level ?? softAvg;

    const profileFields = Object.values(state.profile);
    const filledFields = profileFields.filter((v) => String(v ?? "").trim().length > 0).length;
    const profileCompletion = Math.round((filledFields / profileFields.length) * 100);

    const readinessLabel =
      overallScore >= 82 ? "Placement Ready" : overallScore >= 70 ? "On Track" : overallScore >= 55 ? "Developing" : "Needs Focus";

    const strongestAreas = [...state.skills]
      .sort((a, b) => b.level - a.level)
      .slice(0, 3);

    const improvementAreas = [...state.skills]
      .sort((a, b) => a.level - b.level)
      .slice(0, 3);

    return {
      technicalAvg,
      softAvg,
      avgCgpa,
      academicScore,
      completedProjects,
      inProgressProjects,
      projectScore,
      achievementScore,
      overallScore,
      problemSolvingSkill,
      communicationSkill,
      leadershipSkill,
      profileCompletion,
      readinessLabel,
      strongestAreas,
      improvementAreas,
    };
  }, [state]);

  const value = {
    state,
    metrics,
    darkMode: state.settings.darkMode,
    setDarkMode,
    updateUser,
    updateSettings,
    updateProfile,
    addSemester,
    deleteSemester,
    addAcademicStrength,
    removeAcademicStrength,
    addSkill,
    updateSkill,
    deleteSkill,
    addProject,
    updateProject,
    deleteProject,
    addAchievement,
    deleteAchievement,
    toggleMilestone,
    addMilestone,
    toggleTask,
    resetAllData,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStudent() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudent must be used within StudentProvider");
  return ctx;
}
