export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Daschclicks
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            Technical Documentation & Architecture Overview
          </p>
          <div className="inline-flex items-center px-6 py-3 bg-white dark:bg-slate-800 rounded-full shadow-lg border">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Tech Stack: React 19 • TypeScript • MUI • Redux Toolkit •
              Express.js • Lerna
            </span>
          </div>
        </header>

        {/* Quick Overview Video */}
        <section className="mb-12 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            Quick Overview of Software
          </h2>
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 rounded-lg overflow-hidden shadow-inner">
              <video
                className="w-full h-full object-cover"
                controls
                poster="/video.png"
              >
                <source src="/video.webm" type="video/webm" />
                <source src="/video.mp4" type="video/mp4" />
                <track
                  kind="captions"
                  src="/path-to-captions.vtt"
                  srcLang="en"
                  label="English"
                />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
              Watch a comprehensive walkthrough of Daschclicks features and
              architecture
            </p>

            {/* Download PDF Button */}
            <div className="flex justify-center mt-6">
              <a
                href="/project-overview.pdf"
                download="Daschclicks-Complete-Documentation.pdf"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Complete Documentation (PDF)
              </a>
            </div>
            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
              Please download the complete information for offline reference
            </p>
          </div>
        </section>

        {/* Overview Section */}
        <section className="mb-12 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            Overview
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Daschclicks is a comprehensive dashboard analytics platform built
            with modern web technologies. The platform serves multiple user
            roles (admins, managers, and users) with real-time data
            visualization, complex metric calculations, and seamless third-party
            integrations.
          </p>
        </section>

        {/* Project Outcomes Grid */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
            Project Outcomes
          </h2>

          {/* Performance Metrics */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
              Performance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                  65 → 92
                </div>
                <div className="text-sm text-green-700 dark:text-green-300">
                  Lighthouse Score
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  -40%
                </div>
                <div className="text-sm text-blue-700 dark:text-blue-300">
                  Bundle Size
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  -60%
                </div>
                <div className="text-sm text-purple-700 dark:text-purple-300">
                  API Calls
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                  4.5s → 1.8s
                </div>
                <div className="text-sm text-orange-700 dark:text-orange-300">
                  Page Load
                </div>
              </div>
            </div>
          </div>

          {/* Code Quality Metrics */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
              Code Quality
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  &gt;80%
                </div>
                <div className="text-sm text-indigo-700 dark:text-indigo-300">
                  Test Coverage
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                  100%
                </div>
                <div className="text-sm text-cyan-700 dark:text-cyan-300">
                  TypeScript
                </div>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-2">
                  -40%
                </div>
                <div className="text-sm text-pink-700 dark:text-pink-300">
                  Production Bugs
                </div>
              </div>
            </div>
          </div>

          {/* Team Productivity Metrics */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">
              Team Productivity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                  2w → 3d
                </div>
                <div className="text-sm text-emerald-700 dark:text-emerald-300">
                  Onboarding
                </div>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                  +30%
                </div>
                <div className="text-sm text-amber-700 dark:text-amber-300">
                  Development Speed
                </div>
              </div>
              <div className="bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-900/20 dark:to-rose-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-2">
                  -25%
                </div>
                <div className="text-sm text-rose-700 dark:text-rose-300">
                  Code Review Time
                </div>
              </div>
              <div className="bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-900/20 dark:to-violet-800/20 p-6 rounded-xl">
                <div className="text-2xl font-bold text-violet-600 dark:text-violet-400 mb-2">
                  Weekly → Daily
                </div>
                <div className="text-sm text-violet-700 dark:text-violet-300">
                  Deployment
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture & Key Technologies */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Architecture & Key Technologies
          </h2>

          {/* 1. Frontend Foundation */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🚀 Frontend Foundation
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  React Evolution (17 → 18 → 19)
                </h4>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg space-y-2">
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-sm bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full">
                      Current Version
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">
                      React 19
                    </span>
                  </div>
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-sm bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-3 py-1 rounded-full">
                      Migration
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">
                      Gradual using monorepo structure
                    </span>
                  </div>
                  <div className="mt-3 text-gray-600 dark:text-gray-300 space-y-1 text-sm">
                    <div>
                      <strong>Key Benefits:</strong>
                    </div>
                    <div>
                      ✓ Improved rendering performance with automatic batching
                    </div>
                    <div>✓ Reduced bundle size with new JSX transform</div>
                    <div>✓ Better concurrent features and error messages</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  MUI-Based Design System
                </h4>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">
                    <strong>Architecture:</strong> Recursive atomic folder
                    structure
                  </p>
                  <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                    <div>components/</div>
                    <div>├── atoms/ # Button, Input, Icon</div>
                    <div>├── molecules/ # SearchBar, FormField</div>
                    <div>├── organisms/ # Header, DataTable, Modal</div>
                    <div>└── templates/ # Page-level layouts</div>
                  </div>
                  <ul className="text-gray-600 dark:text-gray-300 space-y-1 mt-3 text-sm">
                    <li>• Custom theme with styled-components</li>
                    <li>• Dark/Light theme support</li>
                    <li>• Consistent UI/UX across all modules</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  SAAS Architecture
                </h4>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-3 py-1 rounded-full text-sm">
                    Multi-tenant application
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-3 py-1 rounded-full text-sm">
                    Account hierarchy support
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 px-3 py-1 rounded-full text-sm">
                    SSO capability
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Backend for Frontend */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ⚡ Backend for Frontend (BFF)
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-700 dark:text-red-300 mb-2 text-sm">
                    Problem
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>• Sensitive API keys exposed</li>
                    <li>• Complex data manipulation needed</li>
                    <li>• Tight backend coupling</li>
                  </ul>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2 text-sm">
                    Solution
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Express.js-based BFF Layer
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2 text-sm">
                    Outcome
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>✓ Enhanced security</li>
                    <li>✓ 40% fewer API calls</li>
                    <li>✓ Better error handling</li>
                    <li>✓ Microfrontend ready</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Structure
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>bff-server/</div>
                  <div>├── routes/ # Dashboard, analytics endpoints</div>
                  <div>├── middleware/ # Auth, rate limiting</div>
                  <div>└── services/ # Data transformation, caching</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Key Features
                </h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>• API aggregation (combines multiple backend calls)</div>
                  <div>• Data transformation for frontend consumption</div>
                  <div>
                    • Security layer (hides endpoints, manages API keys)
                  </div>
                  <div>• Prepared for microfrontend architecture</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Monorepo with Lerna */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              📦 Monorepo with Lerna
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-amber-700 dark:text-amber-300 mb-2">
                    Problem
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>
                      • Multiple repos (core-app, chat-app, inventory-app)
                    </li>
                    <li>• Version mismatches</li>
                    <li>• Design inconsistency</li>
                  </ul>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                    Outcome
                  </h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>✓ 30% faster development</li>
                    <li>✓ Synchronized React migration</li>
                    <li>✓ Single source of truth</li>
                    <li>✓ Faster onboarding</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Structure
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>packages/</div>
                  <div>├── web-app/ # Main dashboard</div>
                  <div>├── chat-module/ # Real-time chat</div>
                  <div>├── inventory-module/ # Inventory management</div>
                  <div>├── ui-components/ # Shared design system</div>
                  <div>├── utils/ # Common utilities</div>
                  <div>├── api-client/ # Shared API SDK</div>
                  <div>└── types/ # TypeScript definitions</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Configuration
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>&#123;</div>
                  <div> "version": "independent",</div>
                  <div> "useWorkspaces": true,</div>
                  <div> "packages": ["packages/*"]</div>
                  <div>&#125;</div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Microfrontend */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🔮 Microfrontend (POC Stage)
            </h3>

            <div className="space-y-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                <p className="text-gray-700 dark:text-gray-200 font-semibold mb-2">
                  Objective: Independent development and deployment by different
                  teams
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>POC Setup:</strong> React 19 + Vite + Module
                  Federation
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Architecture
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>
                    ├── shell-app/ # Host (layouts, navigation, routing)
                  </div>
                  <div>
                    └── feature-apps/ # Remotes (dashboard, analytics, reports)
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Key Implementation
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>{`// Shell app`}</div>
                  <div>remotes: &#123;</div>
                  <div>
                    {" "}
                    dashboard: 'http://localhost:5001/assets/remoteEntry.js',
                  </div>
                  <div>
                    {" "}
                    analytics: 'http://localhost:5002/assets/remoteEntry.js'
                  </div>
                  <div>&#125;</div>
                  <div className="mt-2">{`// Feature app`}</div>
                  <div>exposes: &#123;</div>
                  <div> './Dashboard': './src/pages/Dashboard'</div>
                  <div>&#125;</div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h5 className="font-semibold text-gray-700 dark:text-gray-200 text-sm mb-1">
                    State Management
                  </h5>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Redux Toolkit shared via shell
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h5 className="font-semibold text-gray-700 dark:text-gray-200 text-sm mb-1">
                    Authentication
                  </h5>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Token management moved to BFF
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h5 className="font-semibold text-gray-700 dark:text-gray-200 text-sm mb-1">
                    Challenges
                  </h5>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Token, state sharing, library compatibility
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-700 dark:text-yellow-300 mb-2">
                  Status
                </h4>
                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <div>✓ POC successful with independent deployment</div>
                  <div>
                    ✓ Team ownership established (6 developers, 6
                    microfrontends)
                  </div>
                  <div>⏸️ On hold due to feature priorities</div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Authentication System */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🔐 Authentication System
            </h3>

            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Evolution
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 px-2 py-1 rounded text-xs font-semibold">
                      v1
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">
                      JWT in localStorage → SDK validates ❌ (XSS vulnerable)
                    </span>
                  </div>
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded text-xs font-semibold">
                      v2
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">
                      JWT in HttpOnly cookies → BFF validates ✓ (Secure)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                    Current Implementation
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>{`// HttpOnly cookie`}</div>
                    <div>res.cookie("auth_token", jwtToken, &#123;</div>
                    <div> httpOnly: true,</div>
                    <div> secure: process.env.NODE_ENV === "production",</div>
                    <div> sameSite: "strict",</div>
                    <div>&#125;);</div>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                    JWT Payload
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>&#123;</div>
                    <div> "userId": "user_123",</div>
                    <div> "role": "admin",</div>
                    <div> "accounts": ["main_account"],</div>
                    <div> "subAccounts": [...],</div>
                    <div> "permissions": [...]</div>
                    <div>&#125;</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  <strong>SSO Support:</strong> Main account can access
                  sub-accounts without re-authentication
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                  Outcome
                </h4>
                <div className="grid md:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>✓ XSS vulnerability eliminated</div>
                  <div>✓ Microfrontend ready</div>
                  <div>✓ SSO support</div>
                </div>
              </div>
            </div>
          </div>

          {/* 6. RBAC */}
          <div className="mb-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white shadow-lg">
            <h3 className="text-2xl font-bold mb-4">
              🛡️ Role-Based Access Control (RBAC)
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Eliminated 100+ lines of nested if-else chaos with JSON-based RBAC
              and declarative permissions
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-3">Permission Schema</h4>
                <div className="bg-black/40 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>export const roles = &#123;</div>
                  <div> ADMIN: &#123;</div>
                  <div> permissions: ["user:create", "user:read",</div>
                  <div> "user:update", "user:delete"]</div>
                  <div> &#125;,</div>
                  <div> MANAGER: &#123;</div>
                  <div> permissions: ["user:read", "user:update"]</div>
                  <div> &#125;</div>
                  <div>&#125;</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-3">Usage Examples</h4>
                <div className="bg-black/40 p-3 rounded font-mono text-xs overflow-x-auto text-green-300">
                  <div>{`// Permission check`}</div>
                  <div>&lt;Can permission="user:delete"&gt;</div>
                  <div> &lt;DeleteButton /&gt;</div>
                  <div>&lt;/Can&gt;</div>
                  <div className="mt-2">{`// Role-based`}</div>
                  <div>&lt;Can role="admin"&gt;</div>
                  <div> &lt;AdminPanel /&gt;</div>
                  <div>&lt;/Can&gt;</div>
                  <div className="mt-2">{`// With fallback`}</div>
                  <div>&lt;Can permission="analytics:read"</div>
                  <div> fallback=&#123;&lt;UpgradePrompt /&gt;&#125;&gt;</div>
                  <div> &lt;AnalyticsChart /&gt;</div>
                  <div>&lt;/Can&gt;</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-3 text-sm">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded">
                ✓ 10x improved readability
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded">
                ✓ Consistent RBAC across app
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded">
                ✓ Easy role management
              </div>
            </div>
          </div>

          {/* 7. Data Visualization */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              📊 Data Visualization
            </h3>

            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Libraries: Highcharts, D3.js, TanStack Table + MUI
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                    <h5 className="font-semibold text-blue-700 dark:text-blue-300 mb-1 text-sm">
                      Highcharts
                    </h5>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Standard business charts, real-time updates
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                    <h5 className="font-semibold text-green-700 dark:text-green-300 mb-1 text-sm">
                      D3.js
                    </h5>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Custom complex visualizations, full control
                    </p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                    <h5 className="font-semibold text-purple-700 dark:text-purple-300 mb-1 text-sm">
                      TanStack Table
                    </h5>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Lightweight, better control than AG-Grid
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Features
                </h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>✓ Real-time updates via WebSocket</div>
                  <div>✓ Virtualization for 10,000+ rows</div>
                  <div>✓ Export to CSV, Excel, PDF</div>
                  <div>✓ Responsive design</div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                  Outcome
                </h4>
                <div className="grid md:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>✓ Handles 50,000+ data points smoothly</div>
                  <div>✓ 30s real-time refresh interval</div>
                  <div>✓ Minimal and performant solution</div>
                </div>
              </div>
            </div>
          </div>

          {/* 8. API Integration */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🔌 API Integration - SDK-Based Approach
            </h3>

            <div className="space-y-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
                  Why SDK?
                </h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>• Encapsulates complex API manipulation</div>
                  <div>• Abstracts business logic from components</div>
                  <div>• Single source of truth</div>
                  <div>• Easy to mock for testing</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  SDK Structure
                </h4>
                <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
                  <div>sdk/</div>
                  <div>├── auth/ # login, logout, refreshToken</div>
                  <div>├── dashboard/ # getMetrics, getCharts, exportData</div>
                  <div>├── users/ # CRUD operations</div>
                  <div>└── websocket/ # Real-time connections</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Example Implementation
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>{`// SDK function - complex logic hidden`}</div>
                  <div>export async function getDashboardMetrics() &#123;</div>
                  <div> const [metrics, historical] = await Promise.all([</div>
                  <div> axios.get("/api/metrics/current"),</div>
                  <div> axios.get("/api/metrics/historical")</div>
                  <div> ]);</div>
                  <div> return cleanDataForComponent;</div>
                  <div>&#125;</div>
                  <div className="mt-2">{`// Component - simple consumption`}</div>
                  <div>
                    const &#123; data &#125; = useQuery(["metrics"],
                    getDashboardMetrics);
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Features
                </h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>• REST API calls with Axios</div>
                  <div>• WebSocket for real-time data</div>
                  <div>• Centralized error handling</div>
                  <div>• Request/response interceptors</div>
                </div>
              </div>
            </div>
          </div>

          {/* 9. TypeScript Implementation */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              📘 TypeScript Implementation
            </h3>

            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                  Migration: JavaScript → TypeScript
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  <strong>Key Benefits:</strong> Compile-time error detection,
                  better IDE support, self-documenting code
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg">
                  <div className="text-xl font-bold text-green-600 dark:text-green-400 mb-1">
                    -40%
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300">
                    Production Bugs
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg">
                  <div className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                    Better
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-300">
                    Refactoring Confidence
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-lg">
                  <div className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                    -30%
                  </div>
                  <div className="text-sm text-orange-700 dark:text-orange-300">
                    Onboarding Time
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                    Strict Configuration
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>&#123;</div>
                    <div> "strict": true,</div>
                    <div> "noImplicitAny": true,</div>
                    <div> "noUnusedLocals": true</div>
                    <div>&#125;</div>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                    Generic Types
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>interface ApiResponse&lt;T&gt; &#123;</div>
                    <div> data: T;</div>
                    <div> status: number;</div>
                    <div>&#125;</div>
                    <div className="mt-2">
                      const users: ApiResponse&lt;User[]&gt;
                    </div>
                    <div> = await getUsers();</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  OOP for Error Boundaries
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>
                    export class ErrorBoundary extends Component&lt;Props,
                    State&gt; &#123;
                  </div>
                  <div>
                    {" "}
                    static getDerivedStateFromError(error: Error): State &#123;
                  </div>
                  <div> return &#123; hasError: true, error &#125;;</div>
                  <div> &#125;</div>
                  <div>&#125;</div>
                </div>
              </div>
            </div>
          </div>

          {/* 10. State Management */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🗃️ State Management - Three-Layer Approach
            </h3>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                  1. Local State
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  useState, useReducer
                </p>
                <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                  <div>• Component-specific state</div>
                  <div>• Form inputs</div>
                  <div>• UI toggles</div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                  2. Global State
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Redux Toolkit
                </p>
                <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                  <div>• Application-wide state</div>
                  <div>• User authentication</div>
                  <div>• Dashboard metrics</div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                  3. Context API
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  App-wide Settings
                </p>
                <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                  <div>• Theme management</div>
                  <div>• Language preferences</div>
                  <div>• Feature flags</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                Redux Toolkit Example
              </h4>
              <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                <div>const authSlice = createSlice(&#123;</div>
                <div> name: "auth",</div>
                <div> initialState,</div>
                <div> reducers: &#123;</div>
                <div>
                  {" "}
                  loginSuccess: (state, action) =&gt; &#123; /* ... */ &#125;,
                </div>
                <div> logout: (state) =&gt; &#123; /* ... */ &#125;,</div>
                <div> &#125;,</div>
                <div>&#125;);</div>
              </div>
            </div>

            <div className="mt-4 bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Decision Matrix
              </h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <div>• Single component → Local State</div>
                <div>• Multiple components + re-renders → Context</div>
                <div>• Multiple components + complex updates → Redux</div>
              </div>
            </div>
          </div>

          {/* 11. Routing Management */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🗺️ Routing Management
            </h3>

            <div className="space-y-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
                  React Router v5 - Flat Structure
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  <strong>Why Flat?</strong>
                </p>
                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <div>✓ Clear separation of public vs private routes</div>
                  <div>✓ Easy RBAC application</div>
                  <div>✓ Simpler to maintain</div>
                  <div>✓ Module-level sub-routes handled within modules</div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Example Structure
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>&lt;Routes&gt;</div>
                  <div> &#123;/* Public */&#125;</div>
                  <div>
                    {" "}
                    &lt;Route path="/login" element=&#123;&lt;Login /&gt;&#125;
                    /&gt;
                  </div>
                  <div className="mt-2">
                    {" "}
                    &#123;/* Private with permissions */&#125;
                  </div>
                  <div> &lt;Route path="/dashboard" element=&#123;</div>
                  <div>
                    {" "}
                    &lt;PrivateRoute&gt;&lt;Dashboard /&gt;&lt;/PrivateRoute&gt;
                  </div>
                  <div> &#125; /&gt;</div>
                  <div className="mt-2">
                    {" "}
                    &lt;Route path="/users" element=&#123;
                  </div>
                  <div>
                    {" "}
                    &lt;PrivateRoute requiredPermission="user:read"&gt;
                  </div>
                  <div> &lt;UsersPage /&gt;</div>
                  <div> &lt;/PrivateRoute&gt;</div>
                  <div> &#125; /&gt;</div>
                  <div>&lt;/Routes&gt;</div>
                </div>
              </div>
            </div>
          </div>

          {/* 12. Asset Optimization */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ⚡ Asset Optimization
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2 text-sm">
                    Build Optimization
                  </h4>
                  <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                    <div>• Minification with Terser</div>
                    <div>• Code splitting (vendor, mui, charts)</div>
                    <div>• Remove console.logs in production</div>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2 text-sm">
                    Image Optimization
                  </h4>
                  <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                    <div>• WebP format (30-50% smaller)</div>
                    <div>• PNG for transparent backgrounds</div>
                    <div>• SVG for logos only</div>
                    <div>• Lazy loading: &lt;img loading="lazy" /&gt;</div>
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2 text-sm">
                    Video vs Animations
                  </h4>
                  <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
                    <div>• 10x lighter than JS animations</div>
                    <div>• Better LCP score</div>
                    <div>• WebM format preferred</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Code Splitting Example
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>
                    const AnalyticsModule = lazy(() =&gt;
                    import("./modules/Analytics"));
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg">
                <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                  Performance Results
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>Lighthouse: 65 → 91</div>
                  <div>FCP: 2.1s → 0.9s</div>
                  <div>LCP: 4.5s → 1.8s</div>
                  <div>Bundle: -51%</div>
                </div>
              </div>
            </div>
          </div>

          {/* 13. Caching Strategy */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💾 Caching Strategy - Two-Layer Approach
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-3">
                    1. CDN Caching
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Wasabi + AWS S3
                  </p>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <div>• Product images, videos</div>
                    <div>• Large JSON files</div>
                    <div>• Cache-Control: 1 year for static assets</div>
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-3">
                    2. API Caching
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    React Query
                  </p>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <div>• Static data: 1 hour cache</div>
                    <div>• User data: 5 minutes cache</div>
                    <div>• Real-time metrics: 30 seconds cache</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  React Query Example
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>const &#123; data &#125; = useQuery(&#123;</div>
                  <div> queryKey: ["metrics"],</div>
                  <div> queryFn: getDashboardMetrics,</div>
                  <div> staleTime: 30000, // 30s for metrics</div>
                  <div> cacheTime: 300000, // 5 min</div>
                  <div>&#125;);</div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
                <p className="text-green-700 dark:text-green-300 font-semibold">
                  Outcome: 60% reduction in API calls
                </p>
              </div>
            </div>
          </div>

          {/* 14. Code Quality & Linting */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Code Quality & Linting
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                    ESLint + Airbnb Style Guide
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto mt-2">
                    <div>&#123;</div>
                    <div> "extends": ["airbnb", "airbnb-typescript"],</div>
                    <div> "rules": &#123;</div>
                    <div>
                      {" "}
                      "no-console": ["warn", &#123; "allow": ["warn", "error"]
                      &#125;]
                    </div>
                    <div> &#125;</div>
                    <div>&#125;</div>
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                    Husky Pre-commit Hooks
                  </h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1 mt-2">
                    <div>✓ ESLint validation</div>
                    <div>✓ TypeScript type checking</div>
                    <div>✓ Prettier formatting</div>
                    <div>✓ Test execution</div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
                <p className="text-green-700 dark:text-green-300 font-semibold">
                  Outcome: Consistent code style, reduced review time
                </p>
              </div>
            </div>
          </div>

          {/* 15. Build Analysis & Monitoring */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🔍 Build Analysis & Monitoring
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
                    1. Bundle Analyzer
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Identified large dependencies, optimized chunks
                  </p>
                </div>

                <div className="bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-cyan-700 dark:text-cyan-300 mb-2">
                    2. SonarQube
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Tracks code coverage (&gt;80%), code smells, security
                    vulnerabilities
                  </p>
                </div>

                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-pink-700 dark:text-pink-300 mb-2">
                    3. Pre-Deployment Script
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Custom script: size checks, tests, console warnings
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Pre-Deployment Script Example
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>
                    {`// Check bundle size, run tests, warn on console.logs`}
                  </div>
                  <div>if (buildSize &gt; MAX_SIZE) process.exit(1);</div>
                  <div>execSync("npm run test");</div>
                </div>
              </div>
            </div>
          </div>

          {/* 16. Security */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🔒 Security Implementation
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-700 dark:text-red-300 mb-2">
                    Security Measures
                  </h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <div>✓ JWT in HttpOnly cookies (not localStorage)</div>
                    <div>✓ CSRF protection with SameSite</div>
                    <div>✓ XSS protection with DOMPurify</div>
                    <div>✓ HTTPS enforcement</div>
                    <div>✓ Content Security Policy (CSP)</div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                    Sentry Integration
                  </h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1 mb-2">
                    <div>
                      <strong>Tracks:</strong>
                    </div>
                    <div>• Unhandled exceptions</div>
                    <div>• API errors</div>
                    <div>• Performance issues</div>
                    <div>• Session replays</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">
                  Sentry Configuration
                </h4>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                  <div>Sentry.init(&#123;</div>
                  <div> dsn: process.env.SENTRY_DSN,</div>
                  <div> tracesSampleRate: 0.1,</div>
                  <div>&#125;);</div>
                </div>
              </div>
            </div>
          </div>

          {/* 17. Testing Strategy */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              🧪 Testing Strategy
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-3">
                    Unit Testing
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Jest + React Testing Library
                  </p>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>it("renders and handles click", () =&gt; &#123;</div>
                    <div> const handleClick = jest.fn();</div>
                    <div>
                      {" "}
                      render(&lt;Button
                      onClick=&#123;handleClick&#125;&gt;Click&lt;/Button&gt;);
                    </div>
                    <div> fireEvent.click(screen.getByText("Click"));</div>
                    <div> expect(handleClick).toHaveBeenCalled();</div>
                    <div>&#125;);</div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-3">
                    E2E Testing
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Cypress
                  </p>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
                    <div>cy.visit("/login");</div>
                    <div>cy.get('[data-testid="email"]')</div>
                    <div> .type("user@example.com");</div>
                    <div>cy.get('[data-testid="login-button"]').click();</div>
                    <div>cy.url().should("include", "/dashboard");</div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-center">
                <p className="text-purple-700 dark:text-purple-300 font-semibold">
                  Coverage Target: &gt;80% for critical paths
                </p>
              </div>
            </div>
          </div>

          {/* 18. Accessibility */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ♿ Accessibility - WCAG 2.1 Level AA Compliant
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                    Key Implementations
                  </h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <div>
                      ✓ Semantic HTML (&lt;button&gt; not &lt;div onClick&gt;)
                    </div>
                    <div>✓ Alt text for all images</div>
                    <div>✓ Keyboard navigation support</div>
                    <div>✓ ARIA labels and roles</div>
                    <div>✓ Color contrast compliance (4.5:1)</div>
                    <div>✓ Focus indicators on interactive elements</div>
                    <div>✓ Screen reader support</div>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                    Testing
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto mb-2">
                    <div>{`// Automated accessibility testing`}</div>
                    <div>const results = await axe(container);</div>
                    <div>expect(results).toHaveNoViolations();</div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <strong>Lighthouse Accessibility Score:</strong> 85+
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 19. Code Review Process */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              👥 Code Review Process
            </h3>

            <div className="space-y-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-indigo-700 dark:text-indigo-300 mb-3">
                  PR Checklist
                </h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <div>☑ ESLint passes</div>
                  <div>☑ TypeScript types defined</div>
                  <div>☑ Unit tests added (&gt;80% coverage)</div>
                  <div>☑ Semantic HTML and accessibility checked</div>
                  <div>☑ Performance optimized</div>
                  <div>☑ Documentation updated</div>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                  GitHub Copilot + Developer Review
                </h4>
                <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <div>
                    1. Copilot runs automated review (style, bugs, suggestions)
                  </div>
                  <div>2. Developer reviews Copilot's feedback</div>
                  <div>3. Peer developer does final review</div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
                <p className="text-green-700 dark:text-green-300 font-semibold">
                  Benefit: Faster reviews, consistent quality
                </p>
              </div>
            </div>
          </div>

          {/* 20. Documentation */}
          <div className="mb-8 bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              📚 Documentation
            </h3>

            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                    Storybook
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Component documentation with interactive playground
                  </p>
                  <div className="bg-gray-900 text-green-400 p-2 rounded font-mono text-xs overflow-x-auto">
                    <div>export const Primary: Story = &#123;</div>
                    <div> args: &#123; children: "Button" &#125;</div>
                    <div>&#125;;</div>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                    Docusaurus
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Test cases and best practices documentation
                  </p>
                  <div className="bg-gray-900 text-green-400 p-2 rounded font-mono text-xs overflow-x-auto">
                    <div>docs/</div>
                    <div>├── testing/</div>
                    <div>├── components/</div>
                    <div>└── best-practices/</div>
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                    JSDoc
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Comments for complex functions
                  </p>
                  <div className="bg-gray-900 text-green-400 p-2 rounded font-mono text-xs overflow-x-auto">
                    <div>{`/**`}</div>
                    <div>{` * Calculates growth rate`}</div>
                    <div>{` * @returns Growth %`}</div>
                    <div>{` */`}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Table */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Technology Stack Summary
          </h2>
          <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-slate-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Technology
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-600">
                  {[
                    { category: "Frontend", tech: "React 19, TypeScript, MUI" },
                    {
                      category: "State",
                      tech: "Redux Toolkit, React Query, Context API",
                    },
                    { category: "Build", tech: "Vite" },
                    { category: "Monorepo", tech: "Lerna" },
                    { category: "BFF", tech: "Express.js" },
                    { category: "Routing", tech: "React Router v5" },
                    {
                      category: "Charts",
                      tech: "Highcharts, D3.js, TanStack Table",
                    },
                    { category: "Testing", tech: "Jest, RTL, Cypress" },
                    { category: "Linting", tech: "ESLint (Airbnb), Prettier" },
                    { category: "Docs", tech: "Storybook, Docusaurus" },
                    { category: "Monitoring", tech: "Sentry, Lighthouse CI" },
                    { category: "Auth", tech: "JWT (HttpOnly cookies)" },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-slate-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {row.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                        {row.tech}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Future Roadmap */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            🚀 Future Roadmap
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Complete Microfrontend migration",
              "Implement GraphQL",
              "Add PWA capabilities",
              "React Server Components",
              "Advanced analytics",
              "A/B testing framework",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow border-l-4 border-blue-500"
              >
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700 dark:text-gray-300">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-gray-200 dark:border-slate-700">
          <p className="text-gray-600 dark:text-gray-400">
            Comprehensive dashboard analytics platform • Built with modern web
            technologies
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Performance optimized • Security focused • Developer friendly
          </p>
        </footer>
      </div>
    </div>
  );
}
