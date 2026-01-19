
import React from 'react';
import { MembershipPlan } from './types';

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    name: "Silver",
    price: "₹300",
    duration: "/Month",
    features: ["24/7 Gym Access", "Basic Equipment", "Group Classes"],
  },
  {
    name: "Gold",
    price: "₹500",
    duration: "/3 Months",
    features: ["Everything in Silver", "2 Personal Training", "Premium Equipment", "15% Discount"],
    popular: true,
  },
  {
    name: "Platinum",
    price: "₹1000",
    duration: "/Year",
    features: ["Everything in Gold", "Unlimited PT Sessions", "Nutrition Plan", "30% Savings"],
  }
];

export const GAINER_PLANS = {
  juniors: {
    age: "11 to 18",
    title: "Junior Warrior Growth",
    phases: [
      { 
        name: "Month 1: Building Base", 
        focus: "Appetite & Mobility", 
        diet: "Full cream milk (2 glass/day), 4 Bananas, Handful of peanuts, Ghee in Rotis. Focus on 3 large meals." 
      },
      { 
        name: "Month 2: Structural Mass", 
        focus: "Bodyweight Strength", 
        diet: "Add Paneer (50g), Sprouted Moong, Sweet Potatoes. Increase rice portion in lunch and dinner." 
      },
      { 
        name: "Month 3: Divine Power", 
        focus: "Intro to Weights", 
        diet: "Dry fruit mix (Almonds/Walnuts), High protein Dal (2 bowls), Ashwagandha with warm milk before bed." 
      }
    ]
  },
  adults: {
    age: "18 to 30",
    title: "The Divine Bulk",
    phases: [
      { 
        name: "Month 1: Surplus Start", 
        focus: "Heavy Compound Lifts", 
        diet: "3200+ Calories. 1.2g Protein/kg. Oats with milk, 6 Eggs/Paneer, Brown Rice & Chicken/Soya. No junk." 
      },
      { 
        name: "Month 2: Maximum Mass", 
        focus: "Progressive Overload", 
        diet: "Peanut butter sandwiches (2/day), Banana-Date-Milk shakes twice. Increase carb intake by 20%." 
      },
      { 
        name: "Month 3: Strength Peak", 
        focus: "Peak Performance", 
        diet: "Creatine-rich foods, Heavy dinners with healthy fats (Avocado/Coconut oil), High intensity recovery meals." 
      }
    ]
  }
};

export const WEIGHT_LOSS_PLAN = {
  title: "90-Day Shred of Hanuman",
  phases: [
    { 
      name: "Phase 1: Agni (Days 1-30)", 
      workout: "50 Surya Namaskars + 30 min Fast Walking/Jogging. 3 sets of 20 Dands.", 
      diet: "1800 Calorie limit. Zero sugar. 4 Liters water. Green tea 2 times. High fiber salads before meals." 
    },
    { 
      name: "Phase 2: Shakti (Days 31-60)", 
      workout: "Weight Training (Circuit style) + 100 Hanuman Baithaks (Squats).", 
      diet: "Intermittent Fasting (16:8). High Protein (Eggs/Sprouts). Replace rice with Quinoa or Dalia. Steamed veggies." 
    },
    { 
      name: "Phase 3: Vayu (Days 61-90)", 
      workout: "HIIT + Functional circuits (Battle ropes/Kettlebells). Advanced Dands (5 sets).", 
      diet: "Low Carb (under 50g/day). Fruit-only Breakfast. Early Dinner by 7 PM. Salt restriction in dinner." 
    }
  ]
};

export const HANUMAN_WORKOUTS = [
  {
    title: "Hanuman Dand",
    description: "The ultimate full-body flow push-up. It builds shoulder stability, chest power, and core flexibility.",
    reps: "4 Sets of 25 Reps",
    benefits: "Immense upper body endurance & spinal mobility.",
    icon: "fa-person-praying"
  },
  {
    title: "Vayu-Putra Baithak",
    description: "Deep, explosive Hindu squats performed with rhythmic breathing to build unshakeable leg strength.",
    reps: "108 Reps non-stop",
    benefits: "Explosive jumping power & lower body conditioning.",
    icon: "fa-person-running"
  },
  {
    title: "Gada Swing (Mace)",
    description: "Traditional swing with a heavy mace to forge iron-like grip and rotational core strength.",
    reps: "50 Swings each side",
    benefits: "Unmatched core stability & grip strength.",
    icon: "fa-gavel"
  },
  {
    title: "Surya Namaskar",
    description: "12 steps of sun salutation performed at high speed to ignite the internal Agni (Fire).",
    reps: "21 Cycles daily",
    benefits: "Complete metabolic ignition & cardiovascular health.",
    icon: "fa-sun"
  }
];

export const NATURAL_WORKOUTS = [
  {
    title: "Akhara Sand Lifting",
    description: "Lifting heavy sandbags or stones in the traditional Akhara style for functional power.",
    icon: "fa-mountain"
  },
  {
    title: "Rope Climbing",
    description: "Pure vertical pull strength using natural thick hemp ropes to simulate ancient training.",
    icon: "fa-anchor"
  },
  {
    title: "Calisthenic Flow",
    description: "Leveraging your own body weight through pull-ups, dips, and leg raises for lean agility.",
    icon: "fa-dumbbell"
  },
  {
    title: "Pawan-Mukt Asanas",
    description: "Yoga-inspired dynamic stretching to ensure the energy (Prana) flows freely through joints.",
    icon: "fa-leaf"
  }
];

export const SERVICES = [
  {
    icon: <i className="fas fa-weight-hanging"></i>,
    title: "Heavy Weightlifting",
    description: "Build raw power with Olympic platforms and progressive overload programs."
  },
  {
    icon: <i className="fas fa-fire"></i>,
    title: "Cardio Intensive",
    description: "Maximize fat burn with HIIT, assault bikes, and circuits."
  },
  {
    icon: <i className="fas fa-user-friends"></i>,
    title: "Personal Training",
    description: "Custom 1-on-1 programs tailored for your specific body goals."
  },
  {
    icon: <i className="fas fa-running"></i>,
    title: "Functional Fitness",
    description: "Real-world strength through kettlebells and dynamic movements."
  }
];

export const TESTIMONIALS = [
  {
    name: "Arjun Sharma",
    role: "Powerlifter",
    text: "The energy here is different. It's not just a gym, it's a temple of strength. My bench press went up 20kg!",
    avatar: "https://i.pravatar.cc/150?u=arjun"
  },
  {
    name: "Priya Patil",
    role: "Fitness Enthusiast",
    text: "The 90-day shred plan changed my life. I lost 12kg and gained so much confidence. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=priya"
  },
  {
    name: "Rahul Deshmukh",
    role: "Marathon Runner",
    text: "The functional training here helped me beat my personal best in the half marathon. Truly divine energy.",
    avatar: "https://i.pravatar.cc/150?u=rahul"
  }
];

export const STATS = [
  { label: "Warriors Joined", value: "1200+", icon: "fas fa-user-shield" },
  { label: "Expert Gurus", value: "25+", icon: "fas fa-hand-holding-heart" },
  { label: "Bhakti Hours", value: "24/7", icon: "fas fa-clock" },
  { label: "Success Stories", value: "500+", icon: "fas fa-trophy" }
];
