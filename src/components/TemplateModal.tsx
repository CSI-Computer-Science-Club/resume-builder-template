'use client';

import { useRouter } from 'next/navigation';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
}

const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean, contemporary design perfect for tech roles',
    category: 'Professional'
  },
  {
    id: 'classic',
    name: 'Classic Academic',
    description: 'Traditional format ideal for academic and research positions',
    category: 'Academic'
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    description: 'Simple, elegant design that highlights your content',
    category: 'Minimal'
  }
];

interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TemplateModal({ isOpen, onClose }: TemplateModalProps) {
  const router = useRouter();

  const selectTemplate = (templateId: string) => {
    console.log('Selected template:', templateId);
    onClose();
    router.push('/builder');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose a Resume Template</h2>
        <p className="text-gray-600 mb-8">Select a professional template to get started with your resume</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => selectTemplate(template.id)}
              className="border-2 border-gray-200 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-blue-500 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="w-full h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-500 font-medium">
                {template.name}
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600">{template.description}</p>
            </div>
          ))}
        </div>
        
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </Modal>
  );
}