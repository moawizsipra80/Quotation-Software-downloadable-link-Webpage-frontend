export type Product = {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  color: string;
  features: string[];
  pricing: {
    plan: string;
    price: string;
    period: string;
    features: string[];
  };
  faqs: { question: string; answer: string }[];
};

export const products: Product[] = [
  {
    name: "ODM QIT",
    slug: "odm-qit",
    description:
      "Professional quotation software designed to help businesses create, manage, and organize quotations more efficiently.",
    longDescription:
      "ODM QIT helps businesses create, manage, and organize quotations with a cleaner workflow. It is designed for teams that want a simple, reliable, and professional quotation management system.",
    color: "bg-accent-yellow",
    features: [
      "Create and manage professional quotations",
      "Organize customer and quotation records",
      "Improve quotation workflow speed",
      "Simple interface for business users",
      "Built for monthly subscription access",
      "Export and share quotations easily",
    ],
    pricing: {
      plan: "Professional",
      price: "$29",
      period: "per month",
      features: [
        "Unlimited quotations",
        "Customer record management",
        "Windows & Mac access",
        "Email support",
        "Automatic monthly renewal",
        "Cancel anytime",
      ],
    },
    faqs: [
      {
        question: "What is ODM QIT?",
        answer:
          "ODM QIT is quotation software designed to help businesses create, manage, and organize quotations more professionally.",
      },
      {
        question: "Is ODM QIT subscription-based?",
        answer:
          "Yes. ODM QIT is a monthly subscription product with automatic renewal. Your access continues as long as your subscription is active.",
      },
      {
        question: "Is the Mac version available?",
        answer:
          "The Mac version is available as a beta release. Windows is the primary supported platform.",
      },
      {
        question: "Can I cancel my subscription?",
        answer:
          "Yes. You can cancel anytime. Access continues until the end of your current billing period.",
      },
    ],
  },
];
