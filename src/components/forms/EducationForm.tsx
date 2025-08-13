'use client';

import { useState } from 'react';
import { Education } from '@/types/resume';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface EducationFormProps {
  data: Education[];
  onUpdate: (data: Education[]) => void;
}

export function EducationForm({ data, onUpdate }: EducationFormProps) {
  const [educations, setEducations] = useState<Education[]>(data);

  const addEducation = () => {
    const newEducation: Education = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: null,
      current: false,
      gpa: '',
      honors: ''
    };
    const updated = [...educations, newEducation];
    setEducations(updated);
    onUpdate(updated);
  };

  const updateEducation = (id: string, field: keyof Education, value: string | boolean | null) => {
    const updated = educations.map(edu =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    setEducations(updated);
    onUpdate(updated);
  };

  const removeEducation = (id: string) => {
    const updated = educations.filter(edu => edu.id !== id);
    setEducations(updated);
    onUpdate(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Education</h2>
        <Button onClick={addEducation} variant="outline">Add Education</Button>
      </div>

      {educations.map((education) => (
        <Card key={education.id} className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Education</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeEducation(education.id)}
              >
                Remove
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Institution/School Name"
              value={education.institution}
              onChange={(e) => updateEducation(education.id, 'institution', e.target.value)}
              placeholder="University of Technology"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Degree Type"
                value={education.degree}
                onChange={(e) => updateEducation(education.id, 'degree', e.target.value)}
                placeholder="Bachelor of Science"
              />
              <Input
                label="Field of Study"
                value={education.field}
                onChange={(e) => updateEducation(education.id, 'field', e.target.value)}
                placeholder="Computer Science"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="date"
                value={education.startDate}
                onChange={(e) => updateEducation(education.id, 'startDate', e.target.value)}
              />
              <Input
                label="End Date"
                type="date"
                value={education.endDate || ''}
                onChange={(e) => updateEducation(education.id, 'endDate', e.target.value || null)}
                disabled={education.current}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={education.current}
                onChange={(e) => {
                  updateEducation(education.id, 'current', e.target.checked);
                  if (e.target.checked) {
                    updateEducation(education.id, 'endDate', null);
                  }
                }}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="text-sm text-gray-600">Currently attending</label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="GPA (Optional)"
                value={education.gpa || ''}
                onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                placeholder="3.8/4.0"
              />
              <Input
                label="Honors/Awards (Optional)"
                value={education.honors || ''}
                onChange={(e) => updateEducation(education.id, 'honors', e.target.value)}
                placeholder="Summa Cum Laude"
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {educations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No education added yet</p>
          <Button onClick={addEducation}>Add Your First Education</Button>
        </div>
      )}
    </div>
  );
}