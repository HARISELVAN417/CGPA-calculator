import React from 'react';
import Header from './components/Header';
import Calculator from './components/Calculator';
import { Mail, Linkedin } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Calculator />
      </main>
      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-6">
              <a
                href="shariselvan@gmail.com"
                className="flex items-center space-x-2 text-slate-600 hover:text-brand-600 transition-colors duration-200"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm font-medium">Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/hariselvans/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-slate-600 hover:text-brand-600 transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
            <p className="text-center text-slate-400 text-sm">
              © {new Date().getFullYear()} CGPA Master. All calculations are strictly based on the provided credit table.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
