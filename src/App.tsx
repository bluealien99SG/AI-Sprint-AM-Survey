/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Users,
  AlertTriangle,
  Download,
  MessageSquare,
  Mail,
  Building2,
  Sliders,
  ChevronRight,
  Shield,
  Loader2,
  RefreshCw
} from "lucide-react";

// Inline Type Definitions for local safety
interface SurveyResponse {
  email: string;
  division: string;
  confidenceBefore: number;
  confidenceAfter: number;
  govTech: number;
  vibe: number;
  comments: string;
  timestamp: string;
}

interface DashboardMetrics {
  count: number;
  avgBefore: number;
  avgAfter: number;
  uplift: number;
  followUpCount: number;
  govTechAvg: number;
  vibeAvg: number;
  comments: { text: string; division: string }[];
  aiInsight: string;
}

const DIVISIONS = ["ICO", "JCC", "JCD", "MD", "PCD", "RDD", "REACH"];

export function MddiLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg className="h-8 w-auto min-w-[130px]" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Animated ribbon style M */}
        <path d="M6 32V8L18 20L30 8V32" stroke="url(#mddi-grad1)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Curved architectural style D */}
        <path d="M42 8H54C61 8 67 14 67 20C67 26 61 32 54 32H42V8Z" fill="url(#mddi-grad2)" />
        {/* Second D */}
        <path d="M78 8H90C97 8 103 14 103 20C103 26 97 32 90 32H78V8Z" fill="url(#mddi-grad3)" />
        {/* Interactive orange dot-capped I bar */}
        <rect x="114" y="8" width="6" height="24" rx="3" fill="url(#mddi-grad4)" />
        <defs>
          <linearGradient id="mddi-grad1" x1="6" y1="8" x2="30" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0D9488" />
            <stop offset="1" stopColor="#1E40AF" />
          </linearGradient>
          <linearGradient id="mddi-grad2" x1="42" y1="8" x2="67" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1D4ED8" />
            <stop offset="1" stopColor="#7E22CE" />
          </linearGradient>
          <linearGradient id="mddi-grad3" x1="78" y1="8" x2="103" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A21CAF" />
            <stop offset="1" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="mddi-grad4" x1="114" y1="8" x2="120" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F97316" stopOpacity="0.9" />
            <stop offset="1" stopColor="#EAB308" />
          </linearGradient>
        </defs>
      </svg>
      <div className="flex flex-col text-left leading-tight font-sans">
        <span className="font-extrabold text-[10px] md:text-[11px] tracking-tight text-[#011E41] uppercase">Ministry of Digital</span>
        <span className="font-bold text-[8px] md:text-[9px] tracking-wider text-gray-400 uppercase">Development &amp; Info</span>
      </div>
    </div>
  );
}

export function GovTechLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg className="h-8 w-auto min-w-[34px]" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 3C14 10.5 7 12 3 20C10 22.5 11 30 20 37C26 29.5 33 28 37 20C30 17.5 29 10 20 3Z" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 6C15 12.5 9 13.5 5 20C11 22 12 29.5 20 34C25 27.5 31 26.5 35 20C29 18 28 11.5 20 6Z" stroke="#3AC6FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="4.5" fill="#011E41" />
      </svg>
      <div className="flex flex-col text-left leading-none font-sans">
        <span className="font-black text-[12px] md:text-[13px] tracking-tight text-[#011E41] uppercase">gov<span className="text-[#37B6FF]">tech</span></span>
        <span className="font-extrabold text-[7px] tracking-widest text-gray-400 uppercase">Singapore</span>
      </div>
    </div>
  );
}

export function PingSpeechBubble({ text }: { text: string }) {
  return (
    <div className="flex gap-3 bg-gradient-to-br from-[#FFD200]/10 to-[#FFD200]/5 border border-[#FFD200]/30 rounded-2xl p-4 shadow-xs items-center">
      <div className="w-12 h-12 bg-white rounded-full border-2 border-white shadow-md relative shrink-0 overflow-hidden flex items-center justify-center">
        <img 
          src="/src/assets/images/ping_mascot_1779405806124.png" 
          alt="Ping Mascot" 
          className="w-10 h-10 object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="text-left">
        <span className="text-[8px] font-black uppercase text-[#FFD200] px-2 py-0.5 bg-[#011E41] rounded-full font-mono">Ping Mascot</span>
        <p className="text-xs text-[#011E41] font-bold leading-relaxed mt-1.5">{text}</p>
      </div>
    </div>
  );
}

export default function App() {
  // Navigation and mode state
  const [view, setView] = useState<"survey" | "loading" | "dashboard">("survey");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [surveyStep, setSurveyStep] = useState<number>(0);

  // Form Fields State
  const [email, setEmail] = useState<string>("");
  const [division, setDivision] = useState<string>("");
  const [confBefore, setConfBefore] = useState<number>(3);
  const [confAfter, setConfAfter] = useState<number>(3);
  const [govTech, setGovTech] = useState<number>(3);
  const [vibe, setVibe] = useState<number>(3);
  const [overallValue, setOverallValue] = useState<number>(3);
  const [comments, setComments] = useState<string>("");

  // Validation feedback state
  const [validationError, setValidationError] = useState<string | null>(null);

  // Dashboard state
  const [dashFilter, setDashFilter] = useState<string>("Overall");
  const [dashTab, setDashTab] = useState<number>(0); // 0: Overview, 1: Sessions, 2: Voices
  const [dashboardData, setDashboardData] = useState<DashboardMetrics | null>(null);
  const [dashLoading, setDashLoading] = useState<boolean>(false);
  const [dashError, setDashError] = useState<string | null>(null);

  // Intercepting query parameters for quick admin mode toggling on bootstrap
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("admin") === "true") {
      setIsAdmin(true);
      setView("dashboard");
    }
  }, []);

  // Fetch Dashboard content from server when filtered division or view changes
  useEffect(() => {
    if (view === "dashboard") {
      fetchDashboardMetrics(dashFilter);
    }
  }, [view, dashFilter]);

  const fetchDashboardMetrics = async (selectedFilter: string) => {
    setDashLoading(true);
    setDashError(null);
    try {
      const response = await fetch(`/api/dashboard?division=${encodeURIComponent(selectedFilter)}`);
      if (!response.ok) {
        throw new Error("Failed to pull active database metrics.");
      }
      const data = await response.json();
      setDashboardData(data);
    } catch (err: any) {
      setDashError(err.message || "An unexpected network error occurred.");
    } finally {
      setDashLoading(false);
    }
  };

  const handleNextStep = () => {
    setValidationError(null);

    if (surveyStep === 1) {
      if (!email.trim() || !email.includes("@")) {
        setValidationError("Please enter a valid work email address.");
        return;
      }
      if (!division) {
        setValidationError("Please select your division.");
        return;
      }
    }

    setSurveyStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setValidationError(null);
    setSurveyStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmitSurvey = async () => {
    setValidationError(null);

    if (!comments || comments.trim().length < 5) {
      setValidationError("Please provide at least 5 characters of feedback.");
      return;
    }

    setView("loading");

    const payload = {
      email,
      division,
      confBefore,
      confAfter,
      govTech,
      vibe,
      overallValue,
      comments
    };

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Local cache database write failed");
      }

      // Briefly hold on the success screen
      setTimeout(() => {
        setSurveyStep(0);
        // Clear inputs
        setEmail("");
        setDivision("");
        setConfBefore(3);
        setConfAfter(3);
        setGovTech(3);
        setVibe(3);
        setOverallValue(3);
        setComments("");
        setView("dashboard");
      }, 1500);

    } catch (err) {
      // Degrate gracefully to results
      console.warn("Saving forwarded, viewing pooled metrics.", err);
      setTimeout(() => {
        setView("dashboard");
      }, 1200);
    }
  };

  const triggerCSVExport = () => {
    if (!dashboardData || dashboardData.comments.length === 0) {
      alert("No printable feedback entries accessible for extraction.");
      return;
    }

    const headers = ["Division", "Comments / Qualitative Feedback\n"];
    const rows = dashboardData.comments.map(c => 
      `"${c.division}","${c.text.replace(/"/g, '""')}"`
    );
    
    const csvContent = "data:text/csv;charset=utf-8," + 
      encodeURIComponent([headers.join(","), ...rows].join("\n"));
    
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", `mddi_ai_sprints_report_${dashFilter.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="landing-page" className="min-height-screen bg-[#F4F7FA] text-[#011E41] flex flex-col font-sans selection:bg-[#FFD200] selection:text-[#011E41]">
      
      {/* Top Professional Banner Header */}
      <header className="py-4 px-6 text-center bg-white border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <MddiLogo />
            <div className="h-6 w-px bg-gray-200 hidden md:block"></div>
            <GovTechLogo />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setView(view === "dashboard" ? "survey" : "dashboard");
                setSurveyStep(view === "dashboard" ? 0 : 0);
              }}
              className="text-xs font-bold px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#011E41] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {view === "dashboard" ? "Write Feedback" : "View Live Analytics"}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                isAdmin 
                  ? "bg-[#EF4444] text-white hover:bg-[#DC2626]" 
                  : "bg-[#011E41] text-[#FFD200] hover:bg-[#011E41]/90"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              {isAdmin ? "Admin Active" : "Admin Login"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Core View Area */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 py-8 flex flex-col justify-center">
        
        <AnimatePresence mode="wait">
          
          {/* ================= LOADING VIEW ================= */}
          {view === "loading" && (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 shadow-xl text-center flex flex-col items-center justify-center space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#FFD200]/20 rounded-full blur-xl animate-pulse"></div>
                <div className="bg-white w-24 h-24 rounded-full border-4 border-white shadow-lg flex items-center justify-center relative z-10 overflow-hidden">
                  <img 
                    src="/src/assets/images/ping_mascot_1779405806124.png" 
                    alt="Ping Mascot" 
                    className="w-20 h-20 object-contain animate-bounce"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-display font-extrabold text-[#011E41]">Saving Appraisal</h2>
                <p className="text-sm text-gray-500 mt-2 font-mono">Syncing securely with the Joint Office dashboard...</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#011E41] font-bold bg-[#F4F7FA] px-4 py-2 rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin text-[#37B6FF]" />
                <span>Writing response metrics...</span>
              </div>
            </motion.div>
          )}

          {/* ================= SURVEY APPRASIAL SURVEY ================= */}
          {view === "survey" && (
            <motion.div
              key="survey-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 w-full"
            >
              {/* Progress Indicator */}
              {surveyStep > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-gray-400 font-bold font-mono">
                    <span>PROGRESS CHRONOLOGY</span>
                    <span>STEP {surveyStep} OF 4</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#37B6FF] to-[#011E41]"
                      initial={{ width: "0%" }}
                      animate={{ width: `${(surveyStep / 4) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              )}

              {/* SURVEY CARD STEPS */}
              <AnimatePresence mode="wait">
                
                {/* Step 0: Welcome and Introduction */}
                {surveyStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col space-y-6 text-center"
                  >
                    <div className="mx-auto w-24 h-24 rounded-full flex items-center justify-center border-4 border-white shadow-md relative overflow-hidden bg-white">
                      <img 
                        src="/src/assets/images/ping_mascot_1779405806124.png" 
                        alt="Ping Mascot" 
                        className="w-22 h-22 object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-[#FFD200] text-black text-[9px] uppercase tracking-widest font-extrabold py-0.5 border-t border-white text-center">
                        Ping
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h2 className="text-xl md:text-2xl font-display font-extrabold text-[#011E41] leading-tight">
                        AI First Sprint for Info Group <br/>
                        <span className="text-[#37B6FF] text-base md:text-lg block mt-1">(26 May 2026) – Morning Survey</span>
                      </h2>
                      <div className="inline-block bg-[#FFD200]/15 text-[#011E41] font-mono text-xs font-bold px-3 py-1.5 rounded-full mt-2 border border-[#FFD200]/30 animate-pulse">
                        Estimated time: 5 minutes
                      </div>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed mt-2">
                      Hi there! Thank you for participating in today's sprint. Please share your honest feedback to help our planning team calibrate future tech cohort curricula and tailor resources to your actual workflow.
                    </p>

                    <button
                      onClick={() => setSurveyStep(1)}
                      className="w-full bg-[#011E41] hover:bg-[#011E41]/90 text-white font-extrabold py-4 px-6 rounded-2xl transition-all shadow-md group flex items-center justify-center gap-2 text-base cursor-pointer"
                    >
                      <span>Start Survey</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                )}

                {/* Step 1: Work Email and Division */}
                {surveyStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#011E41]/5 rounded-2xl text-[#011E41]">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold">About Me</h3>
                        <p className="text-xs text-gray-400">Let's start with a few quick details about yourself.</p>
                      </div>
                    </div>

                    {validationError && (
                      <div className="p-3 bg-[#EF4444]/10 border-l-4 border-[#EF4444] rounded-xl text-xs text-[#EF4444] font-semibold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <PingSpeechBubble text="Hello! Let's get acquainted first. Please enter your email address and select the division you belong to so we can group your class logs correctly." />

                    <div className="space-y-4">
                      {/* Email Input */}
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Email <span className="text-[#EF4444]">*</span></label>
                        <div className="relative">
                          <input
                            type="email"
                            placeholder="yourname@mddi.gov.sg"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-4 pr-10 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl font-medium outline-hidden transition-all focus:border-[#011E41] focus:bg-white text-sm"
                          />
                          <div className="absolute right-3 top-3.5 text-gray-400">
                            <Mail className="w-5 h-5 opacity-40" />
                          </div>
                        </div>
                      </div>

                      {/* Division Dropdown */}
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">Division <span className="text-[#EF4444]">*</span></label>
                        <div className="relative">
                          <select
                            value={division}
                            onChange={(e) => setDivision(e.target.value)}
                            className="w-full pl-4 pr-10 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl font-medium outline-hidden transition-all focus:border-[#011E41] focus:bg-white text-sm appearance-none cursor-pointer"
                          >
                            <option value="">Select division</option>
                            {DIVISIONS.map((div) => (
                                <option key={div} value={div}>
                                  {div}
                                </option>
                            ))}
                          </select>
                          <div className="absolute right-3 top-4 text-gray-400 pointer-events-none">
                            <Building2 className="w-4 h-4 opacity-40" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-white border-2 border-gray-200 hover:bg-gray-50 text-[#011E41] font-bold py-3.5 rounded-xl transition-all cursor-pointer text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleNextStep}
                        className="flex-[2] bg-[#011E41] hover:bg-[#011E41]/90 text-white font-extrabold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Confidence Levels */}
                {surveyStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#011E41]/5 rounded-2xl text-[#011E41]">
                        <Sliders className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold">Expertise Shift</h3>
                        <p className="text-xs text-gray-400">Rate your confidence level before vs. after today's sprint.</p>
                      </div>
                    </div>

                    <PingSpeechBubble text="Let's find out how much your confidence changed! Drag my avatar handle along the track to rate your level before today's session versus right now." />

                    <div className="space-y-8 py-2">
                      {/* Confidence Before */}
                      <div className="space-y-1 relative">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-black uppercase text-gray-400 tracking-wider">
                            Confidence to build &amp; deploy before session
                          </label>
                          <span className="text-lg font-black text-[#011E41] font-mono px-2 py-0.5 bg-gray-100 rounded-lg">
                            {confBefore}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={confBefore}
                          onChange={(e) => setConfBefore(Number(e.target.value))}
                          className="ping-slider mt-2"
                        />
                        <div className="flex justify-between px-1 text-[10px] text-gray-400 font-mono font-bold mt-1">
                          <span>1 (Novice)</span>
                          <span>3 (A bit familiar)</span>
                          <span>5 (Expert / Comfortable)</span>
                        </div>
                      </div>

                      {/* Confidence After */}
                      <div className="space-y-1 relative">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-black uppercase text-gray-400 tracking-wider">
                            Confidence to build &amp; deploy after session
                          </label>
                          <span className="text-lg font-black text-[#011E41] font-mono px-2 py-0.5 bg-[#FFD200] rounded-lg">
                            {confAfter}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={confAfter}
                          onChange={(e) => setConfAfter(Number(e.target.value))}
                          className="ping-slider mt-2"
                        />
                        <div className="flex justify-between px-1 text-[10px] text-gray-400 font-mono font-bold mt-1">
                          <span>1 (Novice)</span>
                          <span>3 (A bit familiar)</span>
                          <span>5 (Expert / Comfortable)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-white border-2 border-gray-200 hover:bg-gray-50 text-[#011E41] font-bold py-3.5 rounded-xl transition-all cursor-pointer text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleNextStep}
                        className="flex-[2] bg-[#011E41] hover:bg-[#011E41]/90 text-white font-extrabold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}                {/* Step 3: Module Usefulness / Learning Effectiveness */}
                {surveyStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#011E41]/5 rounded-2xl text-[#011E41]">
                        <Sliders className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold">Learning Effectiveness</h3>
                        <p className="text-xs text-gray-400">Please rate the morning's learning segments.</p>
                      </div>
                    </div>

                    <PingSpeechBubble text="Almost there! Please let me know how helpful the different blocks were today. Rate each segment using the sliders below!" />

                    <div className="space-y-8 py-2">
                      {/* Sharing by GovTech Teams */}
                      <div className="space-y-1 relative">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-black uppercase text-gray-400 tracking-wider">
                            Sharing by GovTech Teams
                          </label>
                          <span className="text-lg font-black text-[#011E41] font-mono px-2 py-0.5 bg-[#F4F7FA] rounded-lg">
                            {govTech}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={govTech}
                          onChange={(e) => setGovTech(Number(e.target.value))}
                          className="ping-slider mt-2"
                        />
                        <div className="flex justify-between px-1 text-[10px] text-gray-400 font-mono font-bold mt-1">
                          <span>1 (Low)</span>
                          <span>3 (Good)</span>
                          <span>5 (Stellar)</span>
                        </div>
                      </div>

                      {/* Vibe Coding 101 */}
                      <div className="space-y-1 relative">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-black uppercase text-gray-400 tracking-wider">
                            Vibe Coding 101
                          </label>
                          <span className="text-lg font-black text-[#011E41] font-mono px-2 py-0.5 bg-[#FFD200]/45 rounded-lg border border-[#FFD200]/20">
                            {vibe}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={vibe}
                          onChange={(e) => setVibe(Number(e.target.value))}
                          className="ping-slider mt-2"
                        />
                        <div className="flex justify-between px-1 text-[10px] text-gray-400 font-mono font-bold mt-1">
                          <span>1 (Low)</span>
                          <span>3 (Good)</span>
                          <span>5 (Stellar)</span>
                        </div>
                      </div>

                      {/* Overall Value */}
                      <div className="space-y-1 relative">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-black uppercase text-gray-400 tracking-wider">
                            Overall Value
                          </label>
                          <span className="text-lg font-black text-[#011E41] font-mono px-2 py-0.5 bg-[#37B6FF]/20 rounded-lg">
                            {overallValue}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          value={overallValue}
                          onChange={(e) => setOverallValue(Number(e.target.value))}
                          className="ping-slider mt-2"
                        />
                        <div className="flex justify-between px-1 text-[10px] text-gray-400 font-mono font-bold mt-1">
                          <span>1 (Low)</span>
                          <span>3 (Good)</span>
                          <span>5 (Stellar)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-white border-2 border-gray-200 hover:bg-gray-50 text-[#011E41] font-bold py-3.5 rounded-xl transition-all cursor-pointer text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleNextStep}
                        className="flex-[2] bg-[#011E41] hover:bg-[#011E41]/90 text-white font-extrabold py-3.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Comments Feedback & Final Submit */}
                {surveyStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#FFD200]/10 rounded-2xl text-[#011E41]">
                        <MessageSquare className="w-6 h-6 text-[#011E41]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold">Any other comments/feedback?</h3>
                        <p className="text-xs text-gray-400">Your honest thoughts help us craft future sessions.</p>
                      </div>
                    </div>

                    {validationError && (
                      <div className="p-3 bg-[#EF4444]/10 border-l-4 border-[#EF4444] rounded-xl text-xs text-[#EF4444] font-semibold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <PingSpeechBubble text="Thank you so much for your feedback! JCD planners and the team study these remarks closely to calibrate our cohort curriculum." />

                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest block">The session was helpful because… <span className="text-[#EF4444]">*</span></label>
                      <textarea
                        rows={4}
                        placeholder="Please share what went well, what could be improved, or any usecases that resonated with you..."
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl font-medium outline-hidden transition-all focus:border-[#011E41] focus:bg-white text-sm resize-none"
                      />
                      <span className="text-[10px] text-gray-400 font-sans block text-right font-medium">
                        Minimum 5 characters required. (Currently: {comments.trim().length})
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={handlePrevStep}
                        className="flex-1 bg-white border-2 border-gray-200 hover:bg-gray-50 text-[#011E41] font-bold py-3.5 rounded-xl transition-all cursor-pointer text-sm"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleSubmitSurvey}
                        className="flex-[2] bg-[#011E41] hover:bg-[#011E41]/90 text-[#FFD200] font-black py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm"
                      >
                        <Sparkles className="w-4 h-4 shrink-0 text-[#FFD200]" />
                        <span>Submit Survey</span>
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </motion.div>
          )}

          {/* ================= CENTRALIZED ACTIVE DASHBOARD VIEW ================= */}
          {view === "dashboard" && (
            <motion.div
              key="dashboard-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 w-full max-w-lg mx-auto"
            >
              
              {/* Header Selector to Filter pooled records */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="text-xl font-display font-black tracking-tight flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#37B6FF]" />
                    Appraisal Dashboard
                  </h2>
                  <p className="text-xs text-gray-400">Aggregated results from morning sessions</p>
                </div>

                <div className="relative w-full sm:w-auto">
                  <select
                    value={dashFilter}
                    onChange={(e) => setDashFilter(e.target.value)}
                    className="w-full sm:w-auto pl-4 pr-10 py-2 bg-white border-2 border-gray-100 rounded-xl font-bold text-xs text-[#011E41] outline-hidden shadow-xs cursor-pointer appearance-none"
                  >
                    <option value="Overall">Overall Group Results</option>
                    {DIVISIONS.map((div) => (
                      <option key={div} value={div}>
                        {div} Station Results
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-3.5 text-gray-400 pointer-events-none w-3 h-3 border-r-2 border-b-2 border-gray-500 transform rotate-45 scale-[0.8]"></div>
                </div>
              </div>

              {/* ACTION GLOWING BANNER: AI-Generated Top Strategy Insight */}
              <motion.div 
                layout
                className="bg-[#011E41] text-white p-6 rounded-3xl border-l-[6px] border-[#FFD200] shadow-md space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD200]/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="flex items-center justify-between text-[#FFD200]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest font-mono">Top Strategic AI Insight</span>
                  </div>
                  <span className="text-[9px] bg-white/10 text-white font-mono px-2 py-0.5 rounded-full font-bold uppercase">
                    Gemini 3.5 Active
                  </span>
                </div>
                
                {dashLoading ? (
                  <div className="space-y-2 py-2">
                    <div className="h-3 bg-white/10 rounded-sm animate-pulse w-full"></div>
                    <div className="h-3 bg-white/10 rounded-sm animate-pulse w-3/4"></div>
                  </div>
                ) : (
                  <p className="text-sm font-bold leading-relaxed text-gray-100">
                    {dashboardData?.aiInsight || "Aggregating survey inputs to construct continuous training recommendations..."}
                  </p>
                )}
                
                <div className="pt-2 text-[9px] text-[#FFD200]/80 font-mono flex items-center justify-between">
                  <span>Planners JCD Strategy Module</span>
                  <button 
                    onClick={() => fetchDashboardMetrics(dashFilter)}
                    className="hover:text-white transition-colors flex items-center gap-1 font-bold"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Recalculate
                  </button>
                </div>
              </motion.div>

              {/* Tabs list with horizontal scrolling bar */}
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-1 flex">
                {[
                  { value: 0, label: "Overview" },
                  { value: 1, label: "Sessions" },
                  { value: 2, label: "Voices" }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setDashTab(item.value)}
                    className={`flex-1 text-center py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all relative ${
                      dashTab === item.value 
                        ? "text-[#011E41] font-black" 
                        : "text-gray-400 hover:text-[#011E41]"
                    }`}
                  >
                    {item.label}
                    {dashTab === item.value && (
                      <motion.div
                        layoutId="active-dash-tab"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[#011E41]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Panel contents */}
              <AnimatePresence mode="wait">
                {dashLoading ? (
                  <motion.div
                    key="dash-loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-3"
                  >
                    <Loader2 className="w-8 h-8 text-[#011E41] animate-spin" />
                    <p className="text-xs text-gray-400 font-mono">Consuming metrics databases...</p>
                  </motion.div>
                ) : dashError ? (
                  <motion.div
                    key="dash-error"
                    className="bg-red-50 text-[#EF4444] rounded-3xl p-8 text-center space-y-3"
                  >
                    <AlertTriangle className="w-8 h-8 mx-auto" />
                    <p className="text-sm font-bold">{dashError}</p>
                    <button
                      onClick={() => fetchDashboardMetrics(dashFilter)}
                      className="text-xs underline font-bold"
                    >
                      Retry Pulling Database
                    </button>
                  </motion.div>
                ) : !dashboardData || dashboardData.count === 0 ? (
                  <motion.div
                    key="dash-empty"
                    className="bg-white rounded-3xl p-8 text-center space-y-4"
                  >
                    <AlertTriangle className="w-8 h-8 mx-auto text-[#FFD200]" />
                    <div>
                      <h4 className="font-bold text-sm">Station database currently empty</h4>
                      <p className="text-xs text-gray-400 mt-1">No responses captured for division {dashFilter} yet.</p>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    {/* Tab 0: Overview confidence statistics */}
                    {dashTab === 0 && (
                      <motion.div
                        key="tab-panel-0"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                      >
                        {/* Major Confidence Growth Card */}
                        <div className="bg-white rounded-3xl p-6 shadow-xs border border-gray-100 space-y-4">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 font-mono block">
                            Confidence Index Progression
                          </span>
                          
                          <div className="flex justify-between items-center text-center gap-2">
                            <div>
                              <span className="text-4xl font-display font-black text-[#011E41]">
                                {dashboardData.avgBefore}
                              </span>
                              <p className="text-[10px] font-mono tracking-wider font-extrabold text-gray-400 uppercase mt-1">
                                Before
                              </p>
                            </div>

                            <div className="text-blue-300 font-light text-2xl font-mono">→</div>

                            <div>
                              <span className="text-4xl font-display font-black text-[#011E41]">
                                {dashboardData.avgAfter}
                              </span>
                              <p className="text-[10px] font-mono tracking-wider font-extrabold text-gray-400 uppercase mt-1">
                                After Sprints
                              </p>
                            </div>

                            <div className="bg-[#FFD200]/25 text-[#011E41] px-4 py-2.5 rounded-2xl font-display text-center flex flex-col justify-center min-w-[70px]">
                              <span className="text-2xl font-black font-mono">
                                +{dashboardData.uplift}
                              </span>
                              <span className="text-[8px] font-black uppercase tracking-widest leading-none font-mono mt-0.5">
                                Uplift
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Dual responses count modules */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-white rounded-2xl p-5 shadow-xs border border-gray-100 text-center flex flex-col justify-between">
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block font-mono">Total Submissions</span>
                            <div className="my-2 flex justify-center items-center gap-2">
                              <Users className="w-5 h-5 text-[#37B6FF]" />
                              <span className="text-3xl font-display font-black text-[#011E41]">
                                {dashboardData.count}
                              </span>
                            </div>
                            <span className="text-[9px] text-[#37B6FF] font-bold">Feedback active</span>
                          </div>

                          <div className={`bg-white rounded-2xl p-5 shadow-xs border border-gray-100 text-center flex flex-col justify-between relative overflow-hidden ${isAdmin ? "" : "opacity-50"}`}>
                            {!isAdmin && (
                              <div className="absolute inset-0 bg-[#F4F7FA]/75 flex flex-col items-center justify-center p-2 text-center text-[10px] font-bold z-10">
                                <Shield className="w-4 h-4 text-gray-400 mb-1" />
                                <span>Planners only</span>
                              </div>
                            )}
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block font-mono text-center">Urgent Follow-ups</span>
                            <div className="my-2 flex justify-center items-center gap-2">
                              <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
                              <span className="text-3xl font-display font-black text-[#EF4444]">
                                {dashboardData.followUpCount}
                              </span>
                            </div>
                            <span className="text-[9px] text-[#EF4444] font-bold font-mono">After Score &le; 3</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Tab 1: Specific Session evaluations */}
                    {dashTab === 1 && (
                      <motion.div
                        key="tab-panel-1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-white rounded-3xl p-6 shadow-xs border border-gray-100 space-y-6"
                      >
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 font-mono block">
                          Syllabus utility index evaluation
                        </span>

                        <div className="space-y-6">
                          {/* GovTech team evaluation progress */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-[#011E41]">
                              <span>GovTech Team Sharing</span>
                              <span className="font-mono bg-gray-100 px-2 py-0.5 rounded-md">{dashboardData.govTechAvg} / 5.0</span>
                            </div>
                            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-[#37B6FF] to-[#011E41]"
                                initial={{ width: "0%" }}
                                animate={{ width: `${(dashboardData.govTechAvg / 5) * 100}%` }}
                                transition={{ duration: 0.6 }}
                              />
                            </div>
                          </div>

                          {/* Vibe coding utility progress */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-[#011E41]">
                              <span>Vibe Coding 101 Course</span>
                              <span className="font-mono bg-[#FFD200]/20 px-2 py-0.5 rounded-md text-[#011E41]">{dashboardData.vibeAvg} / 5.0</span>
                            </div>
                            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-[#FFD200] to-yellow-600"
                                initial={{ width: "0%" }}
                                animate={{ width: `${(dashboardData.vibeAvg / 5) * 100}%` }}
                                transition={{ duration: 0.6 }}
                              />
                            </div>
                          </div>

                          {/* Overall Value utility progress */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-[#011E41]">
                              <span>Overall Value</span>
                              <span className="font-mono bg-[#37B6FF]/20 px-2 py-0.5 rounded-md text-[#011E41]">{dashboardData.overallValueAvg} / 5.0</span>
                            </div>
                            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-[#37B6FF] to-blue-600"
                                initial={{ width: "0%" }}
                                animate={{ width: `${(dashboardData.overallValueAvg / 5) * 100}%` }}
                                transition={{ duration: 0.6 }}
                              />
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] leading-relaxed text-gray-400 mt-2 font-mono">
                          Computed in real-time from active officer digital logs. Dynamic average displays actual syllabus utility across selected divisions.
                        </p>
                      </motion.div>
                    )}

                    {/* Tab 2: Voices (Qualitative feedback quotes) */}
                    {dashTab === 2 && (
                      <motion.div
                        key="tab-panel-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 font-mono block pl-1">
                          Officer qualitative records
                        </span>

                        <div className="max-h-[350px] overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                          {dashboardData.comments.map((comment, idx) => (
                            <div 
                              key={idx}
                              className="bg-white p-4 rounded-2xl border-l-[4px] border-[#FFD200] shadow-xs space-y-2"
                            >
                              <p className="text-xs font-medium italic text-[#011E41] leading-relaxed">
                                "{comment.text}"
                              </p>
                              <div className="text-[9px] font-mono tracking-wider font-extrabold text-gray-400 uppercase flex justify-between">
                                <span>{comment.division || "Unknown"} Division</span>
                                <span>Verified Officer</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </>
                )}
              </AnimatePresence>

              {/* CSV Export available to both standard and admin screens for verification */}
              <div className="flex flex-col items-center justify-center space-y-2 pt-2">
                <button
                  onClick={triggerCSVExport}
                  className="w-full bg-[#011E41]/5 hover:bg-[#011E41]/10 text-[#011E41] font-bold py-3 px-4 rounded-xl border border-dashed border-[#011E41]/25 transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CSV Audit Report</span>
                </button>
                <span className="text-[9px] text-[#011E41]/50 font-mono text-center">
                  MDDI planners are authorized to export CSV data files for local report assembly.
                </span>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Styled Double Partner Logo Footer */}
      <footer className="bg-[#060B28] text-[#8E96B7] py-10 px-6 mt-12 border-t-2 border-[#FFD200]/20">
        <div className="max-w-xl mx-auto text-center space-y-6">
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="bg-white/95 px-4 py-2 rounded-2xl shadow-md border border-gray-100 flex items-center justify-center min-h-[46px]">
              <MddiLogo />
            </div>
            <span className="text-xs font-mono lowercase tracking-wide text-[#8E96B7]/60">in joint partnership with</span>
            <div className="bg-white/95 px-4 py-2 rounded-2xl shadow-md border border-gray-100 flex items-center justify-center min-h-[46px]">
              <GovTechLogo />
            </div>
          </div>

          <p className="text-[11px] leading-relaxed max-w-sm mx-auto text-[#8E96B7]/80">
            This interactive feedback console was built using Google AI Studio by the JCD &amp; Joint Communications Development Office. No external contractor was engaged in its development or delivery.
          </p>

          <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#8E96B7]/60">
            <span>&copy; 2026 MDDI Government of Singapore</span>
            <div className="flex gap-4">
              <span>Security Classification: Restricted</span>
              <span>Intranet Zone</span>
            </div>
          </div>

        </div>
      </footer>
      
    </div>
  );
}
