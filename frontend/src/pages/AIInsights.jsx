import { useRef, useState } from "react";
import {
  Sparkles,
  Send,
  BookOpen,
  Lightbulb,
  Target,
  Database,
} from "lucide-react";

import Layout from "../components/Layout";
import { useStudent } from "../context/StudentContext";
import "./Pages.css";

function buildRagResponse(question, state, metrics) {
  const q = question.toLowerCase();
  const topStrength = metrics.strongestAreas[0];
  const weakest = metrics.improvementAreas[0];
  const secondWeak = metrics.improvementAreas[1];
  const completedCount = metrics.completedProjects;

  if (q.includes("placement") || q.includes("ready") || q.includes("interview")) {
    return {
      text: `Your current placement readiness score is ${metrics.overallScore}% (${metrics.readinessLabel}) for ${state.user.targetRole} roles. Your strongest pillar is ${topStrength?.name || "Technical Skills"} (${topStrength?.level ?? metrics.technicalAvg}%) and you hold an average CGPA of ${metrics.avgCgpa}/10 with ${state.profile.backlogs || 0} active backlogs. To push above 85% readiness, strengthen ${weakest?.name || "System Design"} (${weakest?.level ?? 55}%) and complete mock interviews focusing on project storytelling.`,
      sources: [
        "Student Profile · CGPA & Backlogs",
        "Competency Scoring Engine",
        "Placement Rubric KB #04",
      ],
    };
  }

  if (q.includes("project") || q.includes("portfolio") || q.includes("build")) {
    const inProg = state.projects.find((p) => p.status === "In Progress");
    return {
      text: `You currently have ${state.projects.length} projects (${completedCount} completed, ${metrics.inProgressProjects} in progress) contributing a portfolio score of ${metrics.projectScore}%. ${inProg ? `Prioritize finishing "${inProg.title}" and deploying a live demo link with measurable metrics.` : "Consider shipping one end-to-end deployed project with CI/CD and user metrics."} Adding architecture diagrams and benchmark numbers to your top 3 GitHub READMEs directly boosts recruiter screening conversion.`,
      sources: [
        `Projects Store (${state.projects.length} records)`,
        "Portfolio Quality Guide KB #02",
        "Recruiter Screening Notes KB #07",
      ],
    };
  }

  if (q.includes("skill") || q.includes("improve") || q.includes("weak") || q.includes("gap")) {
    return {
      text: `Based on your tracked ${state.skills.length} skills, your highest-leverage growth areas are ${weakest?.name} (${weakest?.level}%) and ${secondWeak?.name} (${secondWeak?.level}%). Raising these two by +15 points each would meaningfully raise your weighted composite score beyond ${Math.min(99, metrics.overallScore + 6)}/100. Pair daily 45-minute practice blocks with one real project milestone applying each skill.`,
      sources: [
        "Skills Tracker Matrix",
        "Target Role Skill Graph KB #05",
      ],
    };
  }

  if (q.includes("resume") || q.includes("highlight") || q.includes("strength")) {
    const topList = metrics.strongestAreas.map((s) => `${s.name} (${s.level}%)`).join(", ");
    const topAch = state.achievements[0]?.title || "your hackathon participation";
    return {
      text: `Lead your resume summary with ${topList}, your ${metrics.avgCgpa} CGPA, and "${topAch}". Quantify outcomes in your "${state.projects[0]?.title || "flagship project"}" bullets using action + tech stack + measurable impact. Keep soft skills demonstrated through leadership entries like club workshops or hackathon teamwork rather than generic bullet tags.`,
      sources: [
        "Skills Tracker Top 3",
        `Achievements Log (${state.achievements.length} items)`,
        "ATS Resume Rubric KB #01",
      ],
    };
  }

  return {
    text: `Looking across your live Hackheist profile (${metrics.overallScore}/100 overall, ${metrics.avgCgpa} CGPA, ${metrics.completedProjects} completed projects, ${state.achievements.length} achievements), your best next move for ${state.user.targetRole} readiness is a two-week sprint on ${weakest?.name || "System Design"} (${weakest?.level ?? 55}%) while polishing live demos for your portfolio. Ask me about placement readiness, skill gaps, project ideas, or resume highlights for tailored guidance.`,
    sources: [
      "Student Profile Summary",
      "Competency Weights Config",
      "RAG Career Knowledge Base",
    ],
  };
}

function AIInsights() {
  const { state, metrics } = useStudent();
  const endRef = useRef(null);
  const nextIdRef = useRef(2);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      text: `Hi ${state.user.name}! I'm your Hackheist AI Career Advisor. I retrieve context directly from your live academics, skills, projects, and achievements — paired with placement rubrics — to generate personalized recommendations. What would you like to analyze today?`,
      sources: [
        "Live Student Context",
        "Placement Knowledge Base",
      ],
    },
  ]);

  const suggestions = [
    "Am I placement ready?",
    "Which skills should I improve first?",
    "How can I strengthen my projects?",
    "What should I highlight on my resume?",
  ];

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;

    const userId = nextIdRef.current++;
    const botId = nextIdRef.current++;
    const userMsg = { id: userId, role: "user", text: clean };
    const ragReply = buildRagResponse(clean, state, metrics);
    const botMsg = {
      id: botId,
      role: "assistant",
      text: ragReply.text,
      sources: ragReply.sources,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const weakest = metrics.improvementAreas[0];
  const roadmap = [
    {
      title: `Close the ${weakest?.name || "Core"} gap (+15%)`,
      detail: `Schedule 4 focused sessions per week covering fundamentals, case studies, and timed practice to move from ${weakest?.level ?? 55}% toward 75%+.`,
    },
    {
      title: "Ship & deploy your in-progress build",
      detail: "Finish your active portfolio project with a clean live Vercel URL, architecture diagram, and measurable impact metric.",
    },
    {
      title: "Convert strengths into resume proof",
      detail: `Highlight ${metrics.strongestAreas.map((s) => s.name).slice(0, 2).join(" & ")} alongside your top verified certifications and hackathon outcomes.`,
    },
    {
      title: "Run 2 mock technical & HR interviews",
      detail: "Practice explaining project trade-offs clearly to raise both Communication and Placement Readiness confidence.",
    },
  ];

  return (
    <Layout>
      <div className="page-hero">
        <div className="page-hero-left">
          <div className="page-hero-icon">
            <Sparkles size={26} />
          </div>
          <div>
            <p className="page-eyebrow">AI + RAG ADVISOR</p>
            <h1>AI-Powered Personalized Insights</h1>
            <p>
              Context-aware career guidance retrieved from your live Hackheist
              student profile and placement rubrics.
            </p>
          </div>
        </div>

        <span className="badge" style={{ padding: "8px 14px", fontSize: 12.5 }}>
          <Database size={14} /> RAG Context: Active
        </span>
      </div>

      {/* Insight Highlights */}
      <div className="three-col-grid">
        <div className="dashboard-card" style={{ padding: 20 }}>
          <div className="insight-top" style={{ marginBottom: 10 }}>
            <div className="insight-icon">
              <Target size={19} />
            </div>
            <span className="insight-label">STRONGEST SIGNAL</span>
          </div>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>
            {metrics.strongestAreas[0]?.name || "Technical Skills"}
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            At {metrics.strongestAreas[0]?.level ?? metrics.technicalAvg}% proficiency,
            this anchors your profile for {state.user.targetRole} screening rounds.
          </p>
        </div>

        <div className="dashboard-card" style={{ padding: 20 }}>
          <div className="insight-top" style={{ marginBottom: 10 }}>
            <div className="insight-icon">
              <Lightbulb size={19} />
            </div>
            <span className="insight-label">GROWTH LEVER</span>
          </div>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>
            {weakest?.name || "System Design"}
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            Currently at {weakest?.level ?? 55}%. Improving this single area offers
            the fastest lift to your overall {metrics.overallScore}/100 score.
          </p>
        </div>

        <div className="dashboard-card" style={{ padding: 20 }}>
          <div className="insight-top" style={{ marginBottom: 10 }}>
            <div className="insight-icon">
              <BookOpen size={19} />
            </div>
            <span className="insight-label">KNOWLEDGE SOURCES</span>
          </div>
          <h3 style={{ fontSize: 16, marginBottom: 6 }}>
            {4 + state.projects.length + state.achievements.length} Indexed Docs
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            Local retrieval pulls live profile, academics, skills, projects, and
            curated placement rubrics on every prompt.
          </p>
        </div>
      </div>

      {/* RAG Chat + Roadmap */}
      <div className="rag-chat-shell">
        <section className="dashboard-card chat-card">
          <div className="card-heading" style={{ marginBottom: 10 }}>
            <div>
              <h2>RAG Career Assistant</h2>
              <p>Interactive Q&amp;A grounded in your student data</p>
            </div>
            <span className="badge">Local RAG Preview</span>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                <div>{msg.text}</div>
                {msg.sources && (
                  <div className="chat-sources">
                    {msg.sources.map((src) => (
                      <span className="chat-source-pill" key={src}>
                        Source: {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-suggestions">
            {suggestions.map((s) => (
              <button
                type="button"
                className="chat-suggestion-btn"
                key={s}
                onClick={() => sendMessage(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about your readiness, skills, projects, or resume..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              <Send size={16} />
              Ask
            </button>
          </form>
        </section>

        <section className="dashboard-card">
          <div className="card-heading">
            <div>
              <h2>30-Day Growth Roadmap</h2>
              <p>Auto-generated action plan for your target role</p>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {roadmap.map((step, i) => (
              <div className="roadmap-step" key={step.title}>
                <div className="roadmap-num">{i + 1}</div>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default AIInsights;
