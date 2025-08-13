'use client';

import { useState } from 'react';
import { WorkExperience } from '@/types/resume';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface WorkExperienceFormProps {
  data: WorkExperience[];
  onUpdate: (data: WorkExperience[]) => void;
}

export function WorkExperienceForm({ data, onUpdate }: WorkExperienceFormProps) {
  const [experiences, setExperiences] = useState<WorkExperience[]>(data);

  const addExperience = () => {
    const newExperience: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: '',
      position: '',
      startDate: '',
      endDate: null,
      current: false,
      description: [''],
      location: ''
    };
    const updated = [...experiences, newExperience];
    setExperiences(updated);
    onUpdate(updated);
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string | boolean | null | string[]) => {
    const updated = experiences.map(exp =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    setExperiences(updated);
    onUpdate(updated);
  };

  const removeExperience = (id: string) => {
    const updated = experiences.filter(exp => exp.id !== id);
    setExperiences(updated);
    onUpdate(updated);
  };

  const addBulletPoint = (expId: string) => {
    const updated = experiences.map(exp =>
      exp.id === expId
        ? { ...exp, description: [...exp.description, ''] }
        : exp
    );
    setExperiences(updated);
    onUpdate(updated);
  };

  const updateBulletPoint = (expId: string, index: number, value: string) => {
    const updated = experiences.map(exp =>
      exp.id === expId
        ? {
            ...exp,
            description: exp.description.map((desc, i) => i === index ? value : desc)
          }
        : exp
    );
    setExperiences(updated);
    onUpdate(updated);
  };

  const removeBulletPoint = (expId: string, index: number) => {
    const updated = experiences.map(exp =>
      exp.id === expId
        ? { ...exp, description: exp.description.filter((_, i) => i !== index) }
        : exp
    );
    setExperiences(updated);
    onUpdate(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Work Experience</h2>
        <Button onClick={addExperience} variant="outline">Add Experience</Button>
      </div>

      {experiences.map((experience) => (
        <Card key={experience.id} className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Experience</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeExperience(experience.id)}
              >
                Remove
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Position/Role"
                value={experience.position}
                onChange={(e) => updateExperience(experience.id, 'position', e.target.value)}
                placeholder="Software Engineer"
              />
              <Input
                label="Company"
                value={experience.company}
                onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                placeholder="Tech Company Inc."
              />
            </div>
            
            <Input
              label="Location"
              value={experience.location}
              onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
              placeholder="City, State"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="date"
                value={experience.startDate}
                onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
              />
              <Input
                label="End Date"
                type="date"
                value={experience.endDate || ''}
                onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value || null)}
                disabled={experience.current}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={experience.current}
                onChange={(e) => {
                  updateExperience(experience.id, 'current', e.target.checked);
                  if (e.target.checked) {
                    updateExperience(experience.id, 'endDate', null);
                  }
                }}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="text-sm text-gray-600">Currently working here</label>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Job Description</label>
              {experience.description.map((desc, index) => (
                <div key={index} className="flex gap-2">
                  <textarea
                    value={desc}
                    onChange={(e) => updateBulletPoint(experience.id, index, e.target.value)}
                    placeholder="Describe your responsibilities and achievements..."
                    className="flex-1 min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 resize-y"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeBulletPoint(experience.id, index)}
                    disabled={experience.description.length === 1}
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => addBulletPoint(experience.id)}
              >
                Add Bullet Point
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {experiences.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No work experience added yet</p>
          <Button onClick={addExperience}>Add Your First Experience</Button>
        </div>
      )}
    </div>
  );
}