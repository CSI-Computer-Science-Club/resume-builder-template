export default function About() {
  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-10 shadow-xl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
          About Our Project
        </h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              The LaTeX Resume Builder is both a practical application and an educational initiative designed to provide computer science students with real-world collaborative development experience while creating a functional tool that helps students generate professional, ATS-friendly resumes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Key Features</h2>
            <p className="text-gray-600 leading-relaxed">
              Our application combines modern web technologies with AI-powered assistance to make resume creation seamless. Users can upload existing resumes for automatic parsing and enhancement, or start from scratch with our intelligent form builder. The final output is a professionally formatted LaTeX-generated PDF that meets industry standards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-gray-600 leading-relaxed">
              Built with React.js and Next.js on the frontend, Node.js and Express.js on the backend, and integrated with AI services for content enhancement. The application uses LaTeX for professional document generation and supports multiple file formats for resume upload and parsing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Development Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  FE
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Frontend Team</h4>
                <p className="text-sm text-gray-600">
                  2-3 members working on React components, UI/UX, and user interface development
                </p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  BE
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Backend Team</h4>
                <p className="text-sm text-gray-600">
                  3-4 members handling API development, LaTeX processing, and document parsing
                </p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  AI
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">AI Integration</h4>
                <p className="text-sm text-gray-600">
                  1-2 members focusing on AI API integration and intelligent content processing
                </p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-2xl shadow-md">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  FS
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Full-Stack Integration</h4>
                <p className="text-sm text-gray-600">
                  1-2 members coordinating system integration and deployment
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Learning Objectives</h2>
            <p className="text-gray-600 leading-relaxed">
              This project provides hands-on experience in modern web development practices, component-based frontend development, RESTful API design, document processing, AI integration, and collaborative development with Git. Team members gain valuable experience in project management and sprint methodology while building a real-world application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Get Involved</h2>
            <p className="text-gray-600 leading-relaxed">
              Whether you&apos;re a beginner looking to learn web development fundamentals or an advanced developer interested in AI integration and system architecture, there&apos;s a place for you on our team. Join us in creating a tool that will benefit students for years to come!
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}