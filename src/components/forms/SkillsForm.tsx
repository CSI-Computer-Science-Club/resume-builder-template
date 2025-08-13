'use client';

import { useState } from 'react';
import { SkillCategory, Skill } from '@/types/resume';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

interface SkillsFormProps {
  data: SkillCategory[];
  onUpdate: (data: SkillCategory[]) => void;
}

export function SkillsForm({ data, onUpdate }: SkillsFormProps) {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(data);

  const addCategory = () => {
    const newCategory: SkillCategory = {
      id: `category-${Date.now()}`,
      name: '',
      skills: []
    };
    const updated = [...skillCategories, newCategory];
    setSkillCategories(updated);
    onUpdate(updated);
  };

  const updateCategoryName = (categoryId: string, name: string) => {
    const updated = skillCategories.map(cat =>
      cat.id === categoryId ? { ...cat, name } : cat
    );
    setSkillCategories(updated);
    onUpdate(updated);
  };

  const removeCategory = (categoryId: string) => {
    const updated = skillCategories.filter(cat => cat.id !== categoryId);
    setSkillCategories(updated);
    onUpdate(updated);
  };

  const addSkill = (categoryId: string) => {
    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      name: '',
      level: undefined
    };
    const updated = skillCategories.map(cat =>
      cat.id === categoryId
        ? { ...cat, skills: [...cat.skills, newSkill] }
        : cat
    );
    setSkillCategories(updated);
    onUpdate(updated);
  };

  const updateSkill = (categoryId: string, skillId: string, field: keyof Skill, value: string) => {
    const updated = skillCategories.map(cat =>
      cat.id === categoryId
        ? {
            ...cat,
            skills: cat.skills.map(skill =>
              skill.id === skillId
                ? { ...skill, [field]: value || undefined }
                : skill
            )
          }
        : cat
    );
    setSkillCategories(updated);
    onUpdate(updated);
  };

  const removeSkill = (categoryId: string, skillId: string) => {
    const updated = skillCategories.map(cat =>
      cat.id === categoryId
        ? { ...cat, skills: cat.skills.filter(skill => skill.id !== skillId) }
        : cat
    );
    setSkillCategories(updated);
    onUpdate(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Skills & Technologies</h2>
          <p className="text-gray-600">Organize your skills into categories</p>
        </div>
        <Button onClick={addCategory}>Add Category</Button>
      </div>

      {skillCategories.map((category) => (
        <Card key={category.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex-1 mr-4">
                <Input
                  value={category.name}
                  onChange={(e) => updateCategoryName(category.id, e.target.value)}
                  placeholder="Category name (e.g., Programming Languages)"
                  className="text-lg font-medium"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeCategory(category.id)}
              >
                Remove Category
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {category.skills.map((skill) => (
              <div key={skill.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-end">
                <div className="md:col-span-5">
                  <Input
                    label={category.skills.indexOf(skill) === 0 ? "Skill Name" : ""}
                    value={skill.name}
                    onChange={(e) => updateSkill(category.id, skill.id, 'name', e.target.value)}
                    placeholder="Python"
                  />
                </div>
                <div className="md:col-span-5">
                  <div className="space-y-2">
                    {category.skills.indexOf(skill) === 0 && (
                      <label className="text-sm font-medium">Proficiency Level (Optional)</label>
                    )}
                    <select
                      value={skill.level || ''}
                      onChange={(e) => updateSkill(category.id, skill.id, 'level', e.target.value)}
                      className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    >
                      <option value="">Select level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Expert">Expert</option>
                    </select>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeSkill(category.id, skill.id)}
                    className="w-full"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => addSkill(category.id)}
              className="w-full"
            >
              Add Skill
            </Button>
          </CardContent>
        </Card>
      ))}

      {skillCategories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No skill categories yet</p>
          <Button onClick={addCategory}>Add Your First Category</Button>
        </div>
      )}
    </div>
  );
}