'use client';

import { useState } from 'react';
import { Project } from '@/types/resume';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface ProjectsFormProps {
  data: Project[];
  onUpdate: (data: Project[]) => void;
}

export function ProjectsForm({ data, onUpdate }: ProjectsFormProps) {
  const [projects, setProjects] = useState<Project[]>(data);

  const addProject = () => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      startDate: '',
      endDate: null,
      current: false,
      link: '',
      github: ''
    };
    const updated = [...projects, newProject];
    setProjects(updated);
    onUpdate(updated);
  };

  const updateProject = (id: string, field: keyof Project, value: string | boolean | null | string[]) => {
    const updated = projects.map(proj =>
      proj.id === id ? { ...proj, [field]: value } : proj
    );
    setProjects(updated);
    onUpdate(updated);
  };

  const removeProject = (id: string) => {
    const updated = projects.filter(proj => proj.id !== id);
    setProjects(updated);
    onUpdate(updated);
  };

  const addTechnology = (projectId: string, tech: string) => {
    if (!tech.trim()) return;
    
    const updated = projects.map(proj =>
      proj.id === projectId
        ? { ...proj, technologies: [...proj.technologies, tech.trim()] }
        : proj
    );
    setProjects(updated);
    onUpdate(updated);
  };

  const removeTechnology = (projectId: string, techIndex: number) => {
    const updated = projects.map(proj =>
      proj.id === projectId
        ? { ...proj, technologies: proj.technologies.filter((_, i) => i !== techIndex) }
        : proj
    );
    setProjects(updated);
    onUpdate(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Projects</h2>
        <Button onClick={addProject} variant="outline">Add Project</Button>
      </div>

      {projects.map((project) => (
        <Card key={project.id} className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Project</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeProject(project.id)}
              >
                Remove
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Project Name"
              value={project.name}
              onChange={(e) => updateProject(project.id, 'name', e.target.value)}
              placeholder="E-commerce Web Application"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Project Link (Optional)"
                value={project.link || ''}
                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                placeholder="https://myproject.com"
              />
              <Input
                label="GitHub URL (Optional)"
                value={project.github || ''}
                onChange={(e) => updateProject(project.id, 'github', e.target.value)}
                placeholder="https://github.com/username/project"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="date"
                value={project.startDate}
                onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
              />
              <Input
                label="End Date"
                type="date"
                value={project.endDate || ''}
                onChange={(e) => updateProject(project.id, 'endDate', e.target.value || null)}
                disabled={project.current}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={project.current}
                onChange={(e) => {
                  updateProject(project.id, 'current', e.target.checked);
                  if (e.target.checked) {
                    updateProject(project.id, 'endDate', null);
                  }
                }}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="text-sm text-gray-600">Currently working on this project</label>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Technologies Used</label>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                    <button
                      onClick={() => removeTechnology(project.id, index)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add technology (press Enter)"
                  className="flex-1 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addTechnology(project.id, e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Project Description</label>
              <textarea
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                placeholder="Describe your project, what it does, and your key contributions..."
                className="min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 resize-y"
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No projects added yet</p>
          <Button onClick={addProject}>Add Your First Project</Button>
        </div>
      )}
    </div>
  );
}