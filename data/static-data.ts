// Static data for the research project website
// This replaces the dynamic database content

export interface StaticDocument {
  id: number;
  title: string;
  date: string;
  original_filename: string;
  file_path: string;
  size: string;
  type: string;
}

export interface StaticPresentation {
  id: number;
  title: string;
  date: string;
  slides: number;
  original_filename: string;
  file_path: string;
  size: string;
  type: string;
}

export interface StaticTeamMember {
  id: number;
  name: string;
  role: string;
  email: string;
  bio: string;
  image_path?: string;
  order_index: number;
  is_active: boolean;
}

export interface ResearchContent {
  id: string;
  title: string;
  content: string;
}

export interface HomePageContent {
  id: string;
  title: string;
  abstract: string;
  hero_image_path: string;
  hero_image_alt: string;
  background_image_path: string;
  background_image_alt: string;
  image_text_overlay: string;
}

// Static documents data
export const staticDocuments: StaticDocument[] = [
  {
    id: 1,
    title: "Research_Paper",
    date: "2024-10-26",
    original_filename: "ResearchPaper.pdf",
    file_path: "/static-files/documents/ResearchPaper.pdf",
    size: "613 KB",
    type: "application/pdf"
  },
  {
    id: 2,
    title: "Research_Finale_Report",
    date: "2024-10-26",
    original_filename: "RESEARCH_REPORT_FINALE.pdf",
    file_path: "/static-files/documents/RESEARCH_REPORT_FINALE.pdf",
    size: "956 KB",
    type: "application/pdf"
  },
  {
    id: 3,
    title: "Charter Form",
    date: "2025-01-07",
    original_filename: "CharterForm.pdf",
    file_path: "/static-files/documents/CharterForm.pdf",
    size: "210 KB",
    type: "application/pdf"
  },
  {
    id: 4,
    title: "Individual Report-Group Leader",
    date: "2025-10-05",
    original_filename: "Invidual Report _ IT21827730.pdf",
    file_path: "/static-files/documents/Invidual Report _ IT21827730.pdf",
    size: "610 KB",
    type: "application/pdf"
  },
  {
    id: 5,
    title: "Individual Report-Member 02",
    date: "2025-10-05",
    original_filename: "RESEARCH_REPORT-IT21831522.pdf",
    file_path: "/static-files/documents/RESEARCH_REPORT-IT21831522.pdf",
    size: "557 KB",
    type: "application/pdf"
  }
];

// Static presentations data
export const staticPresentations: StaticPresentation[] = [
  {
    id: 1,
    title: "Project Proposal Presentation",
    date: "2024-09-15",
    slides: 25,
    original_filename: "ProposalPresentation.pptx",
    file_path: "/static-files/presentations/ProposalPresentation.pptx",
    size: "8.2 MB",
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  },
  {
    id: 2,
    title: "Progress Presentation 01",
    date: "2024-10-10",
    slides: 30,
    original_filename: "ProgressPresentation01.pptx",
    file_path: "/static-files/presentations/ProgressPresentation01.pptx",
    size: "10.5 MB",
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  },
  {
    id: 3,
    title: "Progress Presentation 02",
    date: "2024-10-25",
    slides: 35,
    original_filename: "Progress Presentation 02.pptx",
    file_path: "/static-files/presentations/Progress Presentation 02.pptx",
    size: "27.5 MB",
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  },
  {
    id: 4,
    title: "Final Presentation",
    date: "2025-10-29",
    slides: 67,
    original_filename: "Final Presenatation.pptx",
    file_path: "/static-files/presentations/Final Presenatation.pptx",
    size: "38.6 MB",
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  }
];

// Static team members data
export const staticTeamMembers: StaticTeamMember[] = [
  {
    id: 1,
    name: "Mr.Ishara Gamage",
    role: "Supervisor",
    email: "ishara.g@sliit.lk",
    bio: "Senior Lecturer of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/placeholder.jpg",
    order_index: 1,
    is_active: true
  },
  {
    id: 2,
    name: "Mr.Nushkan Nismi",
    role: "Co-Supervisor",
    email: "nushkan.n@sliit.lk",
    bio: "Lecturer of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/placeholder.jpg",
    order_index: 2,
    is_active: true
  },
  {
    id: 3,
    name: "Udyani Erandika",
    role: "Team Leader",
    email: "udynierandika@gmail.com",
    bio: "Undergraduate Student of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/ue.jpeg",
    order_index: 3,
    is_active: true
  },
  {
    id: 4,
    name: "Sewmini Herath",
    role: "2nd Member",
    email: "sewminiherath999@gmail.com",
    bio: "Undergraduate Student of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/se.jpeg",
    order_index: 4,
    is_active: true
  },
  {
    id: 5,
    name: "Nelaka Soyza",
    role: "3rd Member",
    email: "nelakasoyza@gmail.com",
    bio: "Undergraduate Student of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/ne.jpeg",
    order_index: 5,
    is_active: true
  },
  {
    id: 6,
    name: "Chamika Hapangama",
    role: "4th Member",
    email: "csahan585@gmail.com",
    bio: "Undergraduate Student of Sri Lanka Institute of Information Technology",
    image_path: "/static-files/team/ch.jpeg",
    order_index: 6,
    is_active: true
  }
];

// Research content data
export const researchContent: ResearchContent[] = [
  {
    id: "literature-survey",
    title: "Literature Survey",
    content: `Since VR meditation can enhance mental health, reduce stress, and improve emotional control, it has attracted considerable focus. The immersive Virtual reality environments are beneficial compared to traditional ones because they assist users to reach a meditative state and reduce distractions [1]. Incidentally, it has been found that VR meditation is a great stress reduction and a relaxation technology [2].

Biofeedback is integrated with meditation by providing measurable information on physiological changes so that the process can be more effective. Heart Rate Variability is the accurate measure of autonomic nervous system functioning and stress management [3]. Research indicates that HRV biofeedback increases stress and anxiety resilience and relaxation [4]. Scientists can now record physiological information in real-time through cheap technology such as pulse sensors made with Arduino boards that democratize access to biofeedback apps [5].

It is on this basis that the VR meditation experience at the Ruwanweli Maha Seya cleaves together physiological wellness and spiritual significance by incorporating into a culturally immersive environment the HRV tracking.

One of the main elements of the VR system's efficacy is the usability of its User Interface. The problem with the User Interface is that they may lead to cognitive overload and disruption at the level of immersion. In a study, usability directly influences the acceptance of VR technologies by users [6]. The readability of navigation and cultural-appropriate design significantly contribute to the user interaction and learning outcomes in VR heritage apps [7].

Also, the issue of ease access and inclusion remains a key part of VR user interface design. To ensure that the interface becomes widespread and argue that interface must be user friendly within different tiers of technical literacy [8]. The optimization of UI in the Anuradhapura Atamasthana VR project will ensure that inexperienced and experienced users will be able to interact with the historical sites in a natural way, thus, improving general usability and immersion.`
  },
  {
    id: "research-gap",
    title: "Research Gap",
    content: `Virtual Reality (VR) has been developed as a powerful tool to be used in human computer interaction, education, wellness, and cultural heritage. Despite its potential, there are still several limitations for its application in culturally relevant settings such as the Atamasthana in Anuradhapura. This project will fill major gaps in prior research by bringing together four components that are strongly interdependent: performance of the 3D model, integration of an AI Chabot, VR meditation with biofeedback, and optimization of the User Interface.`
  },
  {
    id: "research-problem",
    title: "Research Problem",
    content: `• How does VR based meditation in cultural and spiritual sites influence user calmness and focus?
• What physiological changes (HR, HRV) occur before and after a five minute VR meditation session in cultural and spiritual sites?
• Can VR meditation serve as both a wellness tool and cultural and spiritual preservation medium?
• How does UI optimization benefit user immersion and interaction for religious VR heritage experience?
• What are the most culturally and intuitive UI components for Sri Lankan Buddhist users in VR environments?
• How do interactive components (e.g., offerings, environment adjustments) influence user satisfaction and cultural relevance?
• How can design strategies produce accessibility and usability for a wide and potentially new population of VR users?
• How can immersive 3D VR reconstructions of the Atamasthana enhance cultural and historical engagement for diverse audiences?
• How effective is a multilingual AI-powered NLP chatbot in providing context-aware, real-time interaction within the VR heritage environment?
• How does polygon count affect the real-time performance of VR applications in terms of frame rate, latency, and system resource usage?
• What does the maximum polygon count that can be used in a VR environment before noticeable performance degradation occurs on various hardware platforms?
• What are the trade-offs between visual fidelity and system performance when using 3D models with varying polygon counts in VR?`
  },
  {
    id: "research-objectives",
    title: "Research Objectives",
    content: `The primary objectives of this research project are:

1. To develop an immersive VR meditation experience at the Ruwanweli Maha Seya that combines physiological wellness with spiritual significance through HRV tracking.

2. To create culturally appropriate and intuitive UI components for Sri Lankan Buddhist users in VR environments, ensuring accessibility for users with varying technical literacy levels.

3. To optimize 3D model performance in VR applications by determining the maximum polygon count before noticeable performance degradation occurs across different hardware platforms.

4. To integrate an AI-powered NLP chatbot that provides context-aware, real-time interaction within the VR heritage environment, supporting multilingual capabilities.

5. To evaluate the effectiveness of VR meditation as both a wellness tool and cultural preservation medium through physiological measurements and user satisfaction studies.

6. To enhance cultural and historical engagement for diverse audiences through immersive 3D VR reconstructions of the Atamasthana sites.

7. To investigate the trade-offs between visual fidelity and system performance when using 3D models with varying polygon counts in VR environments.`
  },
  {
    id: "methodology",
    title: "Methodology",
    content: `Please Refer Final Report

The methodology for this research project involves a comprehensive approach combining VR development, physiological monitoring, user experience evaluation, and cultural heritage preservation. The research will employ both quantitative and qualitative methods to assess the effectiveness of the VR meditation experience and its impact on user wellness and cultural engagement.

Key methodological components include:
- VR application development using Unity 3D
- Physiological data collection through HRV monitoring
- User experience testing and evaluation
- Cultural appropriateness assessment
- Performance optimization studies
- AI chatbot integration and testing`
  },
  {
    id: "technologies-used",
    title: "Technologies Used",
    content: `• Unity 3D - Primary VR development platform for creating immersive experiences
• Maya - 3D modeling and animation software for creating detailed cultural heritage models
• Blender - Open-source 3D creation suite for modeling, animation, and rendering
• IoT (Internet of Things) - Integration of physiological monitoring devices and sensors
• Arduino - Microcontroller platform for biofeedback sensor integration
• AI/NLP Technologies - For developing the multilingual chatbot system
• VR Hardware - Oculus, HTC Vive, or similar VR headsets for user testing
• Physiological Monitoring - Heart Rate Variability (HRV) sensors and pulse monitoring devices`
  }
];

// Home page content data
export const homePageContent: HomePageContent = {
  id: "home-hero",
  title: "RECREATING THE SPIRITUAL JOURNEY THROUGH THE ANURADHAPURA SACRED CITY: A VR IMMERSIVE EXPERIENCE OF SRI LANKA'S SACRED HERITAGE",
  abstract: "This project presents an immersive VR-based heritage and meditation system for Sri Lanka's Anuradhapura Atamasthana, integrating technology and spirituality for cultural preservation. It features VR meditation with Bio-Spiritual Resonance Tracking, optimized user interfaces, a multilingual AI chatbot for cultural information, and 3D model performance optimization. The system aims to enhance spiritual enrichment, education, and wellbeing, demonstrating VR's potential as a holistic resource.",
  hero_image_path: "/static-files/home/ruwanweli-maha-seya.jpg",
  hero_image_alt: "Ruwanweli Maha Seya - Anuradhapura Atamasthana, Sri Lanka",
  background_image_path: "/static-files/home/background-image.jpg",
  background_image_alt: "Research Project Background",
  image_text_overlay: "Experience the ancient wisdom of Anuradhapura Sacred City through cutting-edge VR technology"
};
