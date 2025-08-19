import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ProjectSubmissionForm } from './components/ProjectSubmissionForm';
import { Gallery } from './components/Gallery';
import { AdminDashboard } from './components/AdminDashboard';
import { Contact } from './components/Contact';
import { ProjectSubmission, CompletedJob } from './types';

function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>([]);
  const [jobs, setJobs] = useState<CompletedJob[]>([]);
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleNavigation = (section: string) => {
    setCurrentSection(section);
  };

  const handleProjectSubmission = (submission: ProjectSubmission) => {
    setSubmissions(prev => [...prev, submission]);
    
    // In a real application, this would send data to your backend/email service
    console.log('New project submission:', submission);
    
    // Here you would integrate with an email service like EmailJS, Formspree, or your own backend
    // Example with EmailJS (you'd need to install and configure it):
    // emailjs.send('service_id', 'template_id', {
    //   customer_name: submission.customerInfo.name,
    //   customer_email: submission.customerInfo.email,
    //   project_details: JSON.stringify(submission),
    // }, 'public_key');
  };

  const handleAddJob = (job: Omit<CompletedJob, 'id'>) => {
    const newJob: CompletedJob = {
      ...job,
      id: Date.now().toString()
    };
    setJobs(prev => [...prev, newJob]);
  };

  const handleUpdateJob = (id: string, updates: Partial<CompletedJob>) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, ...updates } : job
    ));
  };

  const handleDeleteJob = (id: string) => {
    setJobs(prev => prev.filter(job => job.id !== id));
  };

  // Admin access (in production, this should be secured with proper authentication)
  const toggleAdminMode = () => {
    const password = prompt('Enter admin password:');
    if (password === 'admin123') {
      setIsAdminMode(!isAdminMode);
      if (!isAdminMode) {
        setCurrentSection('admin');
      } else {
        setCurrentSection('home');
      }
    } else if (password !== null) {
      alert('Incorrect password');
    }
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home':
        return <Hero onNavigate={handleNavigation} />;
      case 'services':
        return <Services onNavigate={handleNavigation} />;
      case 'gallery':
        return (
          <section className="py-20 bg-slate-800 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Gallery jobs={jobs} />
            </div>
          </section>
        );
      case 'submit-project':
        return (
          <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ProjectSubmissionForm onSubmit={handleProjectSubmission} />
            </div>
          </section>
        );
      case 'contact':
        return <Contact />;
      case 'admin':
        return isAdminMode ? (
          <section className="py-20 bg-slate-800 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AdminDashboard 
                jobs={jobs}
                onAddJob={handleAddJob}
                onUpdateJob={handleUpdateJob}
                onDeleteJob={handleDeleteJob}
              />
            </div>
          </section>
        ) : null;
      default:
        return <Hero onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Header 
        currentSection={currentSection} 
        onNavigate={handleNavigation} 
      />
      
      {renderCurrentSection()}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                  <div className="w-6 h-6 bg-white rounded-sm"></div>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  PowerStream Cleaners
                </span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Revolutionary power washing services combining cutting-edge technology with traditional craftsmanship. 
                Transform your property with precision and professionalism.
              </p>
              <div className="flex space-x-4">
                <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
                <span className="text-sm text-gray-500">Licensed & Insured</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>House Washing</li>
                <li>Commercial Cleaning</li>
                <li>Concrete Cleaning</li>
                <li>Fleet Washing</li>
                <li>Deck Restoration</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>(555) 123-WASH</li>
                <li>info@powerstreamcleaners.com</li>
                <li>Greater Boston Area</li>
                <li>
                  <button
                    onClick={toggleAdminMode}
                    className="text-xs text-gray-600 hover:text-cyan-400 transition-colors duration-300"
                  >
                    {isAdminMode ? 'Exit Admin' : 'Admin'}
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 mt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 PowerStream Cleaners. All rights reserved. | Professional Power Washing Services
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;