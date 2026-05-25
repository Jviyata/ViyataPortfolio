import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { X, ArrowLeft, ArrowRight } from "lucide-react";

// Gallery images from your attached assets
const galleryImages = [
  {
    id: 1,
    src: "/attached_assets/cover.jpg",
    alt: "Royel Otis North American Tour Poster",
    category: "Visual Design",
    title: "Royel Otis Tour Poster"
  },
  {
    id: 2,
    src: "/attached_assets/Screenshot 2025-05-30 at 1.29.07 PM.png",
    alt: "RoomSync Application Branding",
    category: "Digital Design",
    title: "RoomSync Branding"
  },
  {
    id: 3,
    src: "/attached_assets/Skyalign.png",
    alt: "SkyAlign Mobile Application Interface",
    category: "UX/UI Design",
    title: "SkyAlign App Interface"
  },
  {
    id: 4,
    src: "/attached_assets/dashboard.png",
    alt: "RoomSync Dashboard Wireframe",
    category: "UX/UI Design",
    title: "Dashboard Design"
  },
  {
    id: 5,
    src: "/attached_assets/reminders.png",
    alt: "RoomSync Reminders Interface",
    category: "UX/UI Design",
    title: "Reminders Interface"
  },
  {
    id: 6,
    src: "/attached_assets/vistor.png",
    alt: "RoomSync Visitor Management",
    category: "UX/UI Design",
    title: "Visitor Management"
  },
  {
    id: 7,
    src: "/attached_assets/blondie-poster.jpeg",
    alt: "Blondie Concert Poster",
    category: "Visual Design",
    title: "Blondie Poster"
  },
  {
    id: 8,
    src: "/attached_assets/nina-miles-poster.jpeg",
    alt: "Nina Simone & Miles Davis Concert Poster",
    category: "Visual Design",
    title: "Nina Simone & Miles Davis Poster"
  }
];

const categories = ["All", "Visual Design", "UX/UI Design", "Digital Design"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (imageId: number) => {
    setSelectedImage(imageId);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredImages[newIndex].id);
  };

  const selectedImageData = selectedImage 
    ? galleryImages.find(img => img.id === selectedImage)
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-20 px-4 py-12 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              A collection of my design work across various projects and mediums
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                className="group relative overflow-hidden bg-secondary cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                onClick={() => openLightbox(image.id)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="font-semibold">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Lightbox */}
      {selectedImage && selectedImageData && (
        <motion.div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl max-h-full">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
            >
              <ArrowRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <img
              src={selectedImageData.src}
              alt={selectedImageData.alt}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Image info */}
            <div className="absolute bottom-4 left-4 right-4 text-center text-white">
              <h3 className="text-xl font-semibold mb-1">{selectedImageData.title}</h3>
              <p className="text-sm opacity-90">{selectedImageData.category}</p>
            </div>
          </div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}