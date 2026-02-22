import { Home, Shield, Sparkles, Navigation2, Star, CheckCircle, Target } from "lucide-react";

export const siteConfig = {
  company: {
    name: "Austin Pest Professionals",
    shortName: "Austin Pest Pros",
    phone: "(512) 417-8617",
    email: "austinpestpros@gmail.com",
    address: "Austin, Texas",
    city: "Austin",
    yearFounded: "2003",
    logoUrl: "https://static.wixstatic.com/media/a30dc7_4aa81d04fc7e4beeb170457e229ad23d~mv2.jpg/v1/fill/w_192,h_192,lg_1,usm_0.66_1.00_0.01/a30dc7_4aa81d04fc7e4beeb170457e229ad23d~mv2.jpg", // Using text fallback
  },
  theme: {
    // A trustworthy professional green and blue theme
    primary: "142 71% 29%",     // Professional Green
    accent: "215 25% 27%",      // Slate Blue
    background: "0 0% 100%",
    foreground: "240 10% 4%",
  },
  hero: {
    badge: "Locally & Veteran Owned",
    headline: "Let the Pros Battle the Pests for You!",
    subheadline: "Over 20 years of pest control experience in Austin and Travis County. We strive to provide premium pest control services.",
    ctaText: "Get an Estimate",
    image: "https://static.wixstatic.com/media/a30dc7_4cd7f790fdef43929cb0ec1fe35d84de~mv2.png/v1/fit/w_2500,h_1330,al_c/a30dc7_4cd7f790fdef43929cb0ec1fe35d84de~mv2.png",
  },
  services: [
    {
      id: "silver",
      title: "Silver Plan",
      description: "General pest control service plus added protection for peace of mind.",
      icon: Shield,
    },
    {
      id: "gold",
      title: "Gold Plan",
      description: "General pest control service with maximum protection against all common pests.",
      icon: Star,
    },
    {
      id: "green",
      title: "Green Plan",
      description: "Pest management service utilizing green and eco-friendly products.",
      icon: Sparkles,
    },
  ],  about: {
    sectionTitle: "About Us",
    headline: "Protecting Homes & Businesses",
    description:
      "We are committed to providing top-tier pest management for families and businesses. Our integrated approach ensures complete eradication while remaining safe for kids, pets, and the environment. We pride ourselves on reliability, transparent pricing, and lasting results.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&q=80",
  },
  blog: {
    sectionTitle: "Pest Control Tips & News",
    articles: [
      {
        id: "1",
        title: "How to Keep Mosquitoes Away This Summer",
        excerpt:
          "Simple steps you can take around your yard to eliminate standing water and reduce mosquito populations.",
        date: "May 15, 2026",
        image: "https://images.unsplash.com/photo-1518563233816-5636b04f2168?auto=format&fit=crop&q=80",
      },
      {
        id: "2",
        title: "Signs You Might Have a Termite Problem",
        excerpt:
          "Don't let termites destroy your home. Learn the early warning signs to look out for.",
        date: "April 02, 2026",
        image: "https://images.unsplash.com/photo-1615555416049-d045d4a9ef3c?auto=format&fit=crop&q=80",
      },
      {
        id: "3",
        title: "Organic Pest Control vs. Traditional",
        excerpt:
          "Wondering if organic pest control is right for your family? We break down the pros and cons.",
        date: "March 20, 2026",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80",
      },
    ],
  },
  faqs: [
    {
      q: "Is your pest treatment safe for kids and pets?",
      a: "Absolutely. We use EPA-approved, family-friendly products that are tough on pests but gentle around children, pets, and your garden. Our technicians will walk you through every product we use before treatment begins.",
    },
    {
      q: "How does your 100% money-back guarantee work?",
      a: "If pests return between scheduled treatments, we'll come back and re-treat at no extra charge. If you're still not satisfied, we'll refund your last service payment—no questions asked.",
    },
    {
      q: "How quickly can you get to my home?",
      a: "We offer same-day service for emergencies and typically schedule routine inspections within 24–48 hours. We serve the greater metro area and surrounding suburbs.",
    },
    {
      q: "What pests are most common in this area?",
      a: "Homeowners most frequently deal with fire ants, roaches, scorpions, mosquitoes, termites, and rodents. Our treatment plans are specifically designed for local pest pressure.",
    },
    {
      q: "Do I need to leave my house during treatment?",
      a: "For most treatments, no. Our eco-friendly products allow you to stay home comfortably. For specific services like termite fumigation, we'll let you know in advance if any preparation is needed.",
    },
    {
      q: "How often should I schedule pest control service?",
      a: "We recommend quarterly treatments for year-round protection. However, we'll customize a plan based on your property, pest history, and budget during your free inspection.",
    },
  ],
  reviews: {
    averageRating: 5.0,
    totalReviews: 52,
    testimonials: [
      {
        id: 1,
        author: "Damon L.",
        rating: 5,
        text: "I have tried other pest control businesses in the past, but none have been as thorough and as professional as Austin Pest Professionals. Upon the initial visit Mario took quite a bit of time treating every place of concern of our home.",
      },
      {
        id: 2,
        author: "Gabriel M.",
        rating: 5,
        text: "The service was great, I used to have an issue with small bugs in my building like crickets. Now I never have an issue with any bugs, also I’m super appreciative with the flexible scheduling.",
      },
      {
        id: 3,
        author: "Local Customer",
        rating: 5,
        text: "Voted Best Pest Control Company in Dripping Springs and a Nextdoor Neighborhood Fave in 2023!",
      }
    ]
  },
  team: [
    {
      name: "Mario",
      role: "Lead Technician",
      description: "Providing top notch service and ensuring customers are never treated like just a number.",
      image: "",
    }
  ],
  guarantees: [
    {
      title: "Attention to Detail",
      description: "We are thorough and do not rush through our services. Hire us and see the difference!",
      icon: Target,
    },
    {
      title: "20 Years Experience",
      description: "Decades of experience in residential & commercial pest control in Texas.",
      icon: CheckCircle,
    },
    {
      title: "Locally & Veteran Owned",
      description: "We live and work in Austin. We know Texas pests and their seasonal patterns.",
      icon: Navigation2,
    },
  ]
};
