import { Service, Review, FaqItem, AboutSection } from './types';

export const BRAND_INFO = {
  name: "Spanish de Cero",
  phone: "+44 7894 431898",
  phoneFormatted: "+44 07894431898",
  email: "mariana@spanishdecero.com",
  instagram: "https://www.instagram.com/spanishdecero/",
  spotify: "https://open.spotify.com/episode/3HcNMcL2lbUOqO3ssCVXIH?si=NP1s1-GeQW26bKaAmeA53A",
  facebook: "https://www.facebook.com/profile.php?id=61563905399347",
  linkedin: "https://www.linkedin.com/in/marianavignola/",
  youtube: "https://youtube.com/@spanishdecero?si=xoYJJRjrqXE93Vhr",
  logoUrl: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/spanish_de_cero.png",
  bookingPrice: "£10.00"
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'One-to-One Lessons',
    description: 'Personalized individual sessions tailored to your specific goals and pace.',
    icon: '👤'
  },
  {
    id: '2',
    title: 'Small Group Classes',
    description: 'Learn collaboratively in intimate groups of 2-5 students for enhanced interaction.',
    icon: '👥'
  },
  {
    id: '3',
    title: 'Exam Preparation',
    description: 'Focused training for DELE, GCSE, and other international language certificates.',
    icon: '🎓'
  },
  {
    id: '4',
    title: 'Coaching and Professional Guidance',
    description: 'Prepare for interviews, business meetings, and professional challenges in a new language.',
    icon: '💼'
  },
  {
    id: '5',
    title: 'Courses for Travellers',
    description: 'Essential language skills to travel confidently and immerse yourself in any country.',
    icon: '✈️'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'james',
    name: 'James',
    role: 'Spanish student',
    location: 'Birkenhead, UK',
    subtitle: "I grew much more confident.",
    imageUrl: "https://marianalanguagecoach.com/web/wp-content/uploads/elementor/thumbs/james-r3nbttxz0d8ubcmbaf7p8mp4pzfk2ozcafmuhe29iw.png",
    content: [
      "Mariana is very patient and friendly. Previously I struggled with grammar, and after only a short time with Mariana I grew much more confident. I would absolutely recommend it!"
    ]
  },
  {
    id: 'veronica',
    name: 'Verónica',
    role: 'English student',
    location: 'Galicia, Spain',
    subtitle: "I'm literally living my dream and I am finally working as an air hostess!",
    imageUrl: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/veronica_review.png",
    content: [
      "From Language Lessons to Takeoff!",
      "I landed my dream job as an air hostess in a well known airline after finishing Mariana's English course. She taught me elite interview skills, professional communication, and industry-specific language that gave me the confidence to shine.",
      "Invest in yourself—the right language training makes all the difference!"
    ]
  },
  {
    id: 'rachel',
    name: 'Rachel',
    role: 'Italian student',
    location: 'Wallasey, UK',
    subtitle: "Patient and flexible.",
    imageUrl: "https://storage.googleapis.com/ai-studio-bucket-212404626118-us-west1/WEBS/spanish-de-cero/rachel_review.png",
    content: [
      "Mariana is lovely, I’ve really enjoyed starting my Italian language journey with someone who is patient and flexible, which is important for me working full time and away in the mountains a lot!",
      "The classes are full of different aspects to learn and I always come away wanting to learn more and more thank you Mariana"
    ]
  }
];

export const FAQ_INTRO: string[] = [];

export const FAQS: FaqItem[] = [
  {
    question: "I’m a complete beginner. Is this program right for me?",
    answer: [
      "Absolutely! We offer a special trial lesson to assess your current level and create a personalised learning path. Even if you don’t know how to pronounce the vowels in Spanish, we will:",
      "Classify you into appropriate sub-levels",
      "Ensure you feel comfortable in your classes",
      "Provide challenges matched to your current skills"
    ],
    type: 'list'
  },
  {
    question: "What languages can I learn with Mariana?",
    answer: [
      "These courses are available in 4 languages:",
      "English",
      "Spanish",
      "French",
      "Italian"
    ],
    type: 'list'
  },
  {
    question: "I’ve tried other language programs without success. How is this different?",
    answer: [
      "Our program takes a comprehensive approach to language learning:",
      "Integrated skill development",
      "Live speaking and listening classes",
      "Guided writing activities directly connected to lesson content",
      "Designed to help you confidently communicate with native Spanish speakers"
    ],
    type: 'list'
  },
  {
    question: "How much time will I need to commit?",
    answer: [
      "Plan for at least 4 hours per week, including:",
      "Live classes",
      "Homework",
      "Independent study"
    ],
    type: 'list'
  },
  {
    question: "What if I can’t attend live classes?",
    answer: [
      "No problem! We:",
      "Record all live classes (with participant permission)",
      "Send class recordings directly to your email"
    ],
    type: 'list'
  },
  {
    question: "How can I get in touch with questions?",
    answer: [
        "You can contact us through:",
        `Email: ${BRAND_INFO.email}`,
        `WhatsApp / Phone: ${BRAND_INFO.phone}`
    ],
    type: 'list'
  }
];

export const ABOUT_SECTIONS: AboutSection[] = [
  {
    title: "Hey there! I'm Mariana 👋",
    content: [
      "I'm from **Mar del Plata**—yes, that stunning beach city in **Buenos Aires, Argentina** that's basically paradise.",
      "I'm absolutely **passionate** about teaching languages. Like, genuinely dedicated to helping people unlock new worlds through words. I create **tailored and personalised courses** for each student, and that's why my method is so effective. Whether you're in **Paris, Berlin, Liverpool**, or literally anywhere else, I'm here for it."
    ]
  },
  {
    title: "The Backstory",
    content: [
      "Growing up bilingual at the **Liceo Franco-Argentino** was just the beginning. I'm fully qualified with all the fancy certificates from **4 different countries**, but honestly? The **real flex** is seeing my students actually **get it** and level up their skills.",
      "I've taught in some wild places: **Buenos Aires, Mar del Plata (Argentina), Madrid (Spain), Hermosillo, Playa del Carmen (México)**, and currently posting up in **Liverpool, UK**—both in person and online. Worked with individuals and multinational companies, coached people through job interviews, done conversational group classes and one-on-one lessons. I've also had the privilege of working with children with autism, attention deficit, and learning difficulties—basically, **I've seen it all**."
    ]
  },
  {
    title: "My Certifications",
    content: [
      "I have passed **4 different certifications in 4 languages** and I am proud to say that I have an **effective methodology** that proves the knowledge I have. You can confirm that I use several exercises, games and I use brand new materials in each personalised course."
    ]
  },
  {
    title: "Why I'm Different",
    content: [
      "In 2018, I went **full main character energy** and launched my own tutoring project because I wanted to focus on what really matters—**YOU and your goals**. No corporate nonsense, just **real progress** and actual results. You can read reviews from my students on my page to see what they have to say about their learning experience."
    ]
  },
  {
    title: "Let's Get Started ✨",
    content: [
      "Ready to stop doom-scrolling through language apps that don't work and actually make some progress?",
      "See you in class!",
      "—Mariana"
    ]
  }
];