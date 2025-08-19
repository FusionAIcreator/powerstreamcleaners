import React, { useState } from 'react';
import { Upload, Trash2, Edit, Plus, Save, X, Image as ImageIcon } from 'lucide-react';
import { CompletedJob } from '../types';

interface AdminDashboardProps {
  jobs: CompletedJob[];
  onAddJob: (job: Omit<CompletedJob, 'id'>) => void;
  onUpdateJob: (id: string, job: Partial<CompletedJob>) => void;
  onDeleteJob: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  jobs,
  onAddJob,
  onUpdateJob,
  onDeleteJob
}) => {
  const [isAddingJob, setIsAddingJob] = useState(false);
  const [editingJob, setEditingJob] = useState<string | null>(null);
  const [newJob, setNewJob] = useState<Omit<CompletedJob, 'id'>>({
    title: '',
    description: '',
    category: '',
    images: [],
    completedDate: new Date(),
    location: ''
  });

  const categories = ['Residential', 'Commercial', 'Concrete', 'Fleet', 'Deck', 'Industrial'];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, jobId?: string) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        if (jobId) {
          // Update existing job
          const job = jobs.find(j => j.id === jobId);
          if (job) {
            onUpdateJob(jobId, {
              images: [...job.images, imageUrl]
            });
          }
        } else {
          // Add to new job
          setNewJob(prev => ({
            ...prev,
            images: [...prev.images, imageUrl]
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmitNewJob = () => {
    if (!newJob.title || !newJob.description || !newJob.category) {
      alert('Please fill in all required fields');
      return;
    }
    
    onAddJob(newJob);
    setNewJob({
      title: '',
      description: '',
      category: '',
      images: [],
      completedDate: new Date(),
      location: ''
    });
    setIsAddingJob(false);
  };

  const removeImage = (imageUrl: string, jobId?: string) => {
    if (jobId) {
      const job = jobs.find(j => j.id === jobId);
      if (job) {
        onUpdateJob(jobId, {
          images: job.images.filter(img => img !== imageUrl)
        });
      }
    } else {
      setNewJob(prev => ({
        ...prev,
        images: prev.images.filter(img => img !== imageUrl)
      }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white">Gallery Management</h2>
        <button
          onClick={() => setIsAddingJob(true)}
          className="flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Project
        </button>
      </div>

      {/* Add New Job Form */}
      {isAddingJob && (
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-white">Add New Project</h3>
            <button
              onClick={() => setIsAddingJob(false)}
              className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Project Title *</label>
              <input
                type="text"
                value={newJob.title}
                onChange={(e) => setNewJob(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter project title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category *</label>
              <select
                value={newJob.category}
                onChange={(e) => setNewJob(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
              <input
                type="text"
                value={newJob.location}
                onChange={(e) => setNewJob(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                placeholder="City, State"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Completion Date</label>
              <input
                type="date"
                value={newJob.completedDate.toISOString().split('T')[0]}
                onChange={(e) => setNewJob(prev => ({ ...prev, completedDate: new Date(e.target.value) }))}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
            <textarea
              rows={3}
              value={newJob.description}
              onChange={(e) => setNewJob(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
              placeholder="Describe the project..."
            />
          </div>

          {/* Image Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Project Images</label>
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-cyan-500 transition-colors duration-300">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleImageUpload(e)}
                className="hidden"
                id="new-job-upload"
              />
              <label htmlFor="new-job-upload" className="cursor-pointer">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-300 mb-2">Upload project images</p>
                <p className="text-sm text-gray-500">Click to select multiple images</p>
              </label>
            </div>

            {newJob.images.length > 0 && (
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-4">
                {newJob.images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg border border-slate-600"
                    />
                    <button
                      onClick={() => removeImage(image)}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-300"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <button
              onClick={() => setIsAddingJob(false)}
              className="px-6 py-3 border border-slate-600 text-gray-300 rounded-lg hover:border-gray-400 hover:text-white transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitNewJob}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <Save className="w-5 h-5 mr-2" />
              Add Project
            </button>
          </div>
        </div>
      )}

      {/* Existing Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">{job.title}</h3>
                <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-full text-sm border border-cyan-500/30">
                  {job.category}
                </span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setEditingJob(editingJob === job.id ? null : job.id)}
                  className="p-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onDeleteJob(job.id)}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors duration-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-gray-400 mb-4">{job.description}</p>

            {job.location && (
              <p className="text-gray-500 text-sm mb-4">{job.location}</p>
            )}

            {/* Images */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-300">Images ({job.images.length})</span>
                <div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, job.id)}
                    className="hidden"
                    id={`upload-${job.id}`}
                  />
                  <label
                    htmlFor={`upload-${job.id}`}
                    className="flex items-center px-3 py-1 text-sm bg-slate-800 text-gray-300 rounded cursor-pointer hover:bg-slate-700 transition-colors duration-300"
                  >
                    <Upload className="w-4 h-4 mr-1" />
                    Add Images
                  </label>
                </div>
              </div>

              {job.images.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {job.images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image}
                        alt={`${job.title} ${index + 1}`}
                        className="w-full h-20 object-cover rounded border border-slate-600"
                      />
                      <button
                        onClick={() => removeImage(image, job.id)}
                        className="absolute -top-1 -right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-300"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-500 text-sm text-center py-4 border border-dashed border-slate-600 rounded">
                  No images uploaded yet
                </div>
              )}
            </div>

            <div className="text-sm text-gray-500">
              Completed: {job.completedDate.toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-16">
          <ImageIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No projects yet</h3>
          <p className="text-gray-500 mb-6">Start building your portfolio by adding your first completed project.</p>
          <button
            onClick={() => setIsAddingJob(true)}
            className="flex items-center mx-auto px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add First Project
          </button>
        </div>
      )}
    </div>
  );
};