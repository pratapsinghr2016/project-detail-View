# Daschclicks - Technical Documentation

## Overview

Daschclicks is a comprehensive dashboard analytics platform built with modern web technologies. The platform serves multiple user roles (admins, managers, and users) with real-time data visualization, complex metric calculations, and seamless third-party integrations.

**Tech Stack**: React 19, TypeScript, MUI, Redux Toolkit, Express.js (BFF), Lerna (Monorepo)

---

## Architecture & Key Technologies

### 1. Frontend Foundation

#### React Evolution (17 → 18 → 19)

- **Current Version**: React 19
- **Migration Approach**: Gradual migration using monorepo structure
- **Key Benefits**:
  - Improved rendering performance with automatic batching
  - Reduced bundle size with new JSX transform
  - Better concurrent features and error messages

#### MUI-Based Design System

- **Architecture**: Recursive atomic folder structure
  ```
  components/
  ├── atoms/          # Button, Input, Icon
  ├── molecules/      # SearchBar, FormField
  ├── organisms/      # Header, DataTable, Modal
  └── templates/      # Page-level layouts
  ```
- Custom theme with styled-components
- Dark/Light theme support
- Consistent UI/UX across all modules

#### SAAS Architecture

- Multi-tenant application
- Account and sub-account hierarchy support
- Single Sign-On (SSO) capability

---

### 2. Backend for Frontend (BFF)

**Problem**: Sensitive API keys exposed, complex data manipulation needed, tight backend coupling

**Solution**: Express.js-based BFF Layer

**Structure**:

```
bff-server/
├── routes/        # Dashboard, analytics endpoints
├── middleware/    # Auth, rate limiting
└── services/      # Data transformation, caching
```

**Key Features**:

- API aggregation (combines multiple backend calls)
- Data transformation for frontend consumption
- Security layer (hides endpoints, manages API keys)

**Outcome**:

- ✅ Enhanced security
- ✅ 40% reduction in API calls
- ✅ Better error handling
- ✅ Prepared for microfrontend

---

### 3. Monorepo with Lerna

**Problem**: Multiple repos (core-app, chat-app, inventory-app), version mismatches, design inconsistency

**Solution**: Lerna-based Monorepo

**Structure**:

```
packages/
├── web-app/              # Main dashboard
├── chat-module/          # Real-time chat
├── inventory-module/     # Inventory management
├── ui-components/        # Shared design system
├── utils/                # Common utilities
├── api-client/           # Shared API SDK
└── types/                # TypeScript definitions
```

**Configuration**:

```json
{
  "version": "independent",
  "useWorkspaces": true,
  "packages": ["packages/*"]
}
```

**Outcome**:

- ✅ 30% faster development
- ✅ Synchronized React migration
- ✅ Single source of truth for dependencies
- ✅ Faster onboarding

---

### 4. Microfrontend (POC Stage)

**Objective**: Independent development and deployment by different teams

**POC Setup**: React 19 + Vite + Module Federation

**Architecture**:

```
├── shell-app/        # Host (layouts, navigation, routing)
└── feature-apps/     # Remotes (dashboard, analytics, reports)
```

**Key Implementation**:

```javascript
// Shell app
remotes: {
  dashboard: 'http://localhost:5001/assets/remoteEntry.js',
  analytics: 'http://localhost:5002/assets/remoteEntry.js'
}

// Feature app
exposes: {
  './Dashboard': './src/pages/Dashboard'
}
```

**State Management**: Redux Toolkit shared via shell
**Authentication**: Token management moved to BFF layer
**Challenges**: Token management, state sharing, library compatibility (react-pdf)
**Outcome**:

- ✅ POC successful with independent deployment
- ✅ Team ownership established (6 developers, 6 microfrontends)
- ⏸️ On hold due to feature priorities

---

### 5. Authentication System

**Evolution**:

- **v1**: JWT in localStorage → SDK validates ❌ (XSS vulnerable)
- **v2**: JWT in HttpOnly cookies → BFF validates ✅ (Secure)

**Current Implementation**:

```javascript
// HttpOnly cookie
res.cookie("auth_token", jwtToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production", // only for production
  sameSite: "strict",
});
```

**JWT Payload**:

```json
{
  "userId": "user_123",
  "role": "admin",
  "accounts": ["main_account"],
  "subAccounts": ["sub_account_1", "sub_account_2"],
  "permissions": ["user:read", "user:create"]
}
```

**SSO Support**: Main account can access sub-accounts without re-authentication

**Outcome**:

- ✅ XSS vulnerability eliminated
- ✅ Ready for microfrontend architecture
- ✅ SSO support for account hierarchy

---

### 6. Role-Based Access Control (RBAC)

**Problem**: Nested if-else chaos (100+ lines per component)

**Solution**: JSON-Based RBAC + `<Can/>` Component

**Permission Schema**:

```typescript
export const roles = {
  ADMIN: {
    name: "admin",
    permissions: ["user:create", "user:read", "user:update", "user:delete"],
  },
  MANAGER: {
    name: "manager",
    permissions: ["user:read", "user:update", "dashboard:read"],
  },
  USER: {
    name: "user",
    permissions: ["dashboard:read"],
  },
};
```

**Usage**:

```tsx
// Declarative permission check
<Can permission="user:delete">
  <DeleteButton />
</Can>

// Role-based
<Can role="admin">
  <AdminPanel />
</Can>

// With fallback
<Can permission="analytics:read" fallback={<UpgradePrompt />}>
  <AnalyticsChart />
</Can>
```

**Outcome**:

- ✅ Code readability improved 10x
- ✅ Consistent RBAC across app
- ✅ Easy to add new roles/permissions

---

### 7. Data Visualization

**Libraries**: Highcharts, D3.js, TanStack Table + MUI

**Why This Combination?**

- **Highcharts**: Standard business charts, real-time updates
- **D3.js**: Custom complex visualizations, full control
- **TanStack Table**: Lightweight alternative to AG-Grid, better control

**Features**:

- Real-time updates via WebSocket
- Virtualization for 10,000+ rows
- Export to CSV, Excel, PDF
- Responsive design

**Outcome**:

- ✅ Handles 50,000+ data points smoothly
- ✅ 30s real-time refresh interval
- ✅ Minimal and performant solution

---

### 8. API Integration

**SDK-Based Approach**

**Why SDK?**

- Encapsulates complex API manipulation
- Abstracts business logic from components
- Single source of truth
- Easy to mock for testing

**Structure**:

```
sdk/
├── auth/          # login, logout, refreshToken
├── dashboard/     # getMetrics, getCharts, exportData
├── users/         # CRUD operations
└── websocket/     # Real-time connections
```

**Example**:

```typescript
// SDK function - complex logic hidden
export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const [metrics, historical] = await Promise.all([
    axios.get("/api/metrics/current"),
    axios.get("/api/metrics/historical"),
  ]);

  // Complex calculations done here
  return cleanDataForComponent;
}

// Component - simple consumption
const { data } = useQuery(["metrics"], getDashboardMetrics);
```

**Features**:

- REST API calls with Axios
- WebSocket connections for real-time data
- Centralized error handling
- Request/response interceptors

---

### 9. TypeScript Implementation

**Migration**: JavaScript → TypeScript

**Key Benefits**: Compile-time error detection, better IDE support, self-documenting code

**Implementation Highlights**

**Strict Configuration**:

```json
{
  "strict": true,
  "noImplicitAny": true,
  "noUnusedLocals": true
}
```

**Generic Types** (avoiding `any`):

```typescript
// Generic API response
interface ApiResponse<T> {
  data: T;
  status: number;
}

// Usage
const users: ApiResponse<User[]> = await getUsers();
```

**OOP for Error Boundaries**:

```typescript
export class ErrorBoundary extends Component<Props, State> {
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  // ... lifecycle methods
}
```

**Outcome**:

- ✅ Production bugs reduced by 40%
- ✅ Refactoring confidence increased
- ✅ 30% faster onboarding

---

### 10. State Management

**Three-Layer Approach**:

**1. Local State** (useState, useReducer)

- Component-specific state
- Form inputs, UI toggles

**2. Global State** (Redux Toolkit)

- Application-wide state
- User authentication, dashboard metrics

```typescript
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      /* ... */
    },
    logout: (state) => {
      /* ... */
    },
  },
});
```

**3. Context API**

- App-wide settings causing re-renders
- Theme, language, feature flags

**Decision Matrix**:

- Single component → Local State
- Multiple components + re-renders → Context
- Multiple components + complex updates → Redux

---

### 11. Routing Management

**React Router v5** with **Flat Structure**

**Why Flat?**

- Clear separation of public vs private routes
- Easy RBAC application
- Simpler to maintain

```tsx
<Routes>
  {/* Public */}
  <Route path="/login" element={<Login />} />

  {/* Private with permissions */}
  <Route
    path="/dashboard"
    element={
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    }
  />

  <Route
    path="/users"
    element={
      <PrivateRoute requiredPermission="user:read">
        <UsersPage />
      </PrivateRoute>
    }
  />
</Routes>
```

**Module-level sub-routes** handled within modules

---

### 12. Asset Optimization

**Techniques**:

**Build Optimization**:

- Minification with Terser
- Code splitting (vendor, mui, charts)
- Remove console.logs in production

**Image Optimization**:

- WebP format for hero images (30-50% smaller)
- PNG for transparent backgrounds
- SVG for logos only
- Lazy loading: `<img loading="lazy" />`

**Video Instead of Animations**:

```tsx
<video autoPlay muted loop poster="thumbnail.jpg">
  <source src="banner.webm" type="video/webm">
</video>
```

- 10x lighter than JavaScript animations
- Better LCP score

**Code Splitting**:

```tsx
const AnalyticsModule = lazy(() => import("./modules/Analytics"));
```

**Results**:

- Lighthouse Score: 65 → 91
- FCP: 2.1s → 0.9s
- LCP: 4.5s → 1.8s
- Bundle size: -51%

---

### 13. Caching Strategy

**Two-Layer Caching**:

**1. CDN Caching** (Wasabi + AWS S3)

- Product images, videos, large JSON files
- Cache-Control: 1 year for static assets

**2. API Caching** (React Query)

```tsx
const { data } = useQuery({
  queryKey: ["metrics"],
  queryFn: getDashboardMetrics,
  staleTime: 30000, // 30s for metrics
  cacheTime: 300000, // 5 min
});
```

**Strategy by Data Type**:

- Static data: 1 hour cache
- User data: 5 minutes cache
- Real-time metrics: 30 seconds cache

**Outcome**: 60% reduction in API calls

---

### 14. Code Quality & Linting

**ESLint + Airbnb Style Guide**:

```json
{
  "extends": ["airbnb", "airbnb-typescript"],
  "rules": {
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    ...
  }
}
```

**Husky Pre-commit Hooks**:

- ESLint validation
- TypeScript type checking
- Prettier formatting
- Test execution

**Outcome**: Consistent code style, reduced review time

---

### 15. Build Analysis & Monitoring

**Tools**:

**1. Bundle Analyzer**: Identified large dependencies, optimized chunks

**2. SonarQube**: Tracks code coverage (>80%), code smells, security vulnerabilities

**3. Custom Pre-Deployment Script**:

```javascript
// Check bundle size, run tests, warn on console.logs
if (buildSize > MAX_SIZE) process.exit(1);
execSync("npm run test");
```

---

### 16. Security

**Implementation**:

- JWT in HttpOnly cookies (not localStorage)
- CSRF protection with SameSite
- XSS protection with DOMPurify
- HTTPS enforcement
- Content Security Policy (CSP)

**Sentry Integration**:

```typescript
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
});
```

**Tracks**: Unhandled exceptions, API errors, performance issues, session replays

---

### 17. Testing Strategy

**Unit Testing** (Jest + RTL):

```typescript
it("renders and handles click", () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click</Button>);
  fireEvent.click(screen.getByText("Click"));
  expect(handleClick).toHaveBeenCalled();
});
```

**E2E Testing** (Cypress):

```typescript
cy.visit("/login");
cy.get('[data-testid="email"]').type("user@example.com");
cy.get('[data-testid="login-button"]').click();
cy.url().should("include", "/dashboard");
```

**Coverage Target**: >80% for critical paths

---

### 18. Accessibility

**WCAG 2.1 Level AA Compliant**

**Key Implementations**:

- Semantic HTML (`<button>` not `<div onClick>`)
- Alt text for all images
- Keyboard navigation support
- ARIA labels and roles
- Color contrast compliance (4.5:1)
- Focus indicators on all interactive elements
- Screen reader support

**Testing**:

```typescript
// Automated accessibility testing
const results = await axe(container);
expect(results).toHaveNoViolations();
```

**Lighthouse Accessibility Score**: 85+

---

### 19. Code Review Process

**PR Checklist**:

- [ ] ESLint passes
- [ ] TypeScript types defined
- [ ] Unit tests added (>80% coverage)
- [ ] Semantic HTML and accessibility checked
- [ ] Performance optimized
- [ ] Documentation updated

**GitHub Copilot + Developer Review**:

1. Copilot runs automated review (style, bugs, suggestions)
2. Developer reviews Copilot's feedback
3. Peer developer does final review

**Benefit**: Faster reviews, consistent quality

---

### 20. Documentation

**Storybook**: Component documentation with interactive playground

```typescript
export const Primary: Story = {
  args: { children: "Button", variant: "primary" },
};
```

**Docusaurus**: Test case and best practices documentation

```
docs/
├── testing/
├── components/
└── best-practices/
```

**JSDoc**: Comments for complex functions

```typescript
/**
 * Calculates growth rate between two values
 * @returns Growth rate as percentage (e.g., "15%")
 */
```

---

## Project Outcomes

### Performance

- ✅ Lighthouse Score: 65 → 92
- ✅ Bundle size: -40%
- ✅ API calls: -60%
- ✅ Page load: 4.5s → 1.8s

### Code Quality

- ✅ Test coverage: >80%
- ✅ TypeScript: 100%
- ✅ Production bugs: -40%

### Team Productivity

- ✅ Onboarding: 2 weeks → 3 days
- ✅ Development speed: +30%
- ✅ Code review time: -25%
- ✅ Deployment: Weekly → Daily

---

## Tech Stack Summary

| Category       | Technology                              |
| -------------- | --------------------------------------- |
| **Frontend**   | React 19, TypeScript, MUI               |
| **State**      | Redux Toolkit, React Query, Context API |
| **Build**      | Vite                                    |
| **Monorepo**   | Lerna                                   |
| **BFF**        | Express.js                              |
| **Routing**    | React Router v5                         |
| **Charts**     | Highcharts, D3.js, TanStack Table       |
| **Testing**    | Jest, RTL, Cypress                      |
| **Linting**    | ESLint (Airbnb), Prettier               |
| **Docs**       | Storybook, Docusaurus                   |
| **Monitoring** | Sentry, Lighthouse CI                   |
| **Auth**       | JWT (HttpOnly cookies)                  |

---

## Future Roadmap

- [ ] Complete Microfrontend migration
- [ ] Implement GraphQL
- [ ] Add PWA capabilities
- [ ] React Server Components
- [ ] Advanced analytics
- [ ] A/B testing framework
