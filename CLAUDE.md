# CLAUDE.md - LaTeX Resume Builder Project Guide

## 🎯 PROJECT OVERVIEW

You are building a **LaTeX Resume Builder** web application for a computer science club. This is both an educational project for student learning and a practical tool for generating professional resumes.

### Core Mission
- **Educational Goal**: Provide hands-on web development experience for CS students
- **Practical Goal**: Create a functional resume builder with AI-powered assistance
- **Technical Goal**: Generate professional LaTeX-compiled PDF resumes

### Target Users
- Computer science students and club members
- Users who want professional, ATS-friendly resumes
- Students learning collaborative development practices

---

## 🏗️ TECHNICAL ARCHITECTURE

### Frontend Stack
- **Framework**: Next.js 14+ (App Router)
- **UI Library**: React 18+ with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand or React Context
- **Form Handling**: React Hook Form + Zod validation
- **File Upload**: React Dropzone

### Backend Stack
- **Runtime**: Node.js with Express.js
- **Database**: SQLite (development) → PostgreSQL (production)
- **ORM**: Prisma
- **File Processing**: Multer, pdf-parse, mammoth.js
- **LaTeX Compilation**: node-latex or latex-js
- **AI Integration**: OpenAI API (GPT-4)

### Project Structure
```
latex-resume-builder/
├── README.md
├── CLAUDE.md
├── package.json
├── next.config.js
├── tailwind.config.js
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Home page
│   │   ├── builder/           # Resume builder pages
│   │   └── api/               # API routes
│   ├── components/            # React components
│   │   ├── ui/                # shadcn/ui components
│   │   ├── forms/             # Form components
│   │   ├── layout/            # Layout components
│   │   └── resume/            # Resume-specific components
│   ├── lib/                   # Utility functions
│   │   ├── ai/                # AI integration
│   │   ├── latex/             # LaTeX processing
│   │   ├── parsers/           # Document parsers
│   │   └── utils.ts
│   ├── hooks/                 # Custom React hooks
│   ├── store/                 # State management
│   ├── types/                 # TypeScript definitions
│   └── styles/                # Global styles
├── server/                    # Backend server (if separate)
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── templates/                 # LaTeX resume templates
│   ├── modern.tex
│   ├── classic.tex
│   └── minimal.tex
├── uploads/                   # Temporary file storage
└── public/                    # Static assets
```

---

## 🚀 DEVELOPMENT PHASES

### Phase 1: Foundation & Setup (Priority 1)
**Objective**: Establish project structure and basic functionality

#### 1.1 Project Initialization
- [ ] Initialize Next.js project with TypeScript
- [ ] Set up Tailwind CSS and shadcn/ui
- [ ] Configure ESLint, Prettier, and Git hooks
- [ ] Create basic project structure
- [ ] Set up environment variables

#### 1.2 Database Setup
- [ ] Initialize Prisma with SQLite
- [ ] Create database schema for resumes, users, templates
- [ ] Set up database migrations
- [ ] Create seed data for testing

#### 1.3 Basic UI Components
- [ ] Create layout components (Navbar, Footer)
- [ ] Implement responsive navigation
- [ ] Build home page with hero section
- [ ] Create about page structure
- [ ] Set up routing between pages

### Phase 2: Core Resume Builder (Priority 1)
**Objective**: Implement the main resume building functionality

#### 2.1 Form Infrastructure
- [ ] Set up React Hook Form with Zod validation
- [ ] Create form context for resume data
- [ ] Build reusable form components (Input, Textarea, Select)
- [ ] Implement dynamic form sections (add/remove entries)
- [ ] Add form validation and error handling

#### 2.2 Resume Form Sections
- [ ] Personal Information section
- [ ] Education section (multiple entries)
- [ ] Experience section (multiple entries)
- [ ] Projects section (multiple entries)
- [ ] Skills section (categorized)
- [ ] Additional sections (leadership, achievements)

#### 2.3 Template Selection
- [ ] Create template selection modal
- [ ] Implement template preview system
- [ ] Add template switching functionality
- [ ] Create template configuration options

### Phase 3: Document Processing (Priority 2)
**Objective**: Enable file upload and parsing capabilities

#### 3.1 File Upload System
- [ ] Implement secure file upload with validation
- [ ] Support PDF, DOCX, TXT file formats
- [ ] Add file size and type restrictions
- [ ] Create upload progress indicators

#### 3.2 Document Parsing
- [ ] PDF text extraction using pdf-parse
- [ ] DOCX parsing using mammoth.js
- [ ] Plain text processing
- [ ] Content structure detection and categorization
- [ ] Error handling for corrupted files

#### 3.3 Parsed Content Integration
- [ ] Map parsed content to form fields
- [ ] Create content review and editing interface
- [ ] Allow users to accept/reject parsed sections
- [ ] Maintain original uploaded file reference

### Phase 4: AI Integration (Priority 2)
**Objective**: Add AI-powered content enhancement

#### 4.1 AI Service Setup
- [ ] Configure OpenAI API integration
- [ ] Implement rate limiting and error handling
- [ ] Create AI prompt templates for different sections
- [ ] Add cost tracking and usage monitoring

#### 4.2 Content Enhancement Features
- [ ] AI bullet point generation and improvement
- [ ] Professional summary generation
- [ ] Skills suggestions based on experience
- [ ] ATS optimization recommendations
- [ ] Content tone and style consistency

#### 4.3 AI User Interface
- [ ] Add AI suggestion buttons to form sections
- [ ] Create AI enhancement modal dialogs
- [ ] Implement suggestion acceptance/rejection
- [ ] Show AI processing indicators
- [ ] Add user preferences for AI features

### Phase 5: LaTeX Processing (Priority 1)
**Objective**: Generate professional PDF resumes

#### 5.1 LaTeX Template System
- [ ] Create base LaTeX resume templates
- [ ] Implement dynamic content injection
- [ ] Add template customization options
- [ ] Support multiple resume styles

#### 5.2 PDF Generation
- [ ] Set up LaTeX compilation service
- [ ] Create form data to LaTeX mapping
- [ ] Implement real-time PDF preview
- [ ] Add PDF download functionality
- [ ] Handle LaTeX compilation errors

#### 5.3 Preview and Download
- [ ] Real-time preview updates
- [ ] PDF download with proper formatting
- [ ] Error reporting for failed compilations
- [ ] Resume version history (optional)

### Phase 6: Polish & Deployment (Priority 3)
**Objective**: Production readiness and user experience

#### 6.1 User Experience
- [ ] Add loading states and skeletons
- [ ] Implement error boundaries
- [ ] Create user onboarding flow
- [ ] Add helpful tooltips and guidance
- [ ] Optimize mobile responsiveness

#### 6.2 Performance & Security
- [ ] Implement caching strategies
- [ ] Add input sanitization
- [ ] Set up file upload security
- [ ] Optimize bundle size
- [ ] Add monitoring and analytics

#### 6.3 Deployment
- [ ] Set up production environment
- [ ] Configure CI/CD pipeline
- [ ] Deploy to hosting platform (Vercel/Netlify)
- [ ] Set up domain and SSL
- [ ] Create user documentation

---

## 📋 DETAILED FEATURE REQUIREMENTS

### Resume Form Requirements

#### Personal Information
```typescript
interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  github?: string;
  website?: string;
  location?: string;
}
```

#### Education Entry
```typescript
interface Education {
  id: string;
  schoolName: string;
  degree: string;
  major: string;
  gpa?: string;
  startDate: Date;
  endDate?: Date;
  currentlyAttending: boolean;
  location?: string;
  relevantCoursework?: string[];
}
```

#### Experience Entry
```typescript
interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: Date;
  endDate?: Date;
  currentPosition: boolean;
  description: string;
  bulletPoints: string[];
  skills?: string[];
}
```

#### Project Entry
```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  startDate?: Date;
  endDate?: Date;
  githubUrl?: string;
  liveUrl?: string;
  bulletPoints: string[];
}
```

#### Skills
```typescript
interface Skills {
  programmingLanguages: string[];
  frameworks: string[];
  tools: string[];
  databases: string[];
  other: string[];
}
```

### AI Integration Requirements

#### Content Enhancement
- **Bullet Point Improvement**: Transform basic descriptions into professional, action-oriented bullet points
- **Quantification Suggestions**: Recommend adding metrics and numbers to achievements
- **Keyword Optimization**: Suggest industry-specific keywords for ATS compatibility
- **Tone Consistency**: Ensure professional tone across all sections
- **Content Expansion**: Help users elaborate on sparse sections

#### AI Prompts (Examples)
```typescript
const prompts = {
  improveBulletPoint: `Improve this resume bullet point to be more professional and impactful: "{originalText}". Focus on action verbs, quantifiable results, and clear impact. Return only the improved bullet point.`,
  
  generateProjectDescription: `Create a professional project description based on these details: {projectDetails}. Include key technologies, challenges solved, and impact. Keep it concise and technical.`,
  
  suggestSkills: `Based on this experience: "{experience}", suggest 3-5 relevant technical skills that should be highlighted on a resume. Return as a comma-separated list.`
};
```

### LaTeX Template Requirements

#### Template Structure
- Clean, ATS-friendly design
- Consistent typography and spacing
- Professional color scheme (optional)
- Proper section hierarchy
- Mobile-friendly PDF output

#### Dynamic Content Injection
```latex
% Example template structure
\documentclass[letterpaper,11pt]{article}
\usepackage[margin=0.75in]{geometry}

\begin{document}

% Personal Info
\begin{center}
{\LARGE \textbf{{{FULL_NAME}}}} \\
{{EMAIL}} | {{PHONE}} | {{LINKEDIN}}
\end{center}

% Education Section
\section{EDUCATION}
{{#each education}}
\textbf{{{schoolName}}} \hfill {{location}} \\
{{degree}} in {{major}} \hfill {{startDate}} - {{endDate}}
{{#if gpa}}\\GPA: {{gpa}}{{/if}}
{{/each}}

% Experience Section
\section{EXPERIENCE}
{{#each experience}}
\textbf{{{title}}} \hfill {{startDate}} - {{endDate}} \\
\textit{{{company}}} \hfill {{location}}
\begin{itemize}
{{#each bulletPoints}}
\item {{this}}
{{/each}}
\end{itemize}
{{/each}}

\end{document}
```

---

## 🔧 IMPLEMENTATION GUIDELINES

### Code Standards

#### TypeScript Configuration
- Use strict mode
- Enable all recommended rules
- Prefer interface over type for object definitions
- Use proper generic typing for components

#### React Best Practices
- Use functional components with hooks
- Implement proper error boundaries
- Use React.memo for performance optimization
- Follow naming conventions (PascalCase for components, camelCase for functions)

#### State Management
```typescript
// Example Zustand store structure
interface ResumeStore {
  resumeData: ResumeData;
  currentStep: number;
  isLoading: boolean;
  updatePersonalInfo: (info: PersonalInfo) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  // ... other actions
}
```

#### API Design
```typescript
// RESTful API endpoints
POST /api/resume/parse        // Upload and parse document
GET  /api/resume/:id          // Get resume data
PUT  /api/resume/:id          // Update resume data
POST /api/resume/:id/generate // Generate PDF
POST /api/ai/enhance          // AI content enhancement
GET  /api/templates           // Get available templates
```

### Security Considerations

#### File Upload Security
- Validate file types using magic numbers, not extensions
- Limit file sizes (max 10MB for documents)
- Scan uploaded files for malware
- Store uploads in secure, isolated directory
- Clean up temporary files regularly

#### Input Validation
- Validate all form inputs on both client and server
- Sanitize user content before AI processing
- Use parameterized queries for database operations
- Implement rate limiting for AI API calls

#### Data Privacy
- Don't store unnecessary user data
- Implement secure session management
- Use HTTPS in production
- Clear sensitive data after processing
- Provide data deletion options

### Error Handling

#### Client-Side Error Handling
```typescript
// Error boundary for React components
class ResumeBuilderErrorBoundary extends React.Component {
  // Implementation for catching and handling React errors
}

// API error handling
const handleApiError = (error: ApiError) => {
  if (error.status === 429) {
    // Rate limit exceeded
    showNotification('Too many requests. Please try again later.');
  } else if (error.status >= 500) {
    // Server error
    showNotification('Server error. Please try again.');
  }
  // ... other error cases
};
```

#### Server-Side Error Handling
- Implement global error middleware
- Log errors appropriately (but not sensitive data)
- Return user-friendly error messages
- Handle LaTeX compilation failures gracefully
- Implement circuit breakers for AI API calls

### Testing Strategy

#### Unit Testing
- Test utility functions and helpers
- Test React components with React Testing Library
- Test API endpoints with supertest
- Mock external dependencies (AI APIs, file operations)

#### Integration Testing
- Test complete user workflows
- Test file upload and parsing pipeline
- Test AI integration and error handling
- Test LaTeX compilation process

#### End-to-End Testing
- Use Playwright or Cypress for E2E tests
- Test critical user paths (upload → edit → generate)
- Test across different browsers and devices
- Include accessibility testing

---

## 🎓 EDUCATIONAL CONSIDERATIONS

### Learning Objectives
This project should help students learn:
- Modern React development with TypeScript
- Backend API development with Node.js
- Database design and ORM usage
- AI service integration
- File processing and document generation
- Collaborative development with Git
- Testing strategies and implementation
- Deployment and DevOps practices

### Code Documentation
- Add comprehensive JSDoc comments
- Include inline explanations for complex logic
- Create README files for each major feature
- Document API endpoints with examples
- Explain architectural decisions in comments

### Beginner-Friendly Tasks
- HTML/CSS for static components
- Basic React component creation
- Simple form validation
- API endpoint testing
- Documentation writing

### Advanced Challenges
- AI prompt engineering and optimization
- LaTeX template system design
- Real-time PDF generation
- Performance optimization
- Security implementation

---

## 🚀 GETTING STARTED CHECKLIST

### Initial Setup
- [ ] Clone/create Git repository
- [ ] Set up development environment
- [ ] Install dependencies and configure tools
- [ ] Create basic project structure
- [ ] Set up database and migrations
- [ ] Configure environment variables
- [ ] Create initial documentation

### Development Environment
```bash
# Required environment variables
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY=your_openai_api_key
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760  # 10MB
```

### First Sprint Goals
1. Basic Next.js app with navigation
2. Simple resume form (personal info + one section)
3. Basic LaTeX template integration
4. PDF generation proof of concept
5. Git workflow establishment

---

## 🎯 SUCCESS METRICS

### Technical Metrics
- [ ] Functional resume builder with all required sections
- [ ] Successful file upload and parsing for major formats
- [ ] AI-powered content enhancement working reliably
- [ ] Professional PDF generation from LaTeX templates
- [ ] Mobile-responsive design
- [ ] Fast loading times (<3s for form, <10s for PDF generation)

### Educational Metrics
- [ ] All team members contribute meaningful code
- [ ] Proper Git workflow with pull requests and code reviews
- [ ] Clean, well-documented, maintainable codebase
- [ ] Comprehensive testing coverage (>80%)
- [ ] Successful deployment to production environment

### User Experience Metrics
- [ ] Intuitive interface that users can navigate without instructions
- [ ] Error handling that provides helpful feedback
- [ ] Seamless transition between upload/parse and manual editing
- [ ] Fast, reliable AI suggestions that improve content quality
- [ ] Professional-quality PDF output that rivals manually created resumes

---

## 🔄 ITERATION AND FEEDBACK

### Weekly Review Process
1. **Demo Current Progress**: Show working features to stakeholders
2. **Collect Feedback**: Gather input from team members and potential users
3. **Identify Blockers**: Address technical challenges and learning gaps
4. **Plan Next Sprint**: Prioritize features and assign tasks
5. **Code Review**: Ensure quality and knowledge sharing

### Continuous Improvement
- Regularly update this guide based on learnings
- Adjust priorities based on team capabilities and feedback
- Add new features based on user needs
- Optimize performance based on usage patterns
- Enhance educational value based on team learning progress

---

## 📞 SUPPORT AND RESOURCES

### When to Ask for Help
- Stuck on implementation for >2 hours
- Unclear about architectural decisions
- Security concerns or questions
- Performance optimization needs
- AI integration challenges

### Learning Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React TypeScript Guide](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [LaTeX Tutorial](https://www.latex-tutorial.com/)

### Code Quality Tools
- ESLint for code linting
- Prettier for code formatting
- TypeScript for type checking
- Jest for unit testing
- Husky for Git hooks

Remember: This is both a learning project and a real application. Focus on creating something genuinely useful while ensuring all team members can contribute and learn effectively!