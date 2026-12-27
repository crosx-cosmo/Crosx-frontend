# CrosX

CrosX is an advertising and marketing agency platform combining a premium public website with publisher and admin workspaces, campaign configuration, tracking tools, and meeting management.

## 🛠️ Technology Stack

The stack below is verified against `package.json`, `bun.lock`, repository configuration, and implementation. Package versions are the resolutions recorded in the lockfile, not necessarily the minimum versions declared in `package.json`. Browser APIs and in-repository design patterns do not have package versions.

### 🎨 Frontend & UI Development

- **React 19.2.5** — Component-based interfaces and interactive application state, paired with React DOM.
- **TypeScript 5.9.3** — Static typing for components, routes, and shared application contracts. The manifest declares `^5.8.3`; the lockfile resolves 5.9.3.
- **TanStack Start 1.168.60** — Full-stack React framework providing server rendering and server functions.
- **TanStack Router 1.170.41** — Type-safe, file-based navigation and route search parameters.
- **TanStack React Query 5.101.1** — Query caching and asynchronous data coordination; also listed under data management below.
- **Tailwind CSS 4.2.4** — Utility-first styling backed by the application's semantic theme tokens.
- **shadcn/ui** — Repository-owned UI components configured with the New York style; not a single versioned runtime package.
- **Radix UI** — Accessible primitives for dialogs, menus, tabs, selections, and other controls; individual packages are versioned separately.
- **Lucide React 0.575.0** — Consistent SVG iconography across the website and workspaces.
- **Recharts 2.15.4** — React charts for analytics and reporting interfaces.
- **Sonner 2.0.7** — Toast notifications for action results and feedback.

### ✨ Animation & Motion Engineering

- **Motion 12.42.2 (formerly Framer Motion)** — Declarative motion, springs, presence transitions, and reduced-motion-aware interactions through `motion/react`.
- **TW Animate CSS 1.4.0** — CSS animation utilities supporting shared UI components.
- **CSS Keyframes** — Native animations for visual accents, floating elements, and repeated motion.
- **View Transitions API** — Progressive-enhancement theme crossfades where supported, with fallback and reduced-motion handling.
- **Scroll Reveal Animations** — Viewport-triggered section entrance animations using Motion.
- **Staggered Animations** — Shared motion presets that sequence related elements.
- **Animated Counters** — In-repository metric counters for performance highlights.
- **Infinite Marquee** — A CSS-driven, continuously scrolling partner-logo track.
- **GPU-Accelerated Transforms** — `translate3d` and targeted `will-change` hints for compositor-friendly movement; performance remains browser- and device-dependent.
- **Interactive Parallax** — Pointer-responsive transforms on the landing page's dashboard presentation.
- **Glassmorphism & Visual Effects** — Layered surfaces, transparency, gradients, and visual accents defined by the existing design system.

### ⚙️ Backend & Server Infrastructure

- **TanStack Start Server Functions** — Validated server-side handlers for internal application operations, including meeting and admin actions.
- **Nitro 3.0.260603-beta** — Server build and deployment tooling used by the framework configuration; this is a prerelease version.
- **Vite 8.0.16** — Development server and production build pipeline, shared with the deployment tooling below.
- **Server Middleware** — Centralized request handling, error handling, and authentication or authorization boundaries.
- **CSRF Protection** — TanStack Start's CSRF middleware filters server-function requests in `src/start.ts`.
- **REST API Integration** — HTTP requests to existing external services and backend endpoints.
- **Supabase RPC** — Application calls to existing database functions, including meeting creation, lookup, cancellation, and rescheduling.
- **Supabase Edge Functions** — An existing externally deployed meeting-confirmation email function is called by the application; new internal server logic uses TanStack Start server functions rather than a separate Edge Functions system.

### 🗄️ Database & Authentication

- **PostgreSQL** — Relational database technology used by the existing Supabase backend; the server version is not established by this repository.
- **Supabase** — Existing backend integration for database access, authentication, and storage.
- **Supabase Auth** — Publisher account sessions and authentication flows. Admin access retains its separate server-session authorization architecture.
- **Supabase JavaScript SDK 2.111.0** — Typed client integration for authentication, database operations, RPC, and storage.
- **Supabase Storage** — The project's source of truth for hosted images and stored uploads.
- **PostgreSQL RPC Functions** — Database-side operations exposed through the existing RPC interface.
- **Row Level Security (RLS)** — SQL policies in repository migrations scope database and storage access; repository definitions alone do not verify live deployment coverage.

### 📊 Data Management & Utilities

- **React Hook Form 7.73.1** — Form-state primitives available through the shared form component layer; not every form uses this library.
- **Zod 4.6.7** — Runtime input validation and typed schemas, including AI configuration boundaries.
- **date-fns 4.1.0** — Date formatting and manipulation utilities available in the dependency set.
- **Embla Carousel 8.6.0** — Carousel behavior provided through the shared carousel component.
- **cmdk 1.1.1** — Command-menu primitives available in the shared component library.
- **Vaul 1.1.2** — Drawer interactions provided by the shared drawer component.
- **React Resizable Panels 4.10.0** — Adjustable panel layouts provided by the shared resizable component.
- **TanStack React Query 5.101.1** — Shared query cache and request-state management, as introduced in the frontend category.

### 🔐 Security & Protection

- **Cloudflare Turnstile** — Human-verification widgets in account flows and server verification for admin sign-in when the required secret is configured.
- **Supabase Authentication** — Session-based publisher identity and authenticated backend access.
- **Row Level Security** — User-scoped database and storage policies defined in SQL migrations.
- **CSRF Middleware** — Request-origin protection for server functions, using the middleware noted above.
- **Server-side Authorization** — Admin guards and publisher authentication middleware protect relevant server operations.
- **Secure Environment Configuration** — Server credentials are read on the server rather than exposed through browser forms; publishable client configuration is kept separate.

These are implemented controls, not a guarantee of complete security. Their production effectiveness depends on deployment settings, applied policies, credential management, and ongoing review.

### 🚀 Build, Deployment & DevOps

- **Vite 8.0.16** — Development, preview, and production build commands.
- **Nitro 3.0.260603-beta** — Framework-integrated server output and deployment tooling.
- **Git & GitHub** — Version control and repository hosting; no GitHub Actions workflow is claimed here.
- **Lovable** — Project development and preview environment, with `@lovable.dev/vite-tanstack-config` 2.26.5 integrating framework tooling.
- **ESLint 9.39.4** — Configured JavaScript, TypeScript, and React linting checks.
- **Prettier 3.8.3** — Consistent source formatting through repository configuration and the formatting command.
- **Bun Lockfile** — `bun.lock` records resolved dependency versions for reproducible installation; the runtime version is not pinned by the lockfile.

### 🎯 Design & Typography

- **Premium Black, White & Red Design System** — The existing CrosX brand palette and visual hierarchy.
- **Light & Dark Theme Architecture** — Shared theme tokens and the public website's theme-switching experience.
- **Glassmorphism and Gradient Effects** — Translucent surfaces and restrained layered visual treatments.
- **Custom CSS Design Tokens** — Semantic colors, typography, borders, and effects centralized in `src/styles.css`.
- **Responsive Mobile-First Architecture** — Tailwind breakpoints and constrained layouts adapt the website and workspaces to different screen sizes.
- **Sora & Manrope Typography** — Sora for display text and Manrope for body and interface text.
- **Google Fonts Integration** — Font stylesheet links and connection hints configured in the root route.
- **Accessible Components and Reduced Motion Support** — Radix primitives, labeled controls, keyboard focus treatments, and motion preferences support accessibility; this is not a claim of a completed accessibility certification.

Built with modern technologies. Designed for performance, scalability, security, and premium digital experiences.
