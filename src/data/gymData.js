export const GYM_INFO = {
  name: "ALPHA",
  tagline: "PERFORMANCE & STRENGTH CLUB",
  phone: "+91 **********",
  email: "workfrombusness77@gmail.com",
  location: "Main Fitness Boulevard, Ground & 1st Floor",
  credit: "Built by Student Web Solutions",
};

export const STATS = [
  { value: "12,000+", label: "Sq. Ft. Training Arena" },
  { value: "650+", label: "Active Athletes" },
  { value: "14+", label: "Certified Coaches" },
  { value: "4.9★", label: "Member Rating" },
];

export const PROGRAMS = [
  {
    id: "strength",
    tag: "01 / HYPERTROPHY",
    title: "Strength & Bodybuilding",
    subtitle: "Competition-grade Olympic racks, calibrated plates & progressive overload tracking.",
    intensity: "High Intensity",
    duration: "60–75 Mins",
    image: "/images/gym-strength.png",
    highlights: ["Powerlifting Platforms", "Pin-Loaded & Plate-Loaded Machines", "Form Corrections"],
  },
  {
    id: "hiit",
    tag: "02 / METABOLIC",
    title: "Fat Loss & HIIT Burn",
    subtitle: "Heart-rate zone intervals, sled pushes, ski-ergs & metabolic conditioning circuits.",
    intensity: "Extreme Burn",
    duration: "45 Mins",
    image: "/images/gym-hiit.png",
    highlights: ["600–850 kcal/Session", "Assault Bikes & Rowers", "Weekly Body Fat Scans"],
  },
  {
    id: "functional",
    tag: "03 / ATHLETIC",
    title: "Cross-Training & Mobility",
    subtitle: "Explosive power, core stability, battle ropes, kettlebells & joint mobility drills.",
    intensity: "Dynamic",
    duration: "50 Mins",
    image: "/images/gym-functional.png",
    highlights: ["25m Turf Track", "Kettlebell & Plyo Zone", "Injury Prevention"],
  },
  {
    id: "coaching",
    tag: "04 / 1-ON-1 ELITE",
    title: "Personal Transformation",
    subtitle: "Dedicated coach, customized Indian macro meal plans & bi-weekly physique check-ins.",
    intensity: "Custom",
    duration: "12 Weeks",
    image: "/images/gym-coaching.png",
    highlights: ["Custom Indian Diet Chart", "1-on-1 Floor Sessions", "Weekly Progress Audit"],
  },
];

export const PLANS = [
  {
    id: "starter",
    name: "ALPHA CORE",
    badge: "Essential Access",
    monthly: 1499,
    quarterly: 3999,
    yearly: 12999,
    desc: "Full access to strength floor, cardio deck & locker rooms.",
    features: [
      "Unlimited Gym Floor & Cardio Zone",
      "Free Initial Fitness & InBody Assessment",
      "Locker, Steam & Shower Access",
      "General Floor Trainer Support",
    ],
    featured: false,
  },
  {
    id: "pro",
    name: "ALPHA PRO",
    badge: "Most Popular",
    monthly: 2499,
    quarterly: 6499,
    yearly: 21999,
    desc: "Built for serious transformations with group HIIT, turf access & diet guidance.",
    features: [
      "Everything in ALPHA CORE",
      "Unlimited HIIT, Cross-Training & Mobility Classes",
      "Personalized Indian Macro & Diet Blueprint",
      "Monthly Body Composition & Strength Audit",
      "2 Guest Passes Every Month",
    ],
    featured: true,
  },
  {
    id: "elite",
    name: "ALPHA BLACK",
    badge: "VIP Coaching",
    monthly: 5999,
    quarterly: 15999,
    yearly: 54999,
    desc: "1-on-1 personal training, recovery lounge & priority coach check-ins.",
    features: [
      "Everything in ALPHA PRO",
      "12 Personal Training Sessions / Month",
      "Dedicated Transformation Coach & Weekly Check-ins",
      "Recovery Ice-Bath / Percussion Therapy Access",
      "Custom Supplement & Competition Prep Stack",
    ],
    featured: false,
  },
];

export const BATCHES = [
  { slot: "Morning Power Batch", time: "05:30 AM – 11:00 AM", vibe: "Peak Energy • All Access" },
  { slot: "Ladies Special Batch", time: "11:00 AM – 01:30 PM", vibe: "Female Coaches • Private Floor" },
  { slot: "Afternoon Open Gym", time: "01:30 PM – 04:30 PM", vibe: "Quiet Floor • Heavy Lifting" },
  { slot: "Evening Prime Batch", time: "04:30 PM – 10:30 PM", vibe: "High Vibe • Group HIIT & Strength" },
];

export const TRANSFORMATIONS = [
  {
    name: "Rohan Deshmukh",
    age: "24 yrs",
    result: "-14 kg Fat • +4 kg Lean Muscle",
    duration: "16 Weeks",
    program: "ALPHA PRO + Indian Macro Plan",
    quote: "Zero crash diets. Regular ghar-ka-khana with high protein and heavy compound lifts changed everything.",
  },
  {
    name: "Sneha Kulkarni",
    age: "27 yrs",
    result: "-11 kg • First Unassisted Pull-ups",
    duration: "14 Weeks",
    program: "Ladies Special + HIIT Burn",
    quote: "The coaches fixed my posture and built real strength. Best gym vibe without any intimidation.",
  },
  {
    name: "Vikram Patil",
    age: "22 yrs",
    result: "+9 kg Clean Mass • 160 kg Deadlift",
    duration: "20 Weeks",
    program: "ALPHA BLACK 1-on-1",
    quote: "Competition-grade equipment and strict progressive overload tracking took my physique to the next level.",
  },
];