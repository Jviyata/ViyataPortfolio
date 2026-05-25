import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "skyalign-app",
    title: "SkyAlign",
    imageUrl: "/attached_assets/skylo_1779312553924.png",
    imageAlt: "SkyAlign satellite positioning and navigation app interface",
    tags: ["UX Research", "Product Thinking", "Interaction Design", "Cross-functional Collaboration"],
    description: "At Skylo Technologies, I embedded with the product team as a UX Design Intern, working on initiatives that required translating highly technical satellite infrastructure into clear, purposeful user experiences. My work spanned research synthesis, use case development, and product design — giving me hands-on exposure to the full arc of a design process within a fast-moving startup environment.",
    challenge: "Skylo's multicast satellite technology offers reliable connectivity in environments where traditional networks fail. The design challenge was not the technology itself — it was communicating its value clearly to diverse stakeholders, and making it accessible to users operating in demanding, low-connectivity conditions. My role was to bridge that gap.",
    solution: "I led two parallel workstreams: a series of use case studies grounding Skylo's product in real organizational contexts, and end-to-end UI design for SkyAlign — a mobile application that calculates satellite angle and direction based on the user's GPS coordinates. The design prioritized clarity and speed-of-use for a technical user in an outdoor, high-stakes context.",
    outcome: "This internship sharpened my ability to design under real constraints — technical complexity, diverse user contexts, and the pressure of a startup timeline. Switching to Data Visualization after this experience was a direct response to what I discovered: I wanted to not only design products but build them. SkyAlign becoming a fully realized, coded application is the clearest expression of that growth.",
    duration: "Summer 2023 · June – August",
    role: "UX Design Intern, Skylo Technologies",
    tools: ["Figma", "User Research", "Wireframing", "Prototyping", "User Story Analysis", "Agile / Scrum"],
    gallery: []
  },
  {
    id: "data-dashboard",
    title: "Music Emotion Research",
    imageUrl: "/attached_assets/music_dashboard_1779311233226.png",
    imageAlt: "DJ turntable and mixer representing music emotion research",
    tags: ["Streamlit", "Data Visualization", "Python", "Plotly"],
    description: "A web-based data visualization dashboard that explores how music affects human emotions. It transforms findings from an academic research study (181 participants, 400 song excerpts, 3,031 emotional annotations) into interactive charts that anyone can explore.",
    challenge: "Transform complex research statistics from an academic music-emotion study into visual, easy-to-understand charts. The dashboard needed to answer: Do different types of music make people feel different emotions?",
    solution: "Built a Streamlit application with Plotly visualizations featuring four core charts: Grouped Bar Chart (emotion percentages across genres), Radar Chart (male vs female responses), Heatmap (emotion correlations), and Multi-Line Chart (emotion timing peaks). Added sidebar filters for genre, gender, emotion selection, and time range.",
    outcome: "Key findings revealed: Classical music evokes strongest Calm and Nostalgic responses. Rock and Electronic trigger highest Energetic feelings. Women show stronger emotional sensitivity overall. Happy and Energetic emotions frequently appear together. Energetic feelings peak mid-song while Nostalgic feelings build toward the end.",
    duration: "2024",
    role: "Data Visualization Developer",
    tools: ["Streamlit", "Pandas", "Plotly", "NumPy", "Python", "Custom CSS"],
    liveUrl: "https://data-dashboard--viyatarutasart.replit.app",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  },
  {
    id: "royel-otis-tour-poster",
    title: "Royel Otis North American Tour Poster",
    imageUrl: "/attached_assets/cover.jpg",
    imageAlt: "Royel Otis North American Tour Poster design",
    tags: ["Graphic Design", "Typography", "Print Design"],
    description: "A bold concert poster design using striking color and typography to capture attention while reflecting an alternative aesthetic for maximum visual impact.",
    challenge: "Create a poster that stands out in crowded venues while clearly communicating tour information and maintaining strong visual hierarchy.",
    solution: "Used bold red (PANTONE 185 C) for maximum impact, paired with Forma DJR Display headlines and Chainprinter texture for an alternative feel. Added distressed elements inspired by 1960s psychedelic posters while keeping the layout clean and readable.",
    outcome: "Created a high-impact poster that effectively communicates event information while maintaining strong visual appeal. The design works across digital and print formats with excellent readability.",
    duration: "Spring 2024",
    role: "Visual Communication Designer",
    tools: ["Typography Design", "Color Theory", "Print Design", "Digital Optimization", "Brand Application"],
    gallery: [
      "/attached_assets/cover.jpg",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  },
  {
    id: "roomsync-app",
    title: "RoomSync",
    imageUrl: "/attached_assets/RMSY_1779311849022.png",
    imageAlt: "RoomSync web application interface for shared living management",
    tags: ["React Development", "UX Design", "User Research"],
    description: "A web application that addresses shared living challenges through centralized schedule management, guest tracking, and roommate communication tools.",
    challenge: "Research with 15 students revealed frequent conflicts around shared space usage (78% bathroom/kitchen overlap), unclear responsibilities (65% cleaning tension), and need for guest tracking (83% wanted non-intrusive visitor management).",
    solution: "Designed an intuitive React interface with interactive calendar, dashboard with color-coded priorities, and guest management tools. Focused on three key principles: friction reduction, quick interactions (under 30 seconds), and visual clarity through soft blues and warm neutrals.",
    outcome: "Delivered a complete application that achieved a 4.7/5 usability rating. Successfully demonstrated end-to-end product development from user research through deployment.",
    duration: "Spring 2025 (6 weeks)",
    role: "Full-Stack Developer & UX Designer",
    tools: ["React", "Tailwind CSS", "React Router", "Day.js", "Figma", "User Research"],
    gallery: [
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  },
  {
    id: "swiss-lockbox",
    title: "Swiss Lock Box Storage",
    imageUrl: "/attached_assets/swst_1779299645311.png",
    imageAlt: "Swiss Lock Box Storage — capstone website project for a local storage business",
    tags: ["UI/UX Design", "Web Development", "Capstone Project", "PMBOK"],
    description: "A 30-week group capstone project building a fully custom, mobile-friendly website for Swiss Lock Box Storage — a local storage company with no prior web presence. Working as the UI/UX Designer on a cross-functional team, the goal was to establish a professional online identity and connect potential clients directly to the RentCafe leasing platform.",
    challenge: "The client had no website and relied entirely on a third-party rental platform (RentCafe) with no personalization. Without a web presence, they struggled to build trust with potential customers and differentiate themselves as a legitimate local business.",
    solution: "Designed and developed a custom website using a 'Loose Scrum' methodology within the PMBOK framework. Assigned team roles by strength (Front-end, Back-end, UI/UX, Animation), managed scope with a WBS to avoid feature creep, and held regular client check-ins throughout the 30-week timeline.",
    outcome: "Delivered a fully functional, hosted website with a clean handoff — including asset transfer and client training. The client approved the final product and gained full ownership. The site is live at swisslockbox.vercel.app.",
    duration: "30 Weeks (Capstone)",
    role: "UI/UX Designer",
    tools: ["Figma", "HTML/CSS", "JavaScript", "PMBOK", "Agile / Loose Scrum", "MS Teams", "WBS Planning"],
    liveUrl: "https://swisslockbox.vercel.app/",
    gallery: [
      "/attached_assets/swiiscover_1775578152960.png",
    ]
  },
  {
    id: "maya-fairy-environment",
    title: "Maya Fairy Environment",
    imageUrl: "/attached_assets/Screenshot_2026-05-20_at_6.36.12_PM_1779327387036.png",
    imageAlt: "Maya Fairy Environment — 3D tabletop fantasy world",
    tags: ["Autodesk Maya", "3D Modeling", "Experience Design", "Environmental Storytelling"],
    description: "A stylized fantasy tabletop environment designed in Autodesk Maya exploring immersive world-building, interaction-focused design, and iterative creative development through a toy-inspired play experience.",
    challenge: "Design a marketable children's toy-table environment that balanced creativity, interaction, and visual cohesion — transforming an initial concept into a fully realized miniature world through structured iteration, technical refinement, and experience-driven design decisions.",
    solution: "The environment combines modular object development, kinetic interaction systems, texture experimentation, and environmental storytelling to create a cohesive world resembling a professionally designed toy experience. Development followed a phased workflow from concept blockouts through UV mapping, texturing, and final rendering.",
    outcome: "A fully realized fantasy tabletop environment combining stylized modeling, immersive storytelling, and interaction-focused design. The project demonstrates iterative creative development, systems-oriented thinking, modular environment design, and technical Maya workflows.",
    duration: "2025",
    role: "Environment Designer · 3D Modeler · Texture Artist · Visual Development",
    tools: ["Autodesk Maya", "UV Mapping", "Texture Mapping", "Rendering", "Sketchfab"],
    gallery: []
  },
  {
    id: "sales-dashboard",
    title: "Electronics Sales Dashboard",
    imageUrl: "/attached_assets/ales-nesetril-Im7lZjxeLhg-unsplash_1750177954476.jpg",
    imageAlt: "Electronics sales dashboard analyzing $64M in sales data with comprehensive insights",
    tags: ["Data Analysis", "Tableau", "Business Intelligence"],
    description: "A comprehensive Tableau dashboard analyzing 12 months of electronics sales data from Kaggle that transforms $64 million in revenue data into actionable business intelligence, revealing seasonal trends, product performance patterns, regional market opportunities, and customer purchasing behaviors through interactive visualizations.",
    challenge: "Need to identify critical trends, understand customer preferences, and highlight operational improvement opportunities from complex sales transaction data spanning multiple product categories and shipping methods.",
    solution: "Created an interactive Tableau dashboard with four strategic visualization sections: Total Sales Distribution, Purchase Quantity Over Time, Shipping Preferences Analysis, and Order Status Tracking. Each section provides actionable insights for data-driven decision making.",
    outcome: "Revealed smartphones dominate revenue at 34% of $64M total sales\nIdentified 33% order cancellation rate as major revenue recovery opportunity\nUncovered seasonal patterns and customer shipping preferences by product value\nProvided clear strategic recommendations for inventory and fulfillment optimization",
    duration: "Data Analysis Project",
    role: "Data Analyst & Visualization Designer",
    tools: ["Tableau", "Kaggle Dataset", "Data Analysis", "Business Intelligence"],
    liveUrl: "https://public.tableau.com/app/profile/sweatha.pavar/viz/ElectronicSalesDashboard_17502927542810/Dashboard12?publish=yes",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  }
];

export const specialties = [
  "UX Design",
  "Data Visualization",
  "User Research",
  "Information Design"
];

export const socialLinks = [
  {
    name: "LinkedIn",
    url: "#",
    icon: "ri-linkedin-fill"
  },
  {
    name: "Behance",
    url: "#",
    icon: "ri-behance-line"
  },
  {
    name: "Email",
    url: "mailto:hello@viyataruta.com",
    icon: "ri-mail-line",
    label: "hello@viyataruta.com"
  }
];
