export type Service = {
  slug: string;
  title: string;
  emoji: string;
  color: string;
  description: string;
  benefits: string[];
  process: string[];
  technologies: string[];
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    title: "AI Automation",
    emoji: "🤖",
    color: "bg-accent-mint",
    description:
      "We automate repetitive business workflows using AI-powered systems that save time, reduce manual work, and improve productivity.",
    benefits: [
      "Reduce hours spent on manual data entry",
      "Fewer errors in routine processes",
      "Teams focus on high-value work",
      "Scalable workflows as your business grows",
    ],
    process: [
      "Audit your current workflows",
      "Identify automation opportunities",
      "Build and test AI-powered solutions",
      "Deploy, monitor, and optimize",
    ],
    technologies: ["Python", "OpenAI API", "Zapier", "Custom Scripts", "Supabase"],
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    emoji: "🧠",
    color: "bg-accent-yellow",
    description:
      "We integrate AI into websites, apps, and internal tools to help businesses make smarter decisions and improve customer experiences.",
    benefits: [
      "Smarter product features for users",
      "Better data-driven decisions",
      "Improved customer support with AI assistants",
      "Competitive edge in your market",
    ],
    process: [
      "Define AI use cases for your product",
      "Choose the right models and APIs",
      "Integrate into your existing stack",
      "Test, launch, and iterate",
    ],
    technologies: ["OpenAI", "LangChain", "Next.js", "FastAPI", "Vector DBs"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    emoji: "🌐",
    color: "bg-accent-pink",
    description:
      "We build fast, responsive, SEO-friendly websites and web applications using modern technologies.",
    benefits: [
      "Professional online presence",
      "Mobile-first responsive design",
      "SEO-optimized for discoverability",
      "Fast load times and great UX",
    ],
    process: [
      "Discovery and requirements gathering",
      "UI/UX design and prototyping",
      "Development and testing",
      "Launch, hosting, and maintenance",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    emoji: "📱",
    color: "bg-accent-coral",
    description:
      "We create professional mobile applications designed for smooth user experience, performance, and scalability.",
    benefits: [
      "Reach customers on iOS and Android",
      "Native-feel performance",
      "Offline-capable features",
      "Push notifications and engagement",
    ],
    process: [
      "Define app goals and user flows",
      "Design screens and interactions",
      "Build for iOS and Android",
      "Test, publish, and maintain",
    ],
    technologies: ["React Native", "Expo", "Firebase", "App Store", "Play Store"],
  },
];
