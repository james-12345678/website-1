import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, GripVertical, X, CheckCircle, Clock, Zap, ChevronDown } from "lucide-react";
import { curricula } from "@/pages/mentor/Dashboard";
import { apiFetch } from "@/lib/api";

interface Task {
  id: string;
  title: string;
  description: string;
  phase: string;
}

interface MentorFeedback {
  id: number;
  mentorName: string;
  email?: string;
  phase: string;
  feedback: string;
  timestamp: string;
  read: boolean;
  meetingLink?: string;
  classLink?: string;
  projectsLink?: string;
}

interface ChatMessage {
  id: number;
  sender: string;
  senderType: "user" | "mentor";
  message: string;
  timestamp: string;
}

interface BoardState {
  ideas: Task[];
  todo: Task[];
  inProgress: Task[];
  done: Task[];
}

const VALID_CLASSROOM_CODES = ["SKGV0001", "SKGV0002"];

const Learning = () => {
  const [activeTab, setActiveTab] = useState("curriculum");
  const [draggedTask, setDraggedTask] = useState<{ task: Task; fromColumn: string } | null>(null);
  const [selectedMentorId, setSelectedMentorId] = useState<number | null>(null);
  const [selectedTabInMentorView, setSelectedTabInMentorView] = useState<"meeting" | "class" | "sheet">("meeting");
  const [classroomPassword, setClassroomPassword] = useState("");
  const [classroomUnlocked, setClassroomUnlocked] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [expandedWeek, setExpandedWeek] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCurriculum, setSelectedCurriculum] = useState<typeof curricula[0] | null>(null);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set());
  const curricuaPerPage = 4;
  const totalPages = Math.ceil(curricula.length / curricuaPerPage);
  const startIndex = (currentPage - 1) * curricuaPerPage;
  const endIndex = startIndex + curricuaPerPage;
  const displayedCurricula = curricula.slice(startIndex, endIndex);

  const [board, setBoard] = useState<BoardState>({
    ideas: [
      {
        id: "idea-1",
        title: "Healthcare AI Assistant",
        description: "AI-powered assistant for managing patient inquiries",
        phase: "Ideation"
      },
      {
        id: "idea-2",
        title: "E-commerce Recommendation Engine",
        description: "Personalized product recommendations using AI",
        phase: "Ideation"
      }
    ],
    todo: [
      {
        id: "todo-1",
        title: "Define problem statement",
        description: "Document the problem, solution, and success criteria",
        phase: "Problem Definition"
      },
      {
        id: "todo-2",
        title: "Research AI tools and models",
        description: "Compare different AI models for your use case",
        phase: "Tools Selection"
      }
    ],
    inProgress: [
      {
        id: "progress-1",
        title: "Set up development environment",
        description: "Configure your tech stack and AI tools",
        phase: "Setup"
      },
      {
        id: "progress-2",
        title: "Implement AI integration",
        description: "Integrate your chosen AI model",
        phase: "Development"
      }
    ],
    done: [
      {
        id: "done-1",
        title: "Completed Onboarding",
        description: "Finished the incubator orientation",
        phase: "Orientation"
      },
      {
        id: "done-2",
        title: "AI Tools Training",
        description: "Completed AI proficiency certification",
        phase: "Training"
      }
    ]
  });

  const [newTasks, setNewTasks] = useState<{ [key: string]: string }>({
    ideas: "",
    todo: "",
    inProgress: "",
    done: ""
  });

  const [mentorFeedback, setMentorFeedback] = useState<MentorFeedback[]>([]);
  const [loadingMentors, setLoadingMentors] = useState(true);

  useEffect(() => {
    const fetchMentorData = async () => {
      try {
        setLoadingMentors(true);
        const response = await apiFetch("/api/mentors/my-mentor");
        if (response.ok) {
          const mentor = await response.json();
          setMentorFeedback([
            {
              id: mentor.mentorId || 1,
              mentorName: mentor.fullName || "Mentor",
              email: mentor.email || "",
              phase: mentor.specialization || "",
              feedback: mentor.bio || "Experienced mentor",
              timestamp: "Connected",
              read: true,
              meetingLink: mentor.meetingLink || "",
              projectsLink: mentor.projectsLink || "",
              classLink: mentor.classLink || ""
            }
          ]);
          console.log("[Learning] Fetched mentor data:", mentor);
        } else {
          console.warn("[Learning] Failed to fetch mentor:", response.status);
          setMentorFeedback([]);
        }
      } catch (error) {
        console.error("[Learning] Error fetching mentor:", error);
        setMentorFeedback([]);
      } finally {
        setLoadingMentors(false);
      }
    };

    fetchMentorData();
  }, []);

  const handleDragStart = (task: Task, column: string) => {
    setDraggedTask({ task, fromColumn: column });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (toColumn: string) => {
    if (!draggedTask) return;

    const { task, fromColumn } = draggedTask;

    if (fromColumn === toColumn) {
      setDraggedTask(null);
      return;
    }

    setBoard((prev) => ({
      ...prev,
      [fromColumn]: prev[fromColumn as keyof BoardState].filter((t) => t.id !== task.id),
      [toColumn]: [...prev[toColumn as keyof BoardState], task]
    }));

    setDraggedTask(null);
  };

  const addTask = (column: string) => {
    const title = newTasks[column];
    if (!title.trim()) return;

    const newTask: Task = {
      id: `${column}-${Date.now()}`,
      title: title.trim(),
      description: "",
      phase: column
    };

    setBoard((prev) => ({
      ...prev,
      [column]: [...prev[column as keyof BoardState], newTask]
    }));

    setNewTasks((prev) => ({
      ...prev,
      [column]: ""
    }));
  };

  const deleteTask = (taskId: string, column: string) => {
    setBoard((prev) => ({
      ...prev,
      [column]: prev[column as keyof BoardState].filter((t) => t.id !== taskId)
    }));
  };




  const columns = [
    { key: "ideas", label: "Ideas", color: "border-blue-200 bg-blue-50" },
    { key: "todo", label: "To-Do", color: "border-yellow-200 bg-yellow-50" },
    { key: "inProgress", label: "In Progress", color: "border-purple-200 bg-purple-50" },
    { key: "done", label: "Done", color: "border-green-200 bg-green-50" }
  ];

  return (
    <div className="space-y-6">
      {/* Password Dialog for Classroom */}
      <Dialog open={activeTab === "progress" && !classroomUnlocked} onOpenChange={(open) => {
        if (!open) {
          setActiveTab("curriculum");
          setClassroomPassword("");
          setPasswordError("");
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Classroom Access</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Enter the classroom code to continue</p>
            <Input
              type="text"
              placeholder="Enter code"
              value={classroomPassword}
              onChange={(e) => {
                setClassroomPassword(e.target.value.trim().toUpperCase());
                setPasswordError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const normalizedCode = classroomPassword.trim().toUpperCase();
                  if (VALID_CLASSROOM_CODES.includes(normalizedCode)) {
                    setClassroomUnlocked(true);
                    setClassroomPassword("");
                  } else {
                    setPasswordError("Invalid code. Please try again.");
                  }
                }
              }}
              className="w-full"
            />
            {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
            <Button
              onClick={() => {
                const normalizedCode = classroomPassword.trim().toUpperCase();
                if (VALID_CLASSROOM_CODES.includes(normalizedCode)) {
                  setClassroomUnlocked(true);
                  setClassroomPassword("");
                } else {
                  setPasswordError("Invalid code. Please try again.");
                }
              }}
              className="w-full bg-logo-gold hover:bg-logo-blue text-white"
            >
              Unlock
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Tabs */}
      <div className="flex gap-2 sm:gap-4 border-b-2 border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab("curriculum")}
          className={`pb-4 px-2 sm:px-4 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap ${
            activeTab === "curriculum"
              ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Learning Path
        </button>
        <button
          onClick={() => setActiveTab("progress")}
          className={`pb-4 px-2 sm:px-4 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap ${
            activeTab === "progress"
              ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Classroom
        </button>
        <a
          href="/register-cohort"
          className="pb-4 px-2 sm:px-4 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap text-slate-600 hover:text-logo-gold"
        >
          Enroll for the Next Cohort
        </a>
      </div>

      {/* Curriculum Tab */}
      {activeTab === "curriculum" && (
        <div className="mt-8">
          {/* Curricula Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-5 mb-10">
            {displayedCurricula.map((curriculum) => (
              <button
                key={curriculum.id}
                onClick={() => setSelectedCurriculum(curriculum)}
                className="group relative overflow-hidden rounded-xl bg-white p-6 transition-all duration-300 hover:shadow-lg hover:border-logo-gold border border-slate-100 cursor-pointer text-left shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-logo-gold transition-colors mb-1 font-poppins">
                      {curriculum.title}
                    </h3>
                    <p className="text-xs text-slate-600 mb-3 font-poppins">1 Month (4 Weeks)</p>
                    <div className="flex items-center gap-2 text-logo-blue group-hover:text-logo-gold transition-colors">
                      <ChevronDown className="w-4 h-4" />
                      <span className="text-xs font-semibold font-poppins">View Details</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-poppins text-sm"
            >
              ← Previous
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-colors font-poppins text-sm ${
                    currentPage === page
                      ? "bg-logo-gold text-white"
                      : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-poppins text-sm"
            >
              Next →
            </button>
          </div>

          <div className="text-center mt-4 text-xs text-slate-600 font-poppins">
            Page {currentPage} of {totalPages}
          </div>

          {/* Curriculum Details Modal */}
          {selectedCurriculum && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
              <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="sticky top-0 z-20 flex items-center justify-center bg-gradient-to-r from-logo-blue to-logo-gold p-6 relative">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-white">{selectedCurriculum.title}</h2>
                    <p className="text-white/90 text-sm">1 Month (4 Weeks)</p>
                  </div>
                  <button
                    onClick={() => setSelectedCurriculum(null)}
                    className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors flex-shrink-0 absolute right-6"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-8 space-y-6">
                  {/* Final Project */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-logo-blue mb-3">Final Project</h3>
                    <p className="text-slate-700 text-base">{selectedCurriculum.finalProject}</p>
                  </div>

                  {/* Tools */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-logo-blue mb-4">Tools & Technologies</h3>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {selectedCurriculum.tools.map((tool) => (
                        <span key={tool} className="px-3 py-1.5 rounded-full bg-logo-blue/10 text-logo-blue text-xs font-semibold border border-logo-blue/30">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Weeks */}
                  <div>
                    <h3 className="text-lg font-bold text-logo-blue mb-5 font-poppins">Detailed Curriculum</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                      {selectedCurriculum.weeks.map((weekData) => (
                        <div
                          key={weekData.week}
                          className="border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-all"
                        >
                          <button
                            onClick={() => {
                              const newExpanded = new Set(expandedWeeks);
                              if (newExpanded.has(weekData.week)) {
                                newExpanded.delete(weekData.week);
                              } else {
                                newExpanded.add(weekData.week);
                              }
                              setExpandedWeeks(newExpanded);
                            }}
                            className="w-full flex items-center justify-between gap-4 bg-gradient-to-r from-logo-blue/5 to-logo-gold/5 hover:from-logo-blue/10 hover:to-logo-gold/10 p-4 transition-colors text-left"
                          >
                            <div className="flex-1">
                              <h4 className="font-bold text-slate-900 text-sm font-poppins">
                                Week {weekData.week}: {weekData.title}
                              </h4>
                              <p className="text-xs text-slate-600 mt-1 font-poppins">
                                {weekData.days.length} activities
                              </p>
                            </div>
                            <ChevronDown
                              className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                                expandedWeeks.has(weekData.week) ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {expandedWeeks.has(weekData.week) && (
                            <div className="border-t border-slate-200 p-4 bg-slate-50/30">
                              <ul className="space-y-3">
                                {weekData.days.map((day, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-3 text-sm text-slate-700 font-poppins pb-3 border-b border-slate-200/50 last:border-b-0 last:pb-0"
                                  >
                                    <span className="text-logo-gold font-bold mt-0.5 flex-shrink-0 min-w-5">
                                      {idx + 1}.
                                    </span>
                                    <span className="leading-relaxed">{day}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Classroom Tab - Mentor Connection */}
      {activeTab === "progress" && classroomUnlocked && (
        <section className="py-3 sm:py-4 flex flex-col min-h-screen bg-slate-50">
          <div className="max-w-6xl mx-auto w-full px-2 sm:px-4 flex flex-col lg:flex-row gap-3 sm:gap-4 flex-1">
            {/* Mentor List Panel */}
            <div className="w-full lg:w-72 bg-white rounded-lg border-2 border-slate-200 p-2 sm:p-3 overflow-y-auto flex flex-col max-h-96 lg:max-h-[calc(100vh-200px)] shrink-0 order-first lg:order-last">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3">My Mentors</h3>

              {/* Mentor List */}
              <div className="space-y-2">
                {mentorFeedback.map((mentor) => (
                  <button
                    key={mentor.id}
                    onClick={() => setSelectedMentorId(mentor.id)}
                    className={`w-full p-2 sm:p-3 rounded-lg text-left transition-all cursor-pointer border-l-4 ${
                      selectedMentorId === mentor.id
                        ? "bg-logo-blue/10 border-logo-blue shadow-md"
                        : "bg-slate-50 border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex flex-col">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 line-clamp-1">{mentor.mentorName}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {mentor.email || "mentor@skillgo.africa"}
                      </p>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-1">{mentor.phase}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mentor Resources Area */}
            <div className="flex-1 flex flex-col bg-white rounded-lg border-2 border-slate-200 overflow-hidden min-h-0 order-last lg:order-first">
              {selectedMentorId !== null ? (
                <>
                  {/* Header */}
                  <div className="bg-gradient-to-r from-logo-blue/10 to-logo-gold/10 px-3 sm:px-4 py-2 sm:py-3 border-b border-slate-200 shrink-0">
                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-600 font-semibold uppercase tracking-wide">Connected with:</p>
                        <p className="text-sm font-semibold text-slate-900 break-words">{mentorFeedback.find(m => m.id === selectedMentorId)?.mentorName}</p>
                      </div>
                      <button
                        onClick={() => setSelectedMentorId(null)}
                        className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-1"
                        title="Close"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Mini Tabs */}
                  <div className="flex border-b border-slate-200 bg-slate-50 shrink-0">
                    <button
                      onClick={() => setSelectedTabInMentorView("meeting")}
                      className={`flex-1 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        selectedTabInMentorView === "meeting"
                          ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Meeting Link
                    </button>
                    <button
                      onClick={() => setSelectedTabInMentorView("class")}
                      className={`flex-1 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        selectedTabInMentorView === "class"
                          ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Class Link
                    </button>
                    <button
                      onClick={() => setSelectedTabInMentorView("sheet")}
                      className={`flex-1 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        selectedTabInMentorView === "sheet"
                          ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Project Sheet
                    </button>
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 overflow-y-auto p-3 sm:p-4">
                    {selectedTabInMentorView === "meeting" ? (
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 mb-2">Meeting Link</h4>
                          <p className="text-xs text-slate-600 mb-3">Click below to join your meeting with {mentorFeedback.find(m => m.id === selectedMentorId)?.mentorName}</p>
                          {mentorFeedback.find(m => m.id === selectedMentorId)?.meetingLink ? (
                            <a
                              href={mentorFeedback.find(m => m.id === selectedMentorId)?.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                            >
                              Open Meeting
                            </a>
                          ) : (
                            <p className="text-xs text-slate-500 py-2">No meeting link available</p>
                          )}
                        </div>
                      </div>
                    ) : selectedTabInMentorView === "class" ? (
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 mb-2">Class Link</h4>
                          <p className="text-xs text-slate-600 mb-3">Access your class with {mentorFeedback.find(m => m.id === selectedMentorId)?.mentorName}</p>
                          {mentorFeedback.find(m => m.id === selectedMentorId)?.classLink ? (
                            <a
                              href={mentorFeedback.find(m => m.id === selectedMentorId)?.classLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                            >
                              Open Class
                            </a>
                          ) : (
                            <p className="text-xs text-slate-500 py-2">No class link available</p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900 mb-2">Project Sheet</h4>
                          <p className="text-xs text-slate-600 mb-3">Access your project tracking sheet</p>
                          {mentorFeedback.find(m => m.id === selectedMentorId)?.projectsLink ? (
                            <a
                              href={mentorFeedback.find(m => m.id === selectedMentorId)?.projectsLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                            >
                              Open Projects
                            </a>
                          ) : (
                            <p className="text-xs text-slate-500 py-2">No projects link available</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center p-4">
                  <p className="text-slate-400 text-sm">Select a mentor to view resources</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

export default Learning;
