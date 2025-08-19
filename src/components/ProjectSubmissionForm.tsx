import React, { useState } from 'react';
import { Upload, X, Check, AlertCircle, Camera, Send } from 'lucide-react';
import { ProjectSubmission, FormErrors } from '../types';

interface ProjectSubmissionFormProps {
  onSubmit: (submission: ProjectSubmission) => void;
}

export const ProjectSubmissionForm: React.FC<ProjectSubmissionFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    customerInfo: {
      name: '',
      phone: '',
      email: '',
      address: ''
    },
    projectDetails: {
      type: '',
      scope: '',
      timeline: '',
      requirements: ''
    }
  });
  
  const [photos, setPhotos] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const projectTypes = [
    'Residential House Washing',
    'Commercial Building',
    'Driveway & Concrete',
    'Deck & Patio',
    'Fleet/Vehicle Washing',
    'Fence Cleaning',
    'Roof Cleaning',
    'Other/Custom Project'
  ];

  const timelines = [
    'ASAP (Emergency)',
    'Within 1 week',
    'Within 2 weeks',
    'Within 1 month',
    'Flexible timing'
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Customer Info Validation
    if (!formData.customerInfo.name.trim()) newErrors.name = 'Name is required';
    if (!formData.customerInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.customerInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.customerInfo.address.trim()) newErrors.address = 'Address is required';

    // Project Details Validation
    if (!formData.projectDetails.type) newErrors.type = 'Please select a project type';
    if (!formData.projectDetails.scope.trim()) newErrors.scope = 'Project description is required';
    if (!formData.projectDetails.timeline) newErrors.timeline = 'Please select a timeline';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string, section: 'customerInfo' | 'projectDetails') => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => 
      file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024 // 10MB limit
    );
    
    if (validFiles.length !== files.length) {
      alert('Some files were not added. Please ensure all files are images under 10MB.');
    }
    
    setPhotos(prev => [...prev, ...validFiles].slice(0, 10)); // Max 10 photos
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const submission: ProjectSubmission = {
        id: Date.now().toString(),
        customerInfo: formData.customerInfo,
        projectDetails: formData.projectDetails,
        photos,
        submittedAt: new Date(),
        status: 'pending'
      };
      
      onSubmit(submission);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-16">
        <div className="p-4 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full w-fit mx-auto mb-6">
          <Check className="w-12 h-12 text-green-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Request Submitted Successfully!</h3>
        <p className="text-gray-400 mb-6">
          Thank you for choosing PowerStream Cleaners. We'll review your project details and get back to you within 24 hours with a detailed quote.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              customerInfo: { name: '', phone: '', email: '', address: '' },
              projectDetails: { type: '', scope: '', timeline: '', requirements: '' }
            });
            setPhotos([]);
          }}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Get Your Free Quote
          </span>
        </h2>
        <p className="text-xl text-gray-400">
          Tell us about your project and we'll provide a detailed estimate within 24 hours
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Customer Information */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8">
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</div>
            Contact Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.customerInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value, 'customerInfo')}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                  errors.name ? 'border-red-500' : 'border-slate-600'
                }`}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
              <input
                type="tel"
                value={formData.customerInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value, 'customerInfo')}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                  errors.phone ? 'border-red-500' : 'border-slate-600'
                }`}
                placeholder="(555) 123-4567"
              />
              {errors.phone && (
                <p className="mt-2 text-sm text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
              <input
                type="email"
                value={formData.customerInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value, 'customerInfo')}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                  errors.email ? 'border-red-500' : 'border-slate-600'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Service Address *</label>
              <input
                type="text"
                value={formData.customerInfo.address}
                onChange={(e) => handleInputChange('address', e.target.value, 'customerInfo')}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                  errors.address ? 'border-red-500' : 'border-slate-600'
                }`}
                placeholder="123 Main St, City, State, ZIP"
              />
              {errors.address && (
                <p className="mt-2 text-sm text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.address}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8">
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">2</div>
            Project Details
          </h3>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Project Type *</label>
                <select
                  value={formData.projectDetails.type}
                  onChange={(e) => handleInputChange('type', e.target.value, 'projectDetails')}
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                    errors.type ? 'border-red-500' : 'border-slate-600'
                  }`}
                >
                  <option value="">Select project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.type && (
                  <p className="mt-2 text-sm text-red-400 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.type}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Timeline *</label>
                <select
                  value={formData.projectDetails.timeline}
                  onChange={(e) => handleInputChange('timeline', e.target.value, 'projectDetails')}
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 ${
                    errors.timeline ? 'border-red-500' : 'border-slate-600'
                  }`}
                >
                  <option value="">Select timeline</option>
                  {timelines.map((timeline) => (
                    <option key={timeline} value={timeline}>{timeline}</option>
                  ))}
                </select>
                {errors.timeline && (
                  <p className="mt-2 text-sm text-red-400 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.timeline}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Project Description *</label>
              <textarea
                rows={4}
                value={formData.projectDetails.scope}
                onChange={(e) => handleInputChange('scope', e.target.value, 'projectDetails')}
                className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none ${
                  errors.scope ? 'border-red-500' : 'border-slate-600'
                }`}
                placeholder="Please describe the areas that need cleaning, approximate size, and any specific concerns..."
              />
              {errors.scope && (
                <p className="mt-2 text-sm text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.scope}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Special Requirements</label>
              <textarea
                rows={3}
                value={formData.projectDetails.requirements}
                onChange={(e) => handleInputChange('requirements', e.target.value, 'projectDetails')}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Any special requirements, access restrictions, or additional notes..."
              />
            </div>
          </div>
        </div>

        {/* Photo Upload */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8">
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">3</div>
            Project Photos (Optional)
          </h3>
          
          <div className="space-y-6">
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-cyan-500 transition-colors duration-300">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-300 mb-2">Upload project photos</p>
                <p className="text-sm text-gray-500">
                  Drag and drop or click to select images (Max 10 photos, 10MB each)
                </p>
              </label>
            </div>

            {photos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {photos.map((photo, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(photo)}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-slate-600"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Submitting Request...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Submit Project Request
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};