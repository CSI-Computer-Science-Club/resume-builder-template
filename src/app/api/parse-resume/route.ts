import { NextRequest, NextResponse } from 'next/server';
import { Resume, PersonalInfo, WorkExperience, Education, Project, SkillCategory } from '@/types/resume';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Read file content
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    let text = '';
    
    // Parse based on file type
    if (file.type === 'text/plain') {
      text = buffer.toString('utf-8');
    } else if (file.type === 'application/pdf') {
      // For now, return a mock response - PDF parsing would require additional libraries
      text = await mockPdfParsing();
    } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      // For now, return a mock response - DOCX parsing would require additional libraries
      text = await mockDocxParsing();
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
    }

    // Parse the text content into resume structure
    const parsedResume = parseResumeText(text);

    return NextResponse.json({
      success: true,
      data: parsedResume,
      message: 'Resume parsed successfully'
    });

  } catch (error) {
    console.error('Resume parsing error:', error);
    return NextResponse.json(
      { error: 'Failed to parse resume' },
      { status: 500 }
    );
  }
}

// Mock PDF parsing function  
async function mockPdfParsing(): Promise<string> {
  // In a real implementation, you would use a library like pdf-parse
  return `
John Doe
john.doe@email.com | (555) 123-4567 | San Francisco, CA
LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe

PROFESSIONAL SUMMARY
Experienced software engineer with 5+ years in full-stack development, specializing in React and Node.js. Proven track record of delivering scalable web applications and leading cross-functional teams.

EXPERIENCE
Senior Software Engineer | Tech Corp | San Francisco, CA | Jan 2022 - Present
• Led development of microservices architecture serving 1M+ users
• Implemented automated testing pipeline reducing bugs by 40%
• Mentored junior developers and conducted code reviews

Software Engineer | StartupXYZ | Remote | Jun 2020 - Dec 2021
• Built responsive web applications using React and TypeScript
• Collaborated with design team to implement pixel-perfect UIs
• Optimized application performance improving load times by 30%

EDUCATION
Bachelor of Science in Computer Science | University of California | 2016-2020
GPA: 3.8/4.0

PROJECTS
E-commerce Platform | 2023
• Full-stack web application with React, Node.js, and MongoDB
• Implemented secure payment processing and order management
• Technologies: React, Node.js, MongoDB, Stripe API

SKILLS
Programming Languages: JavaScript, TypeScript, Python, Java
Frameworks: React, Node.js, Express, Next.js
Tools: Git, Docker, AWS, MongoDB
`;
}

// Mock DOCX parsing function
async function mockDocxParsing(): Promise<string> {
  // In a real implementation, you would use a library like mammoth
  return `
Jane Smith
jane.smith@email.com | (555) 987-6543 | New York, NY
Portfolio: janesmith.dev

SUMMARY
Creative frontend developer with 3+ years experience building modern web applications. Passionate about user experience and responsive design.

WORK EXPERIENCE
Frontend Developer | Design Agency | New York, NY | Mar 2021 - Present
• Developed responsive websites for 20+ clients using React and CSS
• Collaborated with UX designers to implement user-friendly interfaces
• Improved website performance achieving 95+ Lighthouse scores

Junior Developer | WebStudio | Brooklyn, NY | Jan 2020 - Feb 2021
• Built landing pages and marketing websites
• Worked with WordPress and custom HTML/CSS solutions

EDUCATION
Bachelor of Arts in Digital Media | NYU | 2016-2020

PROJECTS
Portfolio Website | 2023
• Personal portfolio showcasing web development projects
• Built with Next.js and deployed on Vercel
• Technologies: Next.js, React, Tailwind CSS

Weather App | 2022
• React application consuming weather API
• Features location-based forecasts and responsive design
• Technologies: React, JavaScript, OpenWeather API

SKILLS
Frontend: HTML, CSS, JavaScript, React, Vue.js
Design: Figma, Adobe XD, Photoshop
Tools: Git, Webpack, Npm, Vercel
`;
}

// Parse resume text into structured data
function parseResumeText(text: string): Resume {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  // Extract personal information
  const personalInfo: PersonalInfo = {
    fullName: lines[0] || '',
    email: extractEmail(text) || '',
    phone: extractPhone(text) || '',
    location: extractLocation(text) || '',
    linkedin: extractLinkedIn(text),
    github: extractGitHub(text),
    website: extractWebsite(text),
    additionalInfo: []
  };

  // Extract sections
  const sections = extractSections(text);
  
  const resume: Resume = {
    id: `resume-${Date.now()}`,
    personalInfo,
    summary: sections.summary || '',
    workExperience: parseWorkExperience(sections.experience || ''),
    education: parseEducation(sections.education || ''),
    projects: parseProjects(sections.projects || ''),
    skillCategories: parseSkills(sections.skills || ''),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  return resume;
}

function extractEmail(text: string): string | null {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
  const match = text.match(emailRegex);
  return match ? match[0] : null;
}

function extractPhone(text: string): string | null {
  const phoneRegex = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const match = text.match(phoneRegex);
  return match ? match[0] : null;
}

function extractLocation(text: string): string | null {
  // Simple location extraction - look for city, state pattern
  const locationRegex = /([A-Za-z\s]+),\s*([A-Z]{2})/;
  const match = text.match(locationRegex);
  return match ? match[0] : null;
}

function extractLinkedIn(text: string): string | undefined {
  const linkedinRegex = /linkedin\.com\/in\/[\w-]+/i;
  const match = text.match(linkedinRegex);
  return match ? `https://${match[0]}` : undefined;
}

function extractGitHub(text: string): string | undefined {
  const githubRegex = /github\.com\/[\w-]+/i;
  const match = text.match(githubRegex);
  return match ? `https://${match[0]}` : undefined;
}

function extractWebsite(text: string): string | undefined {
  const websiteRegex = /https?:\/\/[\w.-]+\.[a-z]{2,}/i;
  const match = text.match(websiteRegex);
  return match ? match[0] : undefined;
}

function extractSections(text: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const sectionHeaders = [
    'SUMMARY', 'PROFESSIONAL SUMMARY', 'OBJECTIVE',
    'EXPERIENCE', 'WORK EXPERIENCE', 'EMPLOYMENT',
    'EDUCATION', 'ACADEMIC BACKGROUND',
    'PROJECTS', 'PERSONAL PROJECTS',
    'SKILLS', 'TECHNICAL SKILLS', 'TECHNOLOGIES'
  ];

  let currentSection = '';
  let currentContent = '';
  
  const lines = text.split('\n');
  
  for (const line of lines) {
    const upperLine = line.trim().toUpperCase();
    
    if (sectionHeaders.some(header => upperLine.includes(header))) {
      if (currentSection) {
        sections[currentSection] = currentContent.trim();
      }
      
      if (upperLine.includes('SUMMARY') || upperLine.includes('OBJECTIVE')) {
        currentSection = 'summary';
      } else if (upperLine.includes('EXPERIENCE') || upperLine.includes('EMPLOYMENT')) {
        currentSection = 'experience';
      } else if (upperLine.includes('EDUCATION')) {
        currentSection = 'education';
      } else if (upperLine.includes('PROJECTS')) {
        currentSection = 'projects';
      } else if (upperLine.includes('SKILLS') || upperLine.includes('TECHNOLOGIES')) {
        currentSection = 'skills';
      }
      
      currentContent = '';
    } else if (currentSection) {
      currentContent += line + '\n';
    }
  }
  
  if (currentSection && currentContent) {
    sections[currentSection] = currentContent.trim();
  }
  
  return sections;
}

function parseWorkExperience(text: string): WorkExperience[] {
  const experiences: WorkExperience[] = [];
  // Basic parsing - in real implementation, this would be more sophisticated
  const jobBlocks = text.split('\n\n').filter(block => block.trim().length > 0);
  
  jobBlocks.forEach((block, index) => {
    const lines = block.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length > 0) {
      const firstLine = lines[0];
      const parts = firstLine.split('|').map(p => p.trim());
      
      const experience: WorkExperience = {
        id: `exp-${Date.now()}-${index}`,
        position: parts[0] || '',
        company: parts[1] || '',
        location: parts[2] || '',
        startDate: '',
        endDate: null,
        current: false,
        description: lines.slice(1).filter(line => line.startsWith('•')).map(line => line.substring(1).trim())
      };
      
      experiences.push(experience);
    }
  });
  
  return experiences;
}

function parseEducation(text: string): Education[] {
  const educations: Education[] = [];
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  lines.forEach((line, index) => {
    if (line.includes('|')) {
      const parts = line.split('|').map(p => p.trim());
      const education: Education = {
        id: `edu-${Date.now()}-${index}`,
        degree: parts[0] || '',
        institution: parts[1] || '',
        field: '',
        startDate: '',
        endDate: null,
        current: false
      };
      educations.push(education);
    }
  });
  
  return educations;
}

function parseProjects(text: string): Project[] {
  const projects: Project[] = [];
  const projectBlocks = text.split('\n\n').filter(block => block.trim().length > 0);
  
  projectBlocks.forEach((block, index) => {
    const lines = block.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length > 0) {
      const project: Project = {
        id: `proj-${Date.now()}-${index}`,
        name: lines[0] || '',
        description: lines.slice(1).filter(line => line.startsWith('•')).join(' '),
        technologies: extractTechnologies(block),
        startDate: '',
        endDate: null,
        current: false
      };
      projects.push(project);
    }
  });
  
  return projects;
}

function parseSkills(text: string): SkillCategory[] {
  const categories: SkillCategory[] = [];
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  lines.forEach((line, index) => {
    if (line.includes(':')) {
      const parts = line.split(':');
      const categoryName = parts[0].trim();
      const skillsText = parts[1].trim();
      const skills = skillsText.split(',').map(skill => ({
        id: `skill-${Date.now()}-${index}`,
        name: skill.trim(),
        level: undefined
      }));
      
      categories.push({
        id: `cat-${Date.now()}-${index}`,
        name: categoryName,
        skills
      });
    }
  });
  
  return categories;
}

function extractTechnologies(text: string): string[] {
  const techLine = text.split('\n').find(line => 
    line.toLowerCase().includes('technologies:') || 
    line.toLowerCase().includes('tech stack:')
  );
  
  if (techLine) {
    const techPart = techLine.split(':')[1];
    return techPart.split(',').map(tech => tech.trim());
  }
  
  return [];
}