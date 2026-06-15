import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut, User, Users, Loader2, ChevronDown, BookOpen, Calendar, Home } from "lucide-react";
import { apiFetch } from "@/lib/api";

export const curricula = [
  {
    id: 1,
    title: "Business Administration",
    icon: "📊",
    finalProject: "AI-powered Business Operations Dashboard",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — BUSINESS THINKING + AI BASICS",
        days: [
          "What is AI and why it matters for business",
          "Overview of the full tool stack (Webflow, Make, Firebase, OpenAI)",
          "Set up accounts: OpenAI, Firebase, Make, Webflow",
          "Prompt engineering fundamentals — writing effective prompts for business tasks",
          "Build your first AI prompt: generate a business SWOT analysis with OpenAI API",
          "Intro to Windsurf — AI code editor basics",
          "Map a real business process (e.g. onboarding, reporting)",
          "Identify 3 automation opportunities in a business you know",
          "Document your project idea for the month"
        ]
      },
      {
        week: 2,
        title: "BUILD — AI BUSINESS INTELLIGENCE TOOL",
        days: [
          "Design a business dashboard UI in Webflow",
          "Connect Webflow forms to Firebase (store submissions)",
          "Intro to Make — build your first scenario/workflow",
          "Create a Make automation: new Firebase record → OpenAI analysis → store result",
          "Build an AI report generator: input sales figures, get written analysis back",
          "Connect Resend to email AI-generated reports to stakeholders",
          "Add Stability AI: generate branded visuals for business presentations",
          "Review and debug your automation pipeline",
          "Peer review: test each other's automations"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — DECISION-MAKING & AI STRATEGY",
        days: [
          "Build an AI decision assistant: input a business scenario, get recommendations",
          "Use Supabase for structured data storage (vs Firebase for flexible docs)",
          "Implement multi-step Make workflows with conditional logic",
          "Create an AI competitor analysis tool using OpenAI + web data",
          "Build a KPI tracker that summarizes data and generates weekly AI memos",
          "Add user authentication to your Webflow site (Firebase Auth)",
          "Integrate all tools into one cohesive prototype",
          "Record a 3-minute product walkthrough video",
          "Peer feedback session"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FINAL PRODUCT + PRESENTATION",
        days: [
          "Polish UI/UX in Webflow — branding, responsiveness, clean design",
          "Add error handling in Make scenarios (retry logic, fallback messages)",
          "Write documentation: how your AI system works",
          "Create a landing page for your AI business tool in Webflow",
          "Deploy live and run end-to-end testing",
          "Prepare a business pitch: problem, solution, how AI solves it, demo",
          "Final presentations to the class",
          "Demo your live working product",
          "Reflection: what you'd build next"
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Entrepreneurship & Startups",
    icon: "🚀",
    finalProject: "Live AI startup MVP with a real landing page",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "IDEATE — STARTUP THINKING + AI TOOLS",
        days: [
          "How AI is reshaping startup economics (less code, faster MVPs)",
          "Validate your startup idea using AI: prompt OpenAI to stress-test your idea",
          "Set up your full stack: Webflow, Make, Firebase, OpenAI, Windsurf",
          "Use Windsurf to generate a basic landing page structure",
          "Build an AI pitch generator: input idea → get a 1-page startup pitch",
          "Prompt engineering for startup tasks: naming, taglines, user personas",
          "Define your startup's core problem, user, and AI-powered solution",
          "Create user personas using OpenAI",
          "Share your concept — class feedback round"
        ]
      },
      {
        week: 2,
        title: "BUILD — MVP CORE FEATURES",
        days: [
          "Design and publish your landing page on Webflow",
          "Add a waitlist form — save signups to Firebase",
          "Build a Make automation: waitlist signup → AI-written welcome email via Resend",
          "Build your core AI feature (e.g. AI content generator, AI recommendations, AI planner)",
          "Connect user inputs from Webflow to OpenAI via Make",
          "Store and retrieve results from Firebase",
          "Generate product branding visuals with Stability AI",
          "Add generated images to your Webflow site",
          "Mini pitch: 2-minute product demo to classmates"
        ]
      },
      {
        week: 3,
        title: "GROW — TRACTION, METRICS, AND ITERATION",
        days: [
          "Track user behavior: store interaction data in Supabase",
          "Build an AI-powered analytics summary: query data, get AI-written weekly insights",
          "Add a referral/share feature to your landing page",
          "Create a Make automation: weekly digest email to users via Resend",
          "Build a simple admin dashboard to view signups + AI-generated summaries",
          "A/B test two versions of your landing page headline using AI suggestions",
          "Iterate on your MVP based on feedback",
          "Document what's working and what to change",
          "Update your pitch deck with real data"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — GO LIVE + PITCH DAY",
        days: [
          "Final polish: mobile responsiveness, copy, branding",
          "Add SEO metadata to your Webflow site",
          "Stress-test your Make workflows with edge cases",
          "Go fully live — share your startup URL publicly",
          "Record a 60-second product demo video",
          "Prepare your investor-style pitch: problem, market, product, traction, ask",
          "Startup demo day — pitch to the class",
          "Live product demonstrations",
          "Peer voting: most creative AI use, best design, most likely to succeed"
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Project Management",
    icon: "📋",
    finalProject: "AI Project Management Assistant with live dashboards",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "PLAN — PM FUNDAMENTALS + AI TOOLING",
        days: [
          "Why AI is transforming project management",
          "Overview: the PM lifecycle (initiation → planning → execution → closure)",
          "Set up stack and explore Make as a workflow engine",
          "Use OpenAI to generate project plans from a brief",
          "Build prompt: input project name + goals → get WBS (Work Breakdown Structure)",
          "Intro to Windsurf — generate a project tracker app scaffold",
          "Map a real project you want to build a tool around",
          "Identify 3 repetitive PM tasks you'll automate",
          "Design your tool architecture on paper"
        ]
      },
      {
        week: 2,
        title: "BUILD — AI PROJECT TRACKER",
        days: [
          "Build a project intake form in Webflow",
          "Store project data in Firebase (projects, tasks, team members)",
          "Make automation: new project → AI generates full task list → saves to Firebase",
          "Build a task update form — team members update progress",
          "Make automation: task completion → AI writes a progress update → stored in Firebase",
          "Send weekly status email via Resend with AI-generated summary",
          "Display project dashboard on a Webflow page (live from Firebase)",
          "Add risk flag: if a task is late, AI generates a risk note",
          "Review and test the full automation chain"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — REPORTING, FORECASTING & COLLABORATION",
        days: [
          "Store historical project data in Supabase for structured queries",
          "Build an AI project health report generator",
          "Add a 'meeting summarizer': paste meeting notes → get action items via OpenAI",
          "Build a deadline forecaster: input current progress → AI predicts completion date",
          "Create a team performance summary report with AI",
          "Add resource allocation tracker — flag over-allocated team members",
          "Connect all tools into one integrated PM dashboard",
          "Add Stability AI visuals to project reports (charts, cover images)",
          "Peer review — run each other's projects through your tools"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FINAL TOOL + SHOWCASE",
        days: [
          "Polish the dashboard UI in Webflow",
          "Write onboarding guide for a new team using your tool",
          "Add authentication so only your team can access data",
          "End-to-end demo: create project → track → report → close",
          "Record a product walkthrough video",
          "Prepare presentation: what problem does your tool solve? Show ROI",
          "Final presentations — live demo of your PM AI tool",
          "Class Q&A: how would you scale this?",
          "Reflection: what AI in PM means for your career"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Human Resource Management",
    icon: "👥",
    finalProject: "AI-Powered HR Portal — hiring to onboarding",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATION — HR MEETS AI",
        days: [
          "How AI is changing HR: recruiting, onboarding, culture, compliance",
          "Set up stack — pay attention to data privacy for HR use cases",
          "Prompt engineering for HR: job descriptions, interview questions, policies",
          "Build your first HR AI tool: input role → OpenAI generates job description",
          "Create an AI interview question generator by role and level",
          "Intro to Windsurf — scaffold an HR app",
          "Map the full employee lifecycle",
          "Choose your focus: hiring, onboarding, or performance",
          "Design your month's project"
        ]
      },
      {
        week: 2,
        title: "BUILD — AI RECRUITING & HIRING PIPELINE",
        days: [
          "Build a job application form in Webflow",
          "Save applicants to Firebase with structured fields",
          "Make automation: new applicant → AI screens resume → generates fit score + notes",
          "Build an applicant dashboard — HR can review AI scores",
          "Automate interview invite via Resend when score is above threshold",
          "Create AI-generated offer letter template with variable inputs",
          "Add Stability AI to generate branded HR visual assets (job posters, welcome cards)",
          "Test the full hiring pipeline end-to-end",
          "Privacy review: what data are you storing and why?"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — ONBOARDING & PEOPLE ANALYTICS",
        days: [
          "Build an AI onboarding journey: new hire → automated 30-day email sequence via Resend",
          "Store onboarding progress in Supabase",
          "Create an AI FAQ bot for new employees (company policies, benefits)",
          "Build an employee feedback form → AI summarizes themes",
          "Create a people analytics dashboard: headcount, tenure, turnover insights",
          "AI sentiment analysis: survey responses → happiness score",
          "Integrate hiring + onboarding into one HR portal",
          "Present your tool to a peer — walk through the full employee experience",
          "Discuss: ethical AI in HR — bias, fairness, transparency"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL HR SYSTEM SHOWCASE",
        days: [
          "Polish your Webflow HR portal — clean, professional design",
          "Add role-based views (HR admin vs. candidate)",
          "Document your data flows and automation logic",
          "Create a demo scenario: post a job, receive an application, screen it, onboard",
          "Run the full workflow live for testing",
          "Prepare a pitch: how does your tool save the HR team time?",
          "Final presentations — live demo of AI HR portal",
          "Class votes on: most practical, most creative, best designed",
          "Discussion: future of HR with AI"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Operations & Supply Chain",
    icon: "🔗",
    finalProject: "Smart Supply Chain Dashboard with AI Forecasting",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FUNDAMENTALS — OPS PROCESSES + AI BASICS",
        days: [
          "How AI optimizes operations and supply chains",
          "Key processes: procurement, inventory, logistics, quality",
          "Set up your stack with focus on data integration",
          "Build your first ops AI tool: input inventory → forecast demand via OpenAI",
          "Create a supply chain mapping document",
          "Design a basic operations dashboard mockup",
          "Identify 3 bottlenecks in a supply chain you know",
          "Plan your month-long project focus",
          "Share your concepts with the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — INVENTORY & DEMAND FORECASTING",
        days: [
          "Create an inventory intake form in Webflow",
          "Store inventory data in Firebase with structured schema",
          "Build Make automation: new inventory entry → AI generates forecast",
          "Create a demand forecasting model using OpenAI (quantity, seasonality, trends)",
          "Add low-stock alerts — automated emails via Resend",
          "Build a simple dashboard showing current inventory vs. forecast",
          "Add supplier management feature (contact, lead time, reliability)",
          "Create automated PO (Purchase Order) suggestions via AI",
          "Test the forecasting accuracy against sample data"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — LOGISTICS & OPTIMIZATION",
        days: [
          "Add logistics module: shipment tracking, carrier info",
          "Build a cost optimization tool: compare supplier options via AI analysis",
          "Create a warehouse management layer in Supabase",
          "Add quality control: track defect rates, AI-suggest improvements",
          "Build a supplier performance report card (automated via AI)",
          "Create a procurement automation workflow (requisition → approval → order)",
          "Add risk alerts: supply disruption warnings from AI",
          "Integrate all modules into one unified operations hub",
          "Present your ops system to a peer"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL DASHBOARD & PITCH",
        days: [
          "Polish your Webflow dashboard — make it intuitive and visually clear",
          "Add real-time data visualization (live metrics, trends)",
          "Document your supply chain optimization strategy",
          "Create an end-to-end scenario: place order → forecast → track → receive",
          "Run system stress tests with edge cases",
          "Prepare pitch: cost savings, efficiency gains, risk mitigation",
          "Final presentations — live demo of operations system",
          "Peer feedback on usability and impact",
          "Reflection: how AI transforms supply chain careers"
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Finance, Accounting & Economics",
    icon: "💰",
    finalProject: "AI Financial Analytics Platform with Forecasting",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — FINANCE PRINCIPLES + AI TOOLS",
        days: [
          "AI in finance: fraud detection, forecasting, portfolio management",
          "Accounting basics: general ledger, P&L, balance sheet, cash flow",
          "Set up stack with security and compliance in mind",
          "Build your first finance AI: input transactions → categorize and summarize via OpenAI",
          "Create a financial prompt library for common tasks",
          "Design a financial dashboard concept",
          "Explore sample financial data structures",
          "Define your project scope: personal finance, business, or investment",
          "Pitch your idea to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — ACCOUNTING & REPORTING",
        days: [
          "Create a transaction entry form in Webflow",
          "Store transactions in Firebase with full chart of accounts",
          "Build Make automation: transaction entry → AI categorizes → stores in database",
          "Create a monthly reconciliation assistant via OpenAI",
          "Build automated financial statement generation (P&L, balance sheet)",
          "Add email reporting: monthly summaries via Resend",
          "Create expense trend analysis with AI insights",
          "Build a budget vs. actual comparison tool",
          "Test the full accounting pipeline end-to-end"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — FORECASTING & ANALYSIS",
        days: [
          "Add financial forecasting: input historical data → AI predicts future performance",
          "Build a cash flow forecaster for business planning",
          "Create a break-even analysis tool",
          "Add ratio analysis (liquidity, profitability, efficiency) with AI interpretation",
          "Build a scenario planner: what-if analysis powered by AI",
          "Create an anomaly detector for unusual transactions",
          "Add investment analysis tools (ROI, NPV calculations with AI explanations)",
          "Build a financial health score with recommendations",
          "Integrate all features into a cohesive finance platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FINAL PLATFORM & PRESENTATION",
        days: [
          "Polish your Webflow finance platform — professional design",
          "Add multi-currency support and locale settings",
          "Create comprehensive documentation and user guides",
          "Run full end-to-end scenario: enter transactions → get reports → analyze",
          "Test with diverse financial scenarios",
          "Prepare presentation: the ROI of AI in financial management",
          "Final presentations — live financial platform demo",
          "Q&A: compliance and security considerations",
          "Reflection: future of AI in finance"
        ]
      }
    ]
  },
  {
    id: 7,
    title: "Digital Marketing",
    icon: "📱",
    finalProject: "AI-Powered Marketing Campaign Manager with Analytics",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — MARKETING STRATEGY + AI TOOLS",
        days: [
          "How AI transforms marketing: personalization, content, targeting, analytics",
          "Marketing funnel: awareness → consideration → conversion → retention",
          "Set up stack with focus on marketing automation",
          "Build your first marketing AI: input product → generate marketing copy via OpenAI",
          "Create an audience persona generator",
          "Design a marketing campaign workflow",
          "Explore email templates, landing page designs",
          "Define your marketing project focus (email, social, content, ads)",
          "Present your marketing strategy concept"
        ]
      },
      {
        week: 2,
        title: "BUILD — CAMPAIGN CREATION & AUTOMATION",
        days: [
          "Design landing pages in Webflow (product showcase, lead capture, etc.)",
          "Create email templates with dynamic content",
          "Build Make automation: form submission → AI-generated welcome email → scheduled follow-ups",
          "Create an AI copy generator: input product features → generate ad copy variations",
          "Build a persona-based messaging tool (different copy for different segments)",
          "Add lead scoring: predict which leads are most likely to convert",
          "Create automated email sequences with AI personalization",
          "Track campaign performance in Firebase",
          "Review early campaign metrics and AI-generated recommendations"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — ANALYTICS & OPTIMIZATION",
        days: [
          "Build comprehensive campaign dashboard showing metrics and ROI",
          "Add cohort analysis: segment customers, understand lifetime value",
          "Create predictive churn model: identify at-risk customers via AI",
          "Build A/B test framework with AI: which headlines, images, calls-to-action win?",
          "Add content recommendation engine (suggest posts, topics via AI)",
          "Create a sentiment analysis tool for social listening",
          "Build automated report generation with insights and recommendations",
          "Create a marketing budget optimizer (allocate spend via AI)",
          "Present your marketing system to a peer"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL MARKETING PLATFORM & PITCH",
        days: [
          "Polish your Webflow landing pages and email templates",
          "Add integrations with real marketing channels if possible",
          "Create detailed documentation of your marketing system",
          "Run a full campaign scenario: define audience → create → launch → analyze",
          "Test with multiple campaign variations",
          "Prepare pitch: how AI multiplies marketing effectiveness and ROI",
          "Final presentations — live marketing platform demo",
          "Class votes: most creative AI use, best copy, highest conversion potential",
          "Discussion: ethics of personalization and AI in marketing"
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Sales & Business Development",
    icon: "💼",
    finalProject: "AI Sales Enablement Platform with Deal Forecasting",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — SALES CYCLES + AI TOOLS",
        days: [
          "How AI accelerates sales: lead qualification, conversation coaching, forecasting",
          "Sales process: prospecting → qualification → proposal → close → expansion",
          "Set up your stack with sales workflow in mind",
          "Build your first sales AI: input prospect profile → generate personalized pitch via OpenAI",
          "Create a deal qualification scoring model",
          "Design a sales dashboard concept",
          "Explore sales email templates and conversation frameworks",
          "Define your sales AI project (lead gen, deal support, forecasting)",
          "Present your sales strategy to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — PIPELINE & LEAD MANAGEMENT",
        days: [
          "Create a prospect intake form in Webflow (company size, industry, budget, etc.)",
          "Store prospects in Firebase with full deal lifecycle tracking",
          "Build Make automation: new prospect → AI generates research report + pitch",
          "Create AI conversation starter generator (cold email, call scripts, meeting agendas)",
          "Build a deal qualification tool using AI rules (budget, authority, need, timeline)",
          "Add AI-powered objection handler (input objection → get response options)",
          "Create automated follow-up sequences based on prospect behavior",
          "Build a sales collateral generator (proposals, case studies, ROI calculators)",
          "Test prospecting and qualification workflows"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — FORECASTING & INTELLIGENCE",
        days: [
          "Build a pipeline dashboard showing deals by stage and probability",
          "Create revenue forecasting: predict closures and revenue based on pipeline",
          "Add win/loss analysis: why deals succeed or fail (AI identifies patterns)",
          "Build a competitive intelligence tool (research competitors, input analysis)",
          "Create deal scoring: predict which deals are most likely to close and at what size",
          "Build a customer expansion analyzer (identify upsell and cross-sell opportunities)",
          "Create AI contract review assistant (highlight key terms, flag risks)",
          "Add a sales team performance dashboard with AI insights",
          "Integrate all sales intelligence into one platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL SALES PLATFORM & PITCH",
        days: [
          "Polish your Webflow interface and sales tools",
          "Create a comprehensive sales playbook with your AI tools embedded",
          "Document all deal processes and AI-assisted workflows",
          "Run end-to-end scenario: prospect → qualify → pitch → close → upsell",
          "Test with diverse deal scenarios and industries",
          "Prepare pitch: how AI dramatically improves sales productivity and win rates",
          "Final presentations — live sales platform demo",
          "Peer feedback on usability and sales impact",
          "Reflection: future of AI-assisted sales careers"
        ]
      }
    ]
  },
  {
    id: 9,
    title: "Branding & Communications",
    icon: "🎯",
    finalProject: "AI-Powered Brand Voice & Communication Hub",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — BRAND STRATEGY + AI",
        days: [
          "What is brand voice and why it matters for consistency",
          "How AI ensures brand consistency across channels",
          "Set up stack with content creation in mind",
          "Build your first brand AI: create a brand voice guide generator",
          "Develop a brand personality framework using AI",
          "Design brand guidelines mockup",
          "Create sample brand messaging for different audience segments",
          "Define your communication project focus (internal, external, crisis, social)",
          "Present your brand strategy concept"
        ]
      },
      {
        week: 2,
        title: "BUILD — CONTENT CREATION & CONSISTENCY",
        days: [
          "Create a brand voice guide in Webflow (tone, vocabulary, style, values)",
          "Build Make automation: input topic → AI generates brand-aligned content in multiple formats",
          "Create a content generator: blog posts, social media, emails all in your brand voice",
          "Build a messaging approval workflow (draft → review → publish)",
          "Add a brand compliance checker: does this content match our voice?",
          "Create email signature generator with brand guidelines",
          "Build a social media content calendar with AI suggestions",
          "Add a press release generator that matches your brand",
          "Test content creation workflows with various inputs"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — CRISIS & REPUTATION MANAGEMENT",
        days: [
          "Build a crisis communication assistant (handle sensitive topics appropriately)",
          "Create a reputation monitoring dashboard (AI flagging brand mentions)",
          "Add a response generator for customer feedback (maintain brand voice)",
          "Build a tone analyzer: is this message appropriate for this audience?",
          "Create a multi-language communication tool (translate while maintaining voice)",
          "Add an internal communication hub for team consistency",
          "Build a stakeholder communication planner (different messages for different groups)",
          "Create a brand evolution tracker (how your message changes over time)",
          "Present your communication system to a peer"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL COMMUNICATION PLATFORM & PITCH",
        days: [
          "Polish your Webflow brand hub — make it a complete resource",
          "Create comprehensive brand guidelines with all your AI tools integrated",
          "Document all content creation and approval workflows",
          "Run end-to-end scenario: new communication need → generate → approve → publish",
          "Test with diverse communication scenarios and crises",
          "Prepare pitch: how AI maintains brand consistency at scale",
          "Final presentations — live brand communication hub demo",
          "Class discussion: brand authenticity vs. AI consistency",
          "Reflection: future of AI in brand management"
        ]
      }
    ]
  },
  {
    id: 10,
    title: "Data Analytics & Data Science",
    icon: "📊",
    finalProject: "AI-Powered Analytics Platform with Predictive Models",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase", "Pandas", "Scikit-learn", "Plotly"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — DATA + AI FUNDAMENTALS",
        days: [
          "Why data and AI matter for business decisions",
          "Data types, structures, and how to ask good questions",
          "Set up stack including data tools (Pandas, Scikit-learn, Plotly)",
          "Build your first analytics AI: input raw data → get insights via OpenAI",
          "Learn hypothesis testing fundamentals",
          "Design an analytics project (sports, business, social, environmental)",
          "Create sample datasets for your use case",
          "Define your key metrics and business questions",
          "Present your data strategy to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — DATA PIPELINE & DASHBOARDS",
        days: [
          "Create a data upload form in Webflow",
          "Build data validation: clean, check for errors, handle missing values",
          "Build Make automation: upload → data processing → store in Supabase",
          "Create automated data visualizations (Plotly charts, dashboards)",
          "Build a descriptive analytics dashboard (basic stats, trends, breakdowns)",
          "Add automated outlier detection and flagging",
          "Create automated summary reports with AI insights",
          "Add export functionality (CSV, PDF reports)",
          "Test data pipeline with diverse datasets"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — PREDICTIVE MODELING & INSIGHTS",
        days: [
          "Build a predictive model (regression, classification, or clustering using Scikit-learn)",
          "Create a model explanation tool: what factors drive predictions?",
          "Build an anomaly detection system (flag unusual patterns)",
          "Create a forecasting model (predict future trends based on historical data)",
          "Add feature importance analysis: which variables matter most?",
          "Build a segmentation tool (cluster customers or data points)",
          "Create an AI-powered insight generator (describe what the data reveals)",
          "Add a what-if scenario analyzer (explore different conditions)",
          "Integrate predictive models into your main dashboard"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL ANALYTICS PLATFORM & PITCH",
        days: [
          "Polish your analytics dashboard — clean, intuitive, actionable",
          "Add ability to upload new data and automatically run all analyses",
          "Create comprehensive documentation of your models and insights",
          "Run end-to-end scenario: upload data → clean → analyze → predict → report",
          "Test models with holdout data to verify accuracy",
          "Prepare pitch: what business decisions does your analytics enable?",
          "Final presentations — live analytics platform demo",
          "Peer review: insights quality and model reliability",
          "Reflection: careers in data science and AI"
        ]
      }
    ]
  },
  {
    id: 11,
    title: "Cybersecurity",
    icon: "🔐",
    finalProject: "AI Security Operations Center with Threat Detection",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase", "VirusTotal API", "Shodan API"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — SECURITY PRINCIPLES + AI",
        days: [
          "Cybersecurity fundamentals: threats, vulnerabilities, risks, defenses",
          "How AI detects and responds to security threats",
          "Set up environment with security best practices",
          "Build your first security AI: input URL → check for threats using VirusTotal API",
          "Learn about common attack vectors (malware, phishing, SQL injection, XSS)",
          "Design a security monitoring dashboard concept",
          "Explore threat intelligence feeds and data sources",
          "Define your security project scope (detection, response, or prevention)",
          "Present your security strategy"
        ]
      },
      {
        week: 2,
        title: "BUILD — THREAT DETECTION & RESPONSE",
        days: [
          "Create a security incident reporting form in Webflow",
          "Set up log collection and storage in Supabase",
          "Build Make automation: suspicious activity detected → alert via email + log",
          "Implement URL/IP reputation checking using VirusTotal API",
          "Create an automated threat classification system (low/medium/high/critical)",
          "Build an incident response playbook with automated steps",
          "Add user behavior analytics (detect unusual access patterns)",
          "Create automated response actions (block, quarantine, notify)",
          "Test detection and response workflows"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — INTELLIGENCE & PREVENTION",
        days: [
          "Build threat intelligence gathering (use Shodan API to find exposed systems)",
          "Create vulnerability scanning and assessment workflows",
          "Add password strength analysis and security recommendations",
          "Build a phishing email detector (analyze email content, links, sender)",
          "Create malware analysis assistant (explain threat characteristics and impact)",
          "Add a patch management recommender (suggest critical updates)",
          "Build a security compliance checker (verify against standards like CIS)",
          "Create an employee security training system (AI-generated scenarios and quizzes)",
          "Integrate all security tools into one SOC (Security Operations Center)"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL SECURITY PLATFORM & PITCH",
        days: [
          "Polish your security dashboard — dark mode, real-time alerts",
          "Create security playbooks for your organization",
          "Document all detection rules and response procedures",
          "Run red team exercises: inject test threats and verify detection",
          "Test across various threat scenarios and attack patterns",
          "Prepare pitch: how AI-enhanced security saves costs and prevents breaches",
          "Final presentations — live security operations demo",
          "Peer review: coverage of threats and response effectiveness",
          "Reflection: cybersecurity as a growing critical field"
        ]
      }
    ]
  },
  {
    id: 12,
    title: "UI/UX & Product Design",
    icon: "🎨",
    finalProject: "AI-Assisted Design System & Usability Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase", "Figma"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — DESIGN THINKING + AI",
        days: [
          "UX fundamentals: user research, personas, journeys, wireframes, prototypes",
          "How AI accelerates design: user testing, layout suggestions, copy optimization",
          "Set up design stack (Figma, Webflow, prototyping tools)",
          "Build your first design AI: input user problem → generate design recommendations",
          "Create user personas and journey maps using AI",
          "Design a product concept with AI-suggested features",
          "Explore design patterns and component libraries",
          "Define your design project (web app, mobile app, marketing site)",
          "Present your product vision to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — UI DESIGN & PROTOTYPING",
        days: [
          "Create wireframes and mockups in Figma (AI can suggest layouts)",
          "Build UI components in Webflow (buttons, forms, cards, navigation)",
          "Use AI to generate copy for UI elements that feels natural",
          "Create interactive prototypes (Webflow or Figma)",
          "Design a component library with documentation",
          "Build different layouts for mobile, tablet, and desktop",
          "Add accessibility features (color contrast, labels, keyboard navigation)",
          "Create user testing scenarios and collect feedback",
          "Iterate on design based on feedback"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — USER TESTING & OPTIMIZATION",
        days: [
          "Build a usability testing workflow (create test scenarios, collect feedback)",
          "Create heat maps and user flow analysis tools",
          "Add A/B testing framework (which design wins?)",
          "Build a copy optimization tool (AI suggests better headlines and CTAs)",
          "Create accessibility checker: is my design truly accessible?",
          "Add emotion analysis: does this design feel right for the brand?",
          "Build a design system that scales (components + patterns + guidelines)",
          "Create a style guide with AI-generated design recommendations",
          "Present your design system to a peer"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL DESIGN SYSTEM & PITCH",
        days: [
          "Finalize your design system — components, patterns, guidelines",
          "Build a Figma/Webflow design kit others can use",
          "Create comprehensive design documentation",
          "Run full user testing: recruit users, run scenarios, collect data",
          "Analyze usability metrics (task success, error rates, satisfaction)",
          "Prepare pitch: how AI-assisted design improves user experience",
          "Final presentations — design demo with user testing results",
          "Peer feedback: aesthetic quality and usability",
          "Reflection: future of AI in design and product"
        ]
      }
    ]
  },
  {
    id: 13,
    title: "Engineering & Technical Systems",
    icon: "⚙️",
    finalProject: "AI-Enhanced Software Development Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — SYSTEMS & AI CODING",
        days: [
          "Software architecture: modularity, scalability, performance",
          "How AI assists engineering: code generation, debugging, documentation",
          "Set up development environment and tools",
          "Build your first coding AI: describe function → Windsurf generates code",
          "Learn about design patterns and best practices",
          "Design system architecture for your project",
          "Explore code quality and testing frameworks",
          "Define your engineering project (API, database optimization, automation)",
          "Present your technical vision to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — CORE FEATURES & INFRASTRUCTURE",
        days: [
          "Design database schema in Supabase (normalized, indexed appropriately)",
          "Build API endpoints using Make or direct backend integration",
          "Use AI to generate boilerplate and utility functions",
          "Implement error handling and logging",
          "Add authentication and authorization",
          "Build integration tests for your APIs",
          "Create automated deployment pipelines",
          "Implement database optimization (indexes, caching strategies)",
          "Test system performance and stability"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — PERFORMANCE & RESILIENCE",
        days: [
          "Build load testing and performance monitoring",
          "Implement caching strategies (improve response times)",
          "Add circuit breaker patterns for external integrations",
          "Build comprehensive error handling and recovery",
          "Create monitoring and alerting systems",
          "Implement backup and disaster recovery procedures",
          "Add security scanning and vulnerability assessment",
          "Create system scalability analysis and optimization plan",
          "Integrate all components into a production-ready system"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — DEPLOYMENT & DOCUMENTATION",
        days: [
          "Prepare comprehensive technical documentation",
          "Create API documentation and usage guides",
          "Set up production environment and deployment procedures",
          "Run load tests and stress tests to verify stability",
          "Create monitoring dashboards for production metrics",
          "Prepare pitch: system architecture and scalability strategy",
          "Final presentations — technical deep dive",
          "Code review: architecture quality and design patterns",
          "Reflection: future of AI-assisted engineering"
        ]
      }
    ]
  },
  {
    id: 14,
    title: "Graphic & Visual Design",
    icon: "🖼️",
    finalProject: "AI-Powered Visual Content Creation System",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase", "Canva API"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — VISUAL PRINCIPLES + AI ART",
        days: [
          "Design fundamentals: color, typography, composition, hierarchy",
          "How AI generates and enhances visual content (Stability AI and beyond)",
          "Set up creative tools (Canva API, design automation)",
          "Build your first visual AI: input concept → Stability AI generates image",
          "Learn about image editing, manipulation, and enhancement",
          "Create a visual style guide for a brand or project",
          "Explore AI art tools, limitations, and ethics",
          "Define your design project (branding, product visuals, marketing assets)",
          "Present your creative vision to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — IMAGE GENERATION & EDITING",
        days: [
          "Create a visual asset request form in Webflow",
          "Build Make automation: request → Stability AI generates image → stores + delivers",
          "Create an image batch generator (generate multiple variations with different styles)",
          "Build a background remover and image editor",
          "Create a color palette generator (input mood/brand → suggest colors)",
          "Add image compression and optimization for web",
          "Build a collage/composition tool (arrange images automatically)",
          "Create a brand asset library (logos, icons, photos, backgrounds)",
          "Test image generation workflows with diverse prompts"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — ADVANCED VISUAL AUTOMATION",
        days: [
          "Build a video thumbnail generator (key frames + text overlay)",
          "Create a poster/flyer designer (templates + auto-population)",
          "Add avatar or character generator (consistent visual identity)",
          "Build a photo effect applicator (vintage, modern, artistic styles)",
          "Create a brand consistency checker (do images match brand guidelines?)",
          "Build a scene generator (create complex visual compositions)",
          "Add AI upscaling (improve resolution of existing images)",
          "Create a visual storytelling tool (generate image sequences)",
          "Integrate all visual tools into one creative platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL CREATIVE PLATFORM & PITCH",
        days: [
          "Polish your visual content creation platform",
          "Create a library of templates and style presets",
          "Build comprehensive tutorial and guide content",
          "Run end-to-end scenario: brief → generate → edit → approve → deliver",
          "Test with various creative requests and styles",
          "Prepare pitch: how AI accelerates visual content creation",
          "Final presentations — live visual design demo",
          "Peer feedback: creativity and visual quality",
          "Reflection: artist vs. AI — future of visual design work"
        ]
      }
    ]
  },
  {
    id: 15,
    title: "Public Policy & Social Impact",
    icon: "🌍",
    finalProject: "AI-Powered Social Impact Analytics Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — POLICY + AI FOR GOOD",
        days: [
          "How AI can address social and environmental challenges",
          "Policy fundamentals: stakeholders, evidence, implementation, evaluation",
          "Set up stack with impact measurement in mind",
          "Build your first impact AI: input policy problem → generate research summary",
          "Explore social indicators and measurement frameworks",
          "Design an impact project (education, health, environment, poverty, inequality)",
          "Research organizations working on your chosen issue",
          "Define your project vision and desired outcomes",
          "Present your social impact focus to the class"
        ]
      },
      {
        week: 2,
        title: "BUILD — DATA COLLECTION & IMPACT TRACKING",
        days: [
          "Create a beneficiary or program tracking system in Webflow",
          "Set up data collection (surveys, check-ins, outcomes)",
          "Build Make automation: data entry → validate → store in Supabase",
          "Create automated impact reporting (participants served, outcomes achieved)",
          "Build beneficiary success tracking (before/after metrics)",
          "Add cost-benefit analysis calculations",
          "Create program evaluation forms and results dashboards",
          "Build automated email updates for stakeholders",
          "Test data collection and reporting workflows"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — ANALYSIS & ADVOCACY",
        days: [
          "Build data analysis tools to understand impact patterns",
          "Create an evidence summary generator (literature review powered by AI)",
          "Add predictive modeling (forecast program outcomes and impact scale)",
          "Build a policy recommendation generator (input problem → suggest solutions)",
          "Create compelling impact visualizations and infographics",
          "Add stakeholder communication tools (tailor message by audience)",
          "Build funding case generator (demonstrate impact for donors)",
          "Create a roadmap tool (plan expansion and scale of impact)",
          "Integrate all impact tools into one platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — IMPACT PLATFORM & ADVOCACY PITCH",
        days: [
          "Polish your impact platform — inspire action and funding",
          "Create compelling impact stories and case studies",
          "Build comprehensive evaluation and lessons learned documentation",
          "Run full program scenario: recruit → serve → measure → report impact",
          "Validate impact claims with rigorous data analysis",
          "Prepare pitch: what is the social/environmental impact and scale?",
          "Final presentations — impact platform and results",
          "Peer discussion: measuring social impact, avoiding unintended consequences",
          "Reflection: using technology for human flourishing"
        ]
      }
    ]
  },
  {
    id: 16,
    title: "Renewable Energy & Sustainability",
    icon: "⚡",
    finalProject: "AI-Powered Sustainability Analytics & Optimization Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — SUSTAINABILITY + AI SCIENCE",
        days: [
          "Climate and sustainability fundamentals: carbon, energy, circular economy",
          "How AI optimizes energy and reduces environmental impact",
          "Set up stack for sustainability data and tracking",
          "Build your first sustainability AI: input energy usage → get reduction recommendations",
          "Learn about carbon accounting and measurement methodologies",
          "Design a sustainability project (energy efficiency, renewable, waste, water)",
          "Explore sustainability standards and frameworks",
          "Define your project scope and environmental goals",
          "Present your sustainability vision"
        ]
      },
      {
        week: 2,
        title: "BUILD — MONITORING & OPTIMIZATION",
        days: [
          "Create a sustainability data intake system in Webflow",
          "Set up energy, water, and waste tracking in Supabase",
          "Build Make automation: meter reading → calculations → progress tracking",
          "Create a carbon footprint calculator (scope 1, 2, 3 emissions)",
          "Build energy consumption analysis and trend reporting",
          "Add sustainability goal tracking and progress visualization",
          "Create cost savings analysis (show financial benefit of efficiency)",
          "Build automated recommendations for efficiency improvements",
          "Test monitoring and optimization workflows"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — FORECASTING & STRATEGY",
        days: [
          "Build energy usage forecasting (predict future consumption)",
          "Create renewable energy viability analysis (solar, wind, geothermal for location)",
          "Add supply chain emissions mapping and analysis",
          "Build a circular economy opportunity finder",
          "Create waste reduction opportunity analyzer",
          "Add water conservation recommendations and tracking",
          "Build ESG (Environmental, Social, Governance) reporting system",
          "Create sustainability strategy recommendations powered by AI",
          "Integrate all sustainability tools into comprehensive platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — SUSTAINABILITY PLATFORM & IMPACT PITCH",
        days: [
          "Polish your sustainability dashboard and reporting",
          "Create compelling sustainability impact stories",
          "Build comprehensive sustainability roadmap and strategy documentation",
          "Run full scenario: baseline → implement changes → measure impact",
          "Calculate and validate environmental and financial benefits",
          "Prepare pitch: environmental impact and business case for sustainability",
          "Final presentations — sustainability platform and commitments",
          "Peer discussion: greenwashing vs. genuine sustainability impact",
          "Reflection: technology and personal sustainability responsibility"
        ]
      }
    ]
  },
  {
    id: 17,
    title: "Education Technology (EdTech)",
    icon: "📚",
    finalProject: "AI-Powered Adaptive Learning Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — LEARNING SCIENCE + AI TUTORING",
        days: [
          "Learning science: pedagogy, assessment, personalization, engagement",
          "How AI personalizes education (adaptive content, tutoring, assessment feedback)",
          "Set up EdTech stack with learning management in mind",
          "Build your first EdTech AI: input student goal → generate personalized learning path",
          "Learn about learning objectives and competency frameworks",
          "Design a course or learning program structure",
          "Explore different content formats and delivery methods",
          "Define your EdTech project (K-12, higher ed, skills training, corporate learning)",
          "Present your educational vision"
        ]
      },
      {
        week: 2,
        title: "BUILD — COURSE CONTENT & ADAPTIVE LEARNING",
        days: [
          "Create course structure in Webflow (units, lessons, resources)",
          "Build interactive lesson content (videos, quizzes, exercises)",
          "Create a student assessment system (track understanding and mastery)",
          "Build Make automation: student submission → AI grades + provides feedback",
          "Create an adaptive difficulty system (harder/easier based on performance)",
          "Build a personal AI tutor (students ask questions → AI explains concepts)",
          "Add spaced repetition reminder system (optimal review timing)",
          "Create learning progress dashboard for students",
          "Test learning workflow end-to-end"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — PERSONALIZATION & ANALYTICS",
        days: [
          "Build learning style assessment and personalization",
          "Create a skill gap analyzer (where does each student need help?)",
          "Add peer recommendation system (connect students with similar goals)",
          "Build a performance prediction model (identify at-risk students early)",
          "Create a learning resource recommender (suggest next best content)",
          "Add real-time intervention suggestions for teachers",
          "Build student analytics dashboard (progress, engagement, mastery trends)",
          "Create parent/guardian communication and reporting tools",
          "Integrate personalization across all learning components"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — FULL EDTECH PLATFORM & IMPACT PITCH",
        days: [
          "Polish your learning platform — engaging, intuitive interface",
          "Create comprehensive teacher guides and curriculum materials",
          "Build administrative and reporting features for institutions",
          "Run full student journey: enroll → learn → practice → assess → progress",
          "Validate learning outcomes with real student cohort if possible",
          "Prepare pitch: learning outcomes, student satisfaction, time savings",
          "Final presentations — EdTech platform and success stories",
          "Peer discussion: AI in education, preserving human connection",
          "Reflection: transforming education through AI"
        ]
      }
    ]
  },
  {
    id: 18,
    title: "Healthcare & MedTech",
    icon: "🏥",
    finalProject: "AI-Assisted Patient Care & Health Management Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — HEALTHCARE + AI DIAGNOSTICS",
        days: [
          "Healthcare fundamentals: patient data, treatments, outcomes, compliance",
          "How AI assists healthcare (diagnostics, treatment planning, monitoring)",
          "Set up MedTech stack with HIPAA considerations in mind",
          "Build your first health AI: input symptoms → provide information and next steps",
          "Learn about medical data structures and health standards",
          "Design a health tech project (patient monitoring, diagnosis support, wellness)",
          "Explore health data and medical knowledge sources",
          "Define your project scope and healthcare focus",
          "Present your health tech vision"
        ]
      },
      {
        week: 2,
        title: "BUILD — PATIENT DATA & MONITORING",
        days: [
          "Create a patient intake form in Webflow (medical history, current conditions)",
          "Set up secure patient data storage in Supabase with encryption",
          "Build Make automation: patient data → AI generates health summary + recommendations",
          "Create a vital signs tracking system (blood pressure, glucose, weight, etc.)",
          "Add medication management and interaction checker",
          "Build appointment scheduling and reminder system",
          "Create patient education materials generator (condition → explanation)",
          "Add health record viewing for patients (transparent access to data)",
          "Test patient data flows with privacy compliance"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — ANALYSIS & CLINICAL DECISION SUPPORT",
        days: [
          "Build clinical decision support (input symptoms/tests → AI suggests differentials)",
          "Create a treatment plan generator (evidence-based recommendations)",
          "Add drug-disease interaction checker",
          "Build a health outcome predictor (forecast patient trajectory)",
          "Create a preventive care recommendation engine",
          "Add lab result interpretation and explanation",
          "Build a health risk score and stratification system",
          "Create a wellness plan generator (exercise, nutrition, medication adherence)",
          "Integrate all clinical tools into unified care platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — HEALTHCARE PLATFORM & IMPACT PITCH",
        days: [
          "Polish your healthcare platform — secure, compliant, patient-centered",
          "Create comprehensive documentation and training for clinicians",
          "Build reporting and population health analytics",
          "Run full patient journey: intake → assess → plan → monitor → outcome",
          "Validate clinical accuracy and decision support quality",
          "Prepare pitch: improved outcomes, time savings, cost reductions, patient satisfaction",
          "Final presentations — MedTech platform demo",
          "Peer discussion: AI in healthcare, preserving doctor judgment, ethics",
          "Reflection: technology improving human health"
        ]
      }
    ]
  },
  {
    id: 19,
    title: "Legal Tech & Contract Intelligence",
    icon: "⚖️",
    finalProject: "AI Legal Document Analysis & Contract Management Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — LAW + AI CONTRACT ANALYSIS",
        days: [
          "Legal fundamentals: contracts, risk, compliance, dispute resolution",
          "How AI accelerates legal work: document review, due diligence, drafting",
          "Set up LegalTech stack",
          "Build your first legal AI: input contract → flag key terms and risks",
          "Learn about contract structures and common clauses",
          "Design a legal tech project (contract review, compliance, document generation)",
          "Explore legal templates and document libraries",
          "Define your legal project scope and focus area",
          "Present your legal tech vision"
        ]
      },
      {
        week: 2,
        title: "BUILD — DOCUMENT ANALYSIS & FLAGGING",
        days: [
          "Create a contract upload system in Webflow",
          "Build Make automation: upload → AI analyzes → extracts key terms",
          "Create a contract summary generator (1-page overview of any contract)",
          "Build a risk flagging system (highlight unusual or unfavorable terms)",
          "Create an obligation extractor (what does each party owe?)",
          "Add deadline and renewal date tracking",
          "Build a term comparison tool (compare contracts side-by-side)",
          "Create a red-flag library (suspicious clauses to watch for)",
          "Test document analysis with various contract types"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — DUE DILIGENCE & AUTOMATION",
        days: [
          "Build a due diligence checklist generator (what to review for this deal?)",
          "Create a legal compliance checker (is this contract compliant with regulations?)",
          "Add a liability estimator (quantify legal risk exposure)",
          "Build a contract template generator (auto-draft standard documents)",
          "Create a negotiation advisor (common negotiation points and tactics)",
          "Add approval workflow and e-signature integration",
          "Build legal contract database and search functionality",
          "Create a legal expense tracker and billing system",
          "Integrate all legal tools into comprehensive platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — LEGAL TECH PLATFORM & IMPACT PITCH",
        days: [
          "Polish your legal platform — professional, secure, lawyer-approved",
          "Create comprehensive user guides for lawyers and business users",
          "Build reporting and deal analytics",
          "Run full contract lifecycle: negotiate → review → analyze → execute → monitor",
          "Validate accuracy of contract analysis and risk flagging",
          "Prepare pitch: legal risk reduction, time savings, efficiency gains",
          "Final presentations — LegalTech platform demo",
          "Peer discussion: AI in law, lawyer judgment vs. AI, professional responsibility",
          "Reflection: future of legal work with AI"
        ]
      }
    ]
  },
  {
    id: 20,
    title: "Real Estate & PropTech",
    icon: "🏠",
    finalProject: "AI Property Intelligence & Investment Analytics Platform",
    tools: ["Webflow", "Make", "Firebase", "OpenAI", "Windsurf", "Resend", "Stability AI", "Supabase"],
    weeks: [
      {
        week: 1,
        title: "FOUNDATIONS — REAL ESTATE + AI VALUATION",
        days: [
          "Real estate fundamentals: valuation, investment metrics, market dynamics",
          "How AI predicts property values and investment returns",
          "Set up PropTech stack with location and market data",
          "Build your first real estate AI: input property → estimate value and ROI",
          "Learn about comparable sales analysis and valuation methods",
          "Design a property tech project (valuation, investment, management, transactions)",
          "Explore real estate market data and trends",
          "Define your PropTech focus and geography",
          "Present your real estate tech vision"
        ]
      },
      {
        week: 2,
        title: "BUILD — PROPERTY ANALYSIS & VALUATION",
        days: [
          "Create a property intake form in Webflow (location, features, condition, etc.)",
          "Set up property database in Supabase with comparative data",
          "Build Make automation: new property → AI analyzes → generates valuation report",
          "Create a comparable properties finder (similar properties recently sold)",
          "Build a property value estimate with confidence interval",
          "Add neighborhood analysis (schools, transit, amenities, trends)",
          "Create an investment calculator (CAP rate, cash-on-cash, ROI)",
          "Build mortgage and financing scenario analyzer",
          "Test valuation accuracy with known recent sales"
        ]
      },
      {
        week: 3,
        title: "DEEPEN — MARKET INTELLIGENCE & PORTFOLIO MANAGEMENT",
        days: [
          "Build market trend analyzer (where is the market heating up?)",
          "Create a property investment score (rank properties by investment potential)",
          "Add a portfolio tracker (aggregate performance across multiple properties)",
          "Build a rent/income projector (forecast property cash flow)",
          "Create a tenant risk assessment tool",
          "Build maintenance need predictor (when will major systems fail?)",
          "Add market comparison tool (your properties vs. neighborhood/market)",
          "Create opportunity alerts (good deals matching your criteria)",
          "Integrate all real estate tools into comprehensive platform"
        ]
      },
      {
        week: 4,
        title: "LAUNCH — PROPERTY PLATFORM & INVESTMENT PITCH",
        days: [
          "Polish your real estate platform — clean, data-rich interface",
          "Create comprehensive market analysis and opportunity summaries",
          "Build reporting for investors and stakeholders",
          "Run full investment scenario: search → analyze → evaluate → acquire → manage → exit",
          "Validate valuation accuracy against actual sales data",
          "Prepare pitch: investment opportunities and expected returns",
          "Final presentations — PropTech platform and property portfolio demo",
          "Peer feedback: investment quality and market analysis",
          "Reflection: what property type, what market, what you'd build next"
        ]
      }
    ]
  },
];

const MentorDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mentorProfile, setMentorProfile] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [selectedCurriculum, setSelectedCurriculum] = useState<typeof curricula[0] | null>(null);
  const [expandedCurricula, setExpandedCurricula] = useState(false);
  const [expandedProfile, setExpandedProfile] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentMenteesPage, setCurrentMenteesPage] = useState(1);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set());

  const coursesPerPage = 4;
  const totalPages = Math.ceil(curricula.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;
  const currentCourses = curricula.slice(startIndex, endIndex);

  const menteesPerPage = 6;
  const menteesTotalPages = Math.ceil(students.length / menteesPerPage);
  const menteesStartIndex = (currentMenteesPage - 1) * menteesPerPage;
  const menteesEndIndex = menteesStartIndex + menteesPerPage;
  const currentMentees = students.slice(menteesStartIndex, menteesEndIndex);

  useEffect(() => {
    if (user === null) {
      // Only redirect if explicitly null (not loading)
      navigate("/signin");
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchMentorData = async () => {
      try {
        setLoadingProfile(true);
        const profileResponse = await apiFetch("/api/mentors/mentor-profile");
        if (profileResponse.ok) {
          const profileData = await profileResponse.json();
          setMentorProfile(profileData);
          console.log("[Mentor Dashboard] Fetched profile:", profileData);
        } else {
          console.warn("[Mentor Dashboard] Failed to fetch profile:", profileResponse.status);
        }
      } catch (error) {
        console.error("[Mentor Dashboard] Error fetching profile:", error);
      } finally {
        setLoadingProfile(false);
      }
    };

    const fetchTrainees = async () => {
      setLoadingStudents(true);
      try {
        const response = await apiFetch("/api/mentors/my-trainees");
        if (response.ok) {
          const data = await response.json();
          // Handle different response formats
          const studentList = Array.isArray(data) ? data : (data?.items || data?.data || data?.trainees || []);
          setStudents(studentList);
          console.log("[Mentor Dashboard] Fetched trainees:", studentList);
        } else {
          console.warn("[Mentor Dashboard] Failed to fetch trainees:", response.status);
          setStudents([]);
        }
      } catch (error) {
        console.error("[Mentor Dashboard] Error fetching trainees:", error);
        setStudents([]);
      } finally {
        setLoadingStudents(false);
      }
    };

    if (user) {
      fetchMentorData();
      fetchTrainees();
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-white font-poppins text-slate-900">
      {/* Prominent Header */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-logo-gold bg-blue-950 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-2 sm:px-4 h-16 sm:h-20 flex items-center justify-between relative z-10">
          <h1 className="text-lg sm:text-2xl font-bold text-white font-poppins">Mentor Dashboard</h1>
          <div className="flex gap-2 sm:gap-3">
            <Button
              asChild
              className="text-white bg-blue-900/50 hover:bg-logo-gold hover:text-black"
            >
              <Link to="/home">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>
            <Button
              onClick={handleLogout}
              className="text-white bg-blue-900/50 hover:bg-logo-gold hover:text-black"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 sm:p-8">
      <div className="flex flex-col items-center mb-12">
        <p className="text-base text-slate-900 font-semibold font-poppins">{mentorProfile?.fullName || mentorProfile?.name || user?.name || user?.email}</p>
        <Button
          onClick={() => setExpandedProfile(!expandedProfile)}
          variant="outline"
          className="gap-2 font-poppins mt-3"
        >
          Profile
        </Button>
      </div>

      {/* Mentor Profile Card - Centered Modal */}
      {mentorProfile && expandedProfile && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <Card className="rounded-xl shadow-lg border-2 border-slate-400 w-80 max-w-[90vw]">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900 font-poppins">
                <User className="h-5 w-5 text-logo-blue" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <p className="text-xs text-slate-600 font-semibold font-poppins">Name</p>
                <p className="text-sm text-slate-900 font-poppins">{mentorProfile.fullName || mentorProfile.name || "N/A"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-600 font-semibold font-poppins">Email</p>
                <p className="text-sm text-slate-900 font-poppins">{mentorProfile.email || "N/A"}</p>
              </div>
              {mentorProfile.phoneNumber && (
                <div className="space-y-1">
                  <p className="text-xs text-slate-600 font-semibold font-poppins">Phone</p>
                  <p className="text-sm text-slate-900 font-poppins">{mentorProfile.phoneNumber}</p>
                </div>
              )}
              <Button
                onClick={() => setExpandedProfile(false)}
                className="w-full bg-logo-blue hover:bg-logo-blue/90 text-white font-semibold text-sm mt-3"
              >
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Curriculums Section */}
      {expandedCurricula && (
        <div className="mb-12">
          <button
            onClick={() => setExpandedCurricula(false)}
            className="mb-4 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors font-poppins text-sm"
          >
            ← Back
          </button>
          <div className="mb-8 text-center">
            <h2 className="text-xl font-bold text-slate-900 mb-2 font-poppins">AI Builder Curricula</h2>
            <p className="text-base text-slate-600 font-poppins">20 specialized 4-week programs to teach students</p>
          </div>

          {/* Curricula Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-5 mb-10">
            {currentCourses.map((curriculum) => (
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
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900 font-poppins">
              <BookOpen className="h-5 w-5 text-logo-blue" />
              Curriculums
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-600 mb-4 font-poppins">Access your curriculums</p>
            <button
              type="button"
              onClick={() => setExpandedCurricula(!expandedCurricula)}
              className="w-full bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm font-poppins cursor-pointer"
            >
              View Curriculums
            </button>
          </CardContent>
        </Card>

        <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900 font-poppins">
              <Calendar className="h-5 w-5 text-logo-blue" />
              Meeting Link
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-600 mb-4 font-poppins">Join your meeting</p>
            {mentorProfile?.meetingLink ? (
              <a
                href={mentorProfile.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm font-poppins"
              >
                Open Meeting
              </a>
            ) : (
              <button
                disabled
                className="inline-block w-full text-center bg-slate-300 text-slate-600 font-semibold py-2 px-4 rounded-lg transition-colors text-sm font-poppins cursor-not-allowed"
              >
                Meeting Link Not Set
              </button>
            )}
          </CardContent>
        </Card>

        {mentorProfile?.classLink && (
          <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900 font-poppins">
                <BookOpen className="h-5 w-5 text-logo-blue" />
                Class Link
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-600 mb-4 font-poppins">Access your class</p>
              <a
                href={mentorProfile.classLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm font-poppins"
              >
                Open Class
              </a>
            </CardContent>
          </Card>
        )}

        {mentorProfile?.projectsLink && (
          <Card className="rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-bold text-slate-900 font-poppins">
                <BookOpen className="h-5 w-5 text-logo-blue" />
                Projects Link
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-600 mb-4 font-poppins">Access your projects</p>
              <a
                href={mentorProfile.projectsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full text-center bg-logo-gold hover:bg-logo-blue text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm font-poppins"
              >
                Open Projects
              </a>
            </CardContent>
          </Card>
        )}
      </div>

      {/* My Mentees Section */}
      <div className="mb-6">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-slate-900 mb-2 font-poppins">My Mentees</h2>
          <p className="text-sm text-slate-600 font-poppins">Students assigned to you</p>
        </div>

        {loadingStudents ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 text-logo-blue animate-spin" />
          </div>
        ) : students.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-4">
              {currentMentees.map((mentee) => (
                <div
                  key={mentee.userId}
                  className="rounded-lg shadow-sm hover:shadow-lg hover:scale-105 transition-all border border-logo-gold/30 bg-gradient-to-br from-logo-blue/5 via-white to-logo-gold/5 aspect-square flex flex-col items-center justify-center p-6 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-logo-blue to-logo-gold"></div>

                  <div className="text-center flex flex-col items-center justify-center h-full gap-2">
                    <div className="relative">
                      <div className="absolute inset-0 bg-logo-gold/10 rounded-full blur-md"></div>
                      <Users className="h-8 w-8 text-logo-gold relative" />
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-xs font-bold text-logo-blue font-poppins mb-1.5">
                        {mentee.fullName}
                      </h3>

                      <div className="space-y-1.5 text-xs">
                        <div>
                          <p className="text-[10px] text-slate-500 font-semibold font-poppins uppercase tracking-tight mb-0.5">Email</p>
                          <p className="text-slate-700 font-medium font-poppins break-all text-[11px]">{mentee.email}</p>
                        </div>

                        {mentee.phoneNumber && (
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold font-poppins uppercase tracking-tight mb-0.5">Phone</p>
                            <p className="text-slate-700 font-medium font-poppins text-[11px]">{mentee.phoneNumber}</p>
                          </div>
                        )}

                        {mentee.assignedOn && (
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold font-poppins uppercase tracking-tight mb-0.5">Date Assigned</p>
                            <p className="text-logo-gold font-bold font-poppins text-[11px]">
                              {new Date(mentee.assignedOn).toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 mt-4">
              <button
                onClick={() => setCurrentMenteesPage(Math.max(1, currentMenteesPage - 1))}
                disabled={currentMenteesPage === 1}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-poppins text-sm"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: menteesTotalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentMenteesPage(page)}
                    className={`w-10 h-10 rounded-lg font-semibold transition-colors font-poppins text-sm ${
                      currentMenteesPage === page
                        ? "bg-logo-gold text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentMenteesPage(Math.min(menteesTotalPages, currentMenteesPage + 1))}
                disabled={currentMenteesPage === menteesTotalPages}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-poppins text-sm"
              >
                Next →
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
            <Users className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-poppins">No mentees assigned yet</p>
          </div>
        )}
      </div>

      {/* Curriculum Details Modal */}
      {selectedCurriculum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-20 flex items-center justify-center bg-gradient-to-r from-logo-blue to-logo-gold p-6 relative">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white font-poppins">{selectedCurriculum.title}</h2>
                <p className="text-white/90 text-sm font-poppins">1 Month (4 Weeks)</p>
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
                <h3 className="text-lg font-bold text-logo-blue mb-3 font-poppins">Final Project</h3>
                <p className="text-slate-700 text-base font-poppins leading-relaxed">{selectedCurriculum.finalProject}</p>
              </div>

              {/* Tools */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-logo-blue mb-4 font-poppins">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {selectedCurriculum.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-full bg-logo-blue/10 text-logo-blue text-xs font-semibold border border-logo-blue/30 font-poppins"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weeks */}
              <div>
                <h3 className="text-sm font-bold text-logo-blue mb-5 font-poppins">Detailed Curriculum</h3>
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
    </div>
  );
};

export default MentorDashboard;
