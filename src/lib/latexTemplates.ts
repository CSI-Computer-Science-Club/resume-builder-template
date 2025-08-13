import { Resume } from '@/types/resume';

export interface LaTeXTemplate {
  id: string;
  name: string;
  description: string;
  template: (resume: Resume) => string;
}

const modernTemplate = (resume: Resume): string => {
  const { personalInfo, summary, workExperience, education, projects, skillCategories } = resume;
  
  return `\\documentclass[11pt,a4paper,sans]{moderncv}
\\moderncvstyle{classic}
\\moderncvcolor{blue}
\\usepackage[scale=0.75]{geometry}

% Personal data
\\name{${personalInfo.fullName.split(' ')[0]}}{${personalInfo.fullName.split(' ').slice(1).join(' ')}}
\\email{${personalInfo.email}}
\\phone[mobile]{${personalInfo.phone}}
\\address{${personalInfo.location}}
${personalInfo.linkedin ? `\\social[linkedin]{${personalInfo.linkedin.replace('https://linkedin.com/in/', '')}}` : ''}
${personalInfo.github ? `\\social[github]{${personalInfo.github.replace('https://github.com/', '')}}` : ''}
${personalInfo.website ? `\\homepage{${personalInfo.website}}` : ''}

\\begin{document}
\\makecvtitle

${summary ? `\\section{Professional Summary}
\\cvitem{}{${summary}}

` : ''}

% Work Experience
\\section{Experience}
${workExperience.map(exp => `\\cventry{${exp.startDate}--${exp.current ? 'Present' : exp.endDate}}{${exp.position}}{${exp.company}}{${exp.location}}{}{%
${exp.description.map(desc => `\\begin{itemize}%
\\item ${desc}
\\end{itemize}`).join('\\n')}}`).join('\n\n')}

% Education
\\section{Education}
${education.map(edu => `\\cventry{${edu.startDate}--${edu.current ? 'Present' : edu.endDate}}{${edu.degree}}{${edu.institution}}{}{${edu.gpa ? `GPA: ${edu.gpa}` : ''}}{${edu.honors || ''}}`).join('\n')}

% Projects
${projects.length > 0 ? `\\section{Projects}
${projects.map(proj => `\\cventry{${proj.startDate}--${proj.current ? 'Present' : proj.endDate}}{${proj.name}}{${proj.technologies.join(', ')}}{}{}{${proj.description}}`).join('\n')}` : ''}

% Skills
\\section{Skills}
${skillCategories.map(cat => `\\cvitem{${cat.name}}{${cat.skills.map(skill => skill.name).join(', ')}}`).join('\n')}

\\end{document}`;
};

const classicTemplate = (resume: Resume): string => {
  const { personalInfo, summary, workExperience, education, projects, skillCategories } = resume;
  
  return `\\documentclass[12pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\usepackage{hyperref}

\\begin{document}

\\begin{center}
{\\Large \\textbf{${personalInfo.fullName}}}\\\\
\\vspace{0.2cm}
${personalInfo.email} $\\bullet$ ${personalInfo.phone} $\\bullet$ ${personalInfo.location}\\\\
${personalInfo.linkedin ? `\\href{${personalInfo.linkedin}}{LinkedIn}` : ''} ${personalInfo.github ? `$\\bullet$ \\href{${personalInfo.github}}{GitHub}` : ''}
\\end{center}

${summary ? `\\section*{Professional Summary}
${summary}

` : ''}

\\section*{Experience}
${workExperience.map(exp => `\\textbf{${exp.position}} \\hfill ${exp.startDate} -- ${exp.current ? 'Present' : exp.endDate}\\\\
\\textit{${exp.company}, ${exp.location}}
\\begin{itemize}[leftmargin=*]
${exp.description.map(desc => `\\item ${desc}`).join('\n')}
\\end{itemize}
`).join('\n')}

\\section*{Education}
${education.map(edu => `\\textbf{${edu.degree}} \\hfill ${edu.startDate} -- ${edu.current ? 'Present' : edu.endDate}\\\\
\\textit{${edu.institution}} ${edu.gpa ? `\\hfill GPA: ${edu.gpa}` : ''}
`).join('\n')}

${projects.length > 0 ? `\\section*{Projects}
${projects.map(proj => `\\textbf{${proj.name}} \\hfill ${proj.startDate} -- ${proj.current ? 'Present' : proj.endDate}\\\\
\\textit{Technologies: ${proj.technologies.join(', ')}}\\\\
${proj.description}
`).join('\n')}` : ''}

\\section*{Skills}
${skillCategories.map(cat => `\\textbf{${cat.name}:} ${cat.skills.map(skill => skill.name).join(', ')}`).join('\\\\\n')}

\\end{document}`;
};

const minimalTemplate = (resume: Resume): string => {
  const { personalInfo, summary, workExperience, education, projects, skillCategories } = resume;
  
  return `\\documentclass[11pt]{article}
\\usepackage[margin=0.8in]{geometry}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}

\\begin{document}

{\\huge ${personalInfo.fullName}}\\\\[0.3cm]
${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}\\\\
${personalInfo.linkedin ? `${personalInfo.linkedin}` : ''} ${personalInfo.github ? `| ${personalInfo.github}` : ''}

\\vspace{0.5cm}

${summary ? `\\textbf{Summary}\\\\
${summary}

\\vspace{0.3cm}
` : ''}

\\textbf{Experience}\\\\
${workExperience.map(exp => `${exp.position} at ${exp.company} \\hfill ${exp.startDate} -- ${exp.current ? 'Present' : exp.endDate}\\\\
${exp.description.map(desc => `• ${desc}`).join('\\\\\n')}

`).join('\n')}

\\textbf{Education}\\\\
${education.map(edu => `${edu.degree}, ${edu.institution} \\hfill ${edu.startDate} -- ${edu.current ? 'Present' : edu.endDate}${edu.gpa ? ` | GPA: ${edu.gpa}` : ''}\\\\`).join('\n')}

${projects.length > 0 ? `\\vspace{0.3cm}
\\textbf{Projects}\\\\
${projects.map(proj => `${proj.name} \\hfill ${proj.startDate} -- ${proj.current ? 'Present' : proj.endDate}\\\\
${proj.description}\\\\
Technologies: ${proj.technologies.join(', ')}

`).join('\n')}` : ''}

\\vspace{0.3cm}
\\textbf{Skills}\\\\
${skillCategories.map(cat => `${cat.name}: ${cat.skills.map(skill => skill.name).join(', ')}`).join('\\\\\n')}

\\end{document}`;
};

export const latexTemplates: LaTeXTemplate[] = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean, contemporary design perfect for tech roles',
    template: modernTemplate
  },
  {
    id: 'classic',
    name: 'Classic Academic',
    description: 'Traditional format ideal for academic and research positions',
    template: classicTemplate
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    description: 'Simple, elegant design that highlights your content',
    template: minimalTemplate
  }
];

export function generateLaTeX(resume: Resume, templateId: string): string {
  const template = latexTemplates.find(t => t.id === templateId);
  if (!template) {
    throw new Error(`Template ${templateId} not found`);
  }
  return template.template(resume);
}