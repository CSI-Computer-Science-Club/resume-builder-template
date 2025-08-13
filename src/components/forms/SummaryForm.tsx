'use client';

import { useState } from 'react';

interface SummaryFormProps {
  data: string;
  onUpdate: (data: string) => void;
}

export function SummaryForm({ data, onUpdate }: SummaryFormProps) {
  const [summary, setSummary] = useState<string>(data);

  const handleChange = (value: string) => {
    setSummary(value);
    onUpdate(value);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-gray-600 text-sm mb-4">
          Write a brief professional summary that highlights your key skills, experience, and career objectives. This should be 2-4 sentences.
        </p>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Summary</label>
        <textarea
          value={summary}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Experienced software developer with 3+ years in full-stack development, specializing in React and Node.js. Proven track record of delivering scalable web applications and collaborating with cross-functional teams. Passionate about clean code and user experience design."
          className="min-h-[120px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 resize-y"
          rows={5}
        />
        <p className="text-xs text-gray-500">
          {summary.length} characters • Aim for 150-300 characters for best results
        </p>
      </div>
    </div>
  );
}