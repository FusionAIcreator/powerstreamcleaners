import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CompletedJob } from '../types';

interface GalleryProps {
  jobs: CompletedJob[];
}

export const Gallery: React.FC<GalleryProps> = ({ jobs }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Sample data - in a real app, this would come from props or API
  const sampleJobs: CompletedJob[] = [
    {
      id: '1',
      title: 'Modern Home Exterior Cleaning',
      description: 'Complete house washing with soft wash system, removing years of dirt and mildew.',
      category: 'Residential',
      images: [
        'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-15'),
      location: 'Springfield, MA'
    },
    {
      id: '2',
      title: 'Commercial Building Restoration',
      description: 'Professional office building exterior cleaning and restoration project.',
      category: 'Commercial',
      images: [
        'https://images.pexels.com/photos/2157404/pexels-photo-2157404.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-10'),
      location: 'Boston, MA'
    },
    {
      id: '3',
      title: 'Concrete Driveway Transformation',
      description: 'Heavy-duty concrete cleaning removing oil stains and restoring original appearance.',
      category: 'Concrete',
      images: [
        'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-08'),
      location: 'Worcester, MA'
    },
    {
      id: '4',
      title: 'Fleet Vehicle Deep Clean',
      description: 'Complete fleet washing service for delivery trucks and commercial vehicles.',
      category: 'Fleet',
      images: [
        'https://images.pexels.com/photos/3156482/pexels-photo-3156482.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2882234/pexels-photo-2882234.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-05'),
      location: 'Hartford, CT'
    },
    {
      id: '5',
      title: 'Deck Restoration Project',
      description: 'Complete deck cleaning and preparation for staining, removing weathering and mold.',
      category: 'Deck',
      images: [
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-03'),
      location: 'Northampton, MA'
    },
    {
      id: '6',
      title: 'Industrial Equipment Cleaning',
      description: 'Heavy machinery and equipment cleaning for construction company.',
      category: 'Industrial',
      images: [
        'https://images.pexels.com/photos/3862365/pexels-photo-3862365.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      completedDate: new Date('2024-01-01'),
      location: 'Providence, RI'
    }
  ];

  const allJobs = jobs.length > 0 ? jobs : sampleJobs;
  const categories = ['All', ...Array.from(new Set(allJobs.map(job => job.category)))];
  
  const filteredJobs = selectedCategory === 'All' 
    ? allJobs 
    : allJobs.filter(job => job.category === selectedCategory);

  const allImages = filteredJobs.flatMap(job => 
    job.images.map(image => ({ url: image, job }))
  );

  const openImageModal = (imageUrl: string) => {
    const imageIndex = allImages.findIndex(img => img.url === imageUrl);
    setCurrentImageIndex(imageIndex);
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev' 
      ? (currentImageIndex - 1 + allImages.length) % allImages.length
      : (currentImageIndex + 1) % allImages.length;
    
    setCurrentImageIndex(newIndex);
    setSelectedImage(allImages[newIndex].url);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Our Completed Projects
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          See the transformative results of our professional power washing services across residential, commercial, and industrial projects.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-cyan-400 border border-slate-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="group bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105"
          >
            <div className="relative overflow-hidden">
              <img
                src={job.images[0]}
                alt={job.title}
                className="w-full h-64 object-cover cursor-pointer group-hover:scale-110 transition-transform duration-500"
                onClick={() => openImageModal(job.images[0])}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {job.images.length > 1 && (
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white text-sm px-2 py-1 rounded">
                  +{job.images.length - 1} more
                </div>
              )}
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                {job.title}
              </h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                {job.description}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
                  {job.category}
                </span>
                <span className="text-gray-500">
                  {job.completedDate.toLocaleDateString()}
                </span>
              </div>
              {job.location && (
                <p className="text-gray-500 text-sm mt-2">{job.location}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-16">
          <p className="text-xl text-gray-400">No projects found in this category.</p>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-5xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            
            <img
              src={selectedImage}
              alt="Project detail"
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            
            {allImages.length > 1 && (
              <>
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-all duration-300"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-all duration-300"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full">
              {currentImageIndex + 1} of {allImages.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};