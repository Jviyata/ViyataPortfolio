import { motion } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { projects } from '@/lib/data';

// Combined gallery data including main projects and process photos
const galleryItems = [
  // Main Projects - categorized by type
  {
    id: `project-${projects[0].id}`, // Royel Otis
    src: projects[0].imageUrl,
    alt: projects[0].imageAlt,
    title: projects[0].title,
    description: projects[0].description,
    category: "Design Projects",
    tags: projects[0].tags,
    isProject: false
  },
  {
    id: `project-${projects[1].id}`, // RoomSync
    src: projects[1].imageUrl,
    alt: projects[1].imageAlt,
    title: projects[1].title,
    description: projects[1].description,
    category: "Code,Design Projects",
    tags: projects[1].tags,
    isProject: false
  },

  {
    id: `project-${projects[2].id}`, // Sales Dashboard
    src: projects[2].imageUrl,
    alt: projects[2].imageAlt,
    title: projects[2].title,
    description: projects[2].description,
    category: "Data Visualization",
    tags: projects[2].tags,
    isProject: false
  },
  {
    id: `project-${projects[3].id}`, // SkyAlign
    src: projects[3].imageUrl,
    alt: projects[3].imageAlt,
    title: projects[3].title,
    description: projects[3].description,
    category: "Code,Design Projects",
    tags: projects[3].tags,
    isProject: false
  },


  // Additional Projects
  {
    id: "ecommerce-analytics",
    src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "E-commerce analytics dashboard",
    title: "E-commerce Analytics Platform",
    description: "Custom analytics dashboard for online retail performance tracking",
    category: "Data Visualization",
    tags: ["Analytics", "E-commerce"],
    isProject: false
  },
  {
    id: "food-delivery-app",
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Food delivery mobile app interface",
    title: "FoodRunner Mobile App",
    description: "Complete UX/UI design for a local food delivery platform",
    category: "Code,Design Projects",
    tags: ["Mobile App", "UX Design"],
    isProject: false
  },
  {
    id: "fitness-tracker",
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Fitness tracking application",
    title: "FitTrack Web Application",
    description: "React-based fitness tracking app with data visualization",
    category: "Code,Data Visualization",
    tags: ["React", "Health Tech"],
    isProject: false
  },
  {
    id: "museum-kiosk",
    src: "https://images.unsplash.com/photo-1594736797933-d0a8ba8d3b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Interactive museum kiosk interface",
    title: "Museum Interactive Kiosk",
    description: "Touch-screen interface design for art museum visitor experience",
    category: "Design Projects",
    tags: ["Interactive Design", "UI/UX"],
    isProject: false
  },
  {
    id: "financial-reports",
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Financial reporting dashboard",
    title: "Financial Reports Dashboard",
    description: "Automated financial reporting system with interactive charts",
    category: "Data Visualization",
    tags: ["Finance", "Reporting"],
    isProject: false
  },
  {
    id: "learning-platform",
    src: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Online learning platform interface",
    title: "EduConnect Learning Platform",
    description: "Full-stack educational platform with progress tracking",
    category: "Code,Design Projects",
    tags: ["Education", "Full-Stack"],
    isProject: false
  },
  {
    id: "travel-booking",
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Travel booking website design",
    title: "TravelEase Booking System",
    description: "Modern travel booking interface with seamless user experience",
    category: "Design Projects",
    tags: ["Travel", "Booking UI"],
    isProject: false
  },
  {
    id: "inventory-system",
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Inventory management system",
    title: "Smart Inventory Manager",
    description: "Real-time inventory tracking with predictive analytics",
    category: "Code,Data Visualization",
    tags: ["Inventory", "Analytics"],
    isProject: false
  }
];

const categories = ["All", "Code", "Data Visualization", "Design Projects"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category.includes(selectedCategory));

  const openLightbox = (imageId: string) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    } else {
      newIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredItems[newIndex].id);
  };

  const selectedImageData = selectedImage 
    ? galleryItems.find(item => item.id === selectedImage)
    : null;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Portfolio Hero Section */}
      <section className="relative py-20 bg-background overflow-hidden pt-32">
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary">
              Portfolio Gallery
            </h1>
            <div className="w-24 h-1 bg-white mx-auto rounded-full mb-6" />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed"
            >
              Explore my complete design journey - from finished projects to behind-the-scenes creative process.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main Gallery Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-12"
          >
            <div className="flex flex-wrap gap-3 bg-background/50 backdrop-blur-md rounded-full p-2 border border-border">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-white text-black shadow-lg'
                      : 'text-foreground/70 hover:text-foreground hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="relative group cursor-pointer hover:z-10"
                onClick={() => openLightbox(item.id)}
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-75"
                    loading="lazy"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                  
                  {/* Minimal hover indicator */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Lightbox */}
          {selectedImage && selectedImageData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <div className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center">
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-md rounded-full p-2 text-white hover:bg-white/30 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('prev');
                  }}
                  className="absolute left-4 z-10 bg-white/20 backdrop-blur-md rounded-full p-3 text-white hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateImage('next');
                  }}
                  className="absolute right-4 z-10 bg-white/20 backdrop-blur-md rounded-full p-3 text-white hover:bg-white/30 transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Image */}
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={selectedImageData.src}
                  alt={selectedImageData.alt}
                  className="max-w-full max-h-full object-contain shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />

                {/* Image Info */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-md px-6 py-4 text-white text-center max-w-md">
                  <div className="text-lg font-semibold mb-1">{selectedImageData.title}</div>
                  <div className="text-sm opacity-90 mb-2">{selectedImageData.description}</div>
                  <div className="text-xs bg-white/20 rounded-full px-3 py-1 inline-block">
                    {selectedImageData.category}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}