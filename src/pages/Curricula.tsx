import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

const curricula = [
  {
    id: 1,
    title: "Business Administration",
    icon: "📊",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-powered Business Operations Dashboard",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — BUSINESS THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI BUSINESS INTELLIGENCE TOOL" },
      { week: 3, title: "DEEPEN — DECISION-MAKING & AI STRATEGY" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 2,
    title: "Entrepreneurship & Startups",
    icon: "🚀",
    duration: "1 Month (4 Weeks)",
    finalProject: "Live AI startup MVP with a real landing page",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "IDEATE — STARTUP THINKING + AI TOOLS" },
      { week: 2, title: "BUILD — MVP CORE FEATURES" },
      { week: 3, title: "GROW — TRACTION, METRICS, AND ITERATION" },
      { week: 4, title: "LAUNCH — GO LIVE + PITCH DAY" }
    ]
  },
  {
    id: 3,
    title: "Project Management",
    icon: "📋",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI Project Management Assistant with live dashboards",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "PLAN — PM FUNDAMENTALS + AI TOOLING" },
      { week: 2, title: "BUILD — AI PROJECT TRACKER" },
      { week: 3, title: "DEEPEN — REPORTING, FORECASTING & COLLABORATION" },
      { week: 4, title: "LAUNCH — FINAL TOOL + SHOWCASE" }
    ]
  },
  {
    id: 4,
    title: "Human Resource Management",
    icon: "👥",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered HR Portal — hiring to onboarding",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATION — HR MEETS AI" },
      { week: 2, title: "BUILD — AI RECRUITING & HIRING PIPELINE" },
      { week: 3, title: "DEEPEN — ONBOARDING & PEOPLE ANALYTICS" },
      { week: 4, title: "LAUNCH — FULL HR SYSTEM SHOWCASE" }
    ]
  },
  {
    id: 5,
    title: "Operations & Supply Chain",
    icon: "🔗",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI Operations Command Center with live alerts",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATION — OPS THINKING + AI AUTOMATION" },
      { week: 2, title: "BUILD — INVENTORY & SUPPLIER MANAGEMENT AI" },
      { week: 3, title: "DEEPEN — FORECASTING & PROCESS OPTIMIZATION" },
      { week: 4, title: "LAUNCH — OPERATIONS AI SHOWCASE" }
    ]
  },
  {
    id: 6,
    title: "Finance, Accounting & Economics",
    icon: "💰",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI Financial Intelligence Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATION — FINANCE MEETS AI" },
      { week: 2, title: "BUILD — AI FINANCIAL REPORTING TOOL" },
      { week: 3, title: "DEEPEN — FORECASTING, RISK & ECONOMICS" },
      { week: 4, title: "LAUNCH — FINANCIAL AI PLATFORM SHOWCASE" }
    ]
  },
  {
    id: 7,
    title: "Digital Marketing",
    icon: "📱",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Marketing Campaign Manager",
    tools: ["Webflow", "Make", "OpenAI", "Google Analytics API", "Resend", "Stability AI", "Canva API"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — MARKETING THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI CONTENT & CAMPAIGN AUTOMATION" },
      { week: 3, title: "DEEPEN — AI SEO, ADS & ANALYTICS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 8,
    title: "Sales & Business Development",
    icon: "💼",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Sales Pipeline & Outreach Automation Tool",
    tools: ["Webflow", "Make", "OpenAI", "Supabase", "Resend", "Apollo API", "Windsurf"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — SALES THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI OUTREACH & PIPELINE AUTOMATION" },
      { week: 3, title: "DEEPEN — AI DEAL INTELLIGENCE & STRATEGY" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 9,
    title: "Branding & Communications",
    icon: "🎨",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Brand Identity & Communications Hub",
    tools: ["Webflow", "Make", "OpenAI", "Stability AI", "Resend", "Canva API", "ElevenLabs", "Firebase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — BRAND THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI BRAND ASSET & CONTENT CREATION" },
      { week: 3, title: "DEEPEN — AI PR, STRATEGY & CRISIS COMMS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 10,
    title: "Data Analytics & Data Science",
    icon: "📊",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Data Analytics & Insights Dashboard",
    tools: ["Python", "Windsurf", "OpenAI", "Supabase", "Make", "Webflow", "Plotly", "Pandas"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — DATA THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI DATA PIPELINES & VISUALISATION" },
      { week: 3, title: "DEEPEN — AI MODELLING & PREDICTIVE INSIGHTS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 11,
    title: "Cybersecurity",
    icon: "🔒",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Threat Detection & Security Monitoring Dashboard",
    tools: ["Python", "Windsurf", "OpenAI", "Supabase", "Make", "Webflow", "VirusTotal API", "Shodan API"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — SECURITY THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI THREAT DETECTION & LOG ANALYSIS" },
      { week: 3, title: "DEEPEN — AI VULNERABILITY ASSESSMENT & RESPONSE" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 12,
    title: "UI/UX & Product Design",
    icon: "🎯",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Design System & User Research Tool",
    tools: ["Figma", "Webflow", "OpenAI", "Stability AI", "Make", "Firebase", "Windsurf", "Maze"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — DESIGN THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI DESIGN GENERATION & PROTOTYPING" },
      { week: 3, title: "DEEPEN — AI USER RESEARCH & TESTING" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 13,
    title: "Engineering & Technical Systems",
    icon: "⚙️",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Technical Monitoring & Inference System",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — ENGINEERING THINKING + AI BASICS" },
      { week: 2, title: "BUILD — DATA PIPELINE & BACKEND SYSTEM" },
      { week: 3, title: "DEEPEN — AI INFERENCE & INTELLIGENT ALERTS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 14,
    title: "Graphic & Visual Design",
    icon: "🖼️",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Brand Design System & Asset Generator",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — DESIGN THINKING + AI BASICS" },
      { week: 2, title: "BUILD — AI ASSET GENERATION PIPELINE" },
      { week: 3, title: "DEEPEN — BRAND SYSTEM & DESIGN WORKFLOW" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 15,
    title: "Public Policy & Social Impact",
    icon: "🌍",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Civic Tool for Public Service or Policy Analysis",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — CIVIC THINKING + AI BASICS" },
      { week: 2, title: "BUILD — KNOWLEDGE BASE & AI ANALYSIS PIPELINE" },
      { week: 3, title: "DEEPEN — BIAS AUDITING & RESPONSIBLE AI" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 16,
    title: "Renewable Energy & Sustainability",
    icon: "⚡",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Energy Monitoring & Sustainability Dashboard",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — SUSTAINABILITY THINKING + AI BASICS" },
      { week: 2, title: "BUILD — ENERGY DATA PIPELINE & STORAGE" },
      { week: 3, title: "DEEPEN — AI FORECASTING & SUSTAINABILITY INSIGHTS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 17,
    title: "Education Technology (EdTech)",
    icon: "🎓",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Personalised Learning & Student Progress Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — EDUCATION THINKING + AI BASICS" },
      { week: 2, title: "BUILD — LEARNING PLATFORM & CONTENT PIPELINE" },
      { week: 3, title: "DEEPEN — ADAPTIVE LEARNING & STUDENT ANALYTICS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 18,
    title: "Healthcare & MedTech",
    icon: "🏥",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Patient Triage & Clinical Documentation Tool",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — HEALTH THINKING + AI BASICS" },
      { week: 2, title: "BUILD — PATIENT DATA PIPELINE & INTAKE SYSTEM" },
      { week: 3, title: "DEEPEN — CLINICAL DOCUMENTATION & HEALTH INSIGHTS" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 19,
    title: "Legal Tech & Contract Intelligence",
    icon: "⚖️",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Contract Analyser & Legal Research Assistant",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — LEGAL THINKING + AI BASICS" },
      { week: 2, title: "BUILD — DOCUMENT PIPELINE & CLAUSE EXTRACTION" },
      { week: 3, title: "DEEPEN — RISK SCORING & LEGAL RESEARCH" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  },
  {
    id: 20,
    title: "Real Estate & PropTech",
    icon: "🏠",
    duration: "1 Month (4 Weeks)",
    finalProject: "AI-Powered Property Intelligence & Investment Analysis Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      { week: 1, title: "FOUNDATIONS — PROPERTY THINKING + AI BASICS" },
      { week: 2, title: "BUILD — PROPERTY DATA PIPELINE & LISTINGS PLATFORM" },
      { week: 3, title: "DEEPEN — INVESTMENT ANALYSIS & TENANT INTELLIGENCE" },
      { week: 4, title: "LAUNCH — FINAL PRODUCT + PRESENTATION" }
    ]
  }
];

export default function Curricula() {
  const [selectedCurriculum, setSelectedCurriculum] = useState<typeof curricula[0] | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            AI Builder Curricula
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            20 specialized 4-week programs designed to build production-ready AI applications across every industry
          </p>
        </div>

        {/* Curriculum Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {curricula.map((curriculum) => (
            <button
              key={curriculum.id}
              onClick={() => setSelectedCurriculum(curriculum)}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 p-6 transition-all duration-300 hover:from-logo-blue/20 hover:to-logo-gold/20 hover:shadow-2xl hover:shadow-logo-gold/20 hover:-translate-y-1 border border-slate-600 hover:border-logo-gold/50"
            >
              <div className="relative z-10">
                <div className="text-4xl mb-3">{curriculum.icon}</div>
                <h3 className="text-lg font-bold text-white text-left leading-tight mb-2 group-hover:text-logo-gold transition-colors">
                  {curriculum.title}
                </h3>
                <p className="text-xs text-slate-400 mb-4">{curriculum.duration}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300 bg-slate-600/50 px-3 py-1 rounded-full">
                    Click to view
                  </span>
                  <ChevronDown className="w-4 h-4 text-logo-gold group-hover:translate-y-1 transition-transform" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-logo-blue/0 to-logo-gold/0 group-hover:from-logo-blue/10 group-hover:to-logo-gold/10 transition-all" />
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCurriculum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 p-6">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{selectedCurriculum.icon}</span>
                <div className="text-left">
                  <h2 className="text-2xl font-black text-white">{selectedCurriculum.title}</h2>
                  <p className="text-sm text-slate-400">{selectedCurriculum.duration}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCurriculum(null)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-slate-400 hover:text-white" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Final Project */}
              <div>
                <h3 className="text-lg font-bold text-logo-gold mb-2">Final Project</h3>
                <p className="text-slate-300">{selectedCurriculum.finalProject}</p>
              </div>

              {/* Tools */}
              <div>
                <h3 className="text-lg font-bold text-logo-gold mb-3">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCurriculum.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-block px-3 py-1 rounded-full bg-logo-blue/20 text-logo-blue text-sm font-semibold border border-logo-blue/30"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weeks */}
              <div>
                <h3 className="text-lg font-bold text-logo-gold mb-3">Curriculum Overview</h3>
                <div className="space-y-3">
                  {selectedCurriculum.weeks.map((weekItem) => (
                    <div
                      key={weekItem.week}
                      className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-logo-gold/30 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-logo-blue to-logo-gold flex items-center justify-center font-bold text-white text-sm">
                          {weekItem.week}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-200">{weekItem.title}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
