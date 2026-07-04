export type BlogPost = {
  title: string;
  slug: string;
  category: string;
  color: string;
  date: string;
  excerpt: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "How AI Automation Helps Businesses Save Time",
    slug: "ai-automation-businesses-save-time",
    category: "AI Automation",
    color: "bg-accent-mint",
    date: "Coming Soon",
    excerpt:
      "Learn how AI automation can reduce repetitive work, improve productivity, and help businesses operate more efficiently.",
    content:
      "AI automation helps businesses reduce repetitive manual work, improve productivity, and create faster internal workflows. Instead of spending hours on repeated tasks, companies can use automation systems to handle routine processes more efficiently.",
  },
  {
    title: "Why Every Business Needs a Professional Website",
    slug: "why-business-needs-professional-website",
    category: "Web Development",
    color: "bg-accent-pink",
    date: "Coming Soon",
    excerpt:
      "A professional website builds trust, improves visibility, and helps customers understand your services clearly.",
    content:
      "A professional website helps a business build trust, explain services clearly, and create a strong online presence. It works like a digital office that customers can visit at any time.",
  },
  {
    title: "What to Look for in Quotation Software",
    slug: "what-to-look-for-in-quotation-software",
    category: "ODM QIT",
    color: "bg-accent-yellow",
    date: "Coming Soon",
    excerpt:
      "Good quotation software should make pricing, customer records, and quotation management simple and organized.",
    content:
      "Good quotation software should make it easy to create, manage, and organize quotations. It should save time, reduce confusion, and help businesses keep customer quotation records in one place.",
  },
];
