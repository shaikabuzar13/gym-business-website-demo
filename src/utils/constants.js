// Site Configuration
export const SITE_CONFIG = {
  name: 'IRONPEAK',
  tagline: 'KURNOOL\'S #1 PREMIUM GYM',
  description: 'Premium luxury gym experience with world-class facilities and expert trainers.',
  url: 'https://ironpeakfitness.com',
  year: 2018
}

// Hero Section Data
export const HERO_CONFIG = {
  established: 'EST. 2018',
  headline: {
    main: 'FORGE',
    sub: 'YOUR',
    final: 'LEGACY'
  },
  subtitle: 'Experience the pinnacle of fitness excellence with world-class equipment, expert trainers, and an environment designed to transform your body and mind.',
  primaryCTA: 'START TRAINING TODAY',
  secondaryCTA: 'WATCH OUR STORY',
  stats: [
    { number: '3,200+', label: 'Members' },
    { number: '18', label: 'Expert Trainers' },
    { number: '7', label: 'Years Strong' },
    { number: '98%', label: 'Success Rate' }
  ]
}

// Navigation
export const NAVIGATION = [
  { name: 'Home', href: '#home' },
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' }
]

// Programs Data
export const PROGRAMS = [
  {
    id: 1,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified personal trainers tailored to your specific goals.',
    features: ['Custom workout plans', 'Nutrition guidance', 'Progress tracking', '24/7 support'],
    price: '₹5,000',
    duration: 'per session',
    image: '/images/personal-training.jpg',
    popular: true
  },
  {
    id: 2,
    title: 'Group Classes',
    description: 'High-energy group sessions led by expert instructors in a motivating environment.',
    features: ['HIIT workouts', 'Yoga & meditation', 'Strength training', 'Cardio sessions'],
    price: '₹1,500',
    duration: 'per class',
    image: '/images/group-classes.jpg',
    popular: false
  },
  {
    id: 3,
    title: 'VIP Membership',
    description: 'Exclusive access to premium facilities and personalized services.',
    features: ['24/7 access', 'VIP lounge', 'Personal locker', 'Spa access'],
    price: '₹15,000',
    duration: 'per month',
    image: '/images/vip-membership.jpg',
    popular: true
  },
  {
    id: 4,
    title: 'Online Coaching',
    description: 'Remote training programs with live video sessions and digital tracking.',
    features: ['Live sessions', 'Workout videos', 'Nutrition plans', 'Progress monitoring'],
    price: '₹3,000',
    duration: 'per month',
    image: '/images/online-coaching.jpg',
    popular: false
  }
]

// Trainers Data
export const TRAINERS = [
  {
    id: 1,
    name: 'Rajesh Sharma',
    role: 'Head Trainer',
    bio: '15+ years of experience in fitness training and nutrition science.',
    specialties: ['Strength Training', 'Nutrition', 'Bodybuilding'],
    image: '/images/trainers/rajesh.jpg',
    achievements: ['Certified Personal Trainer', 'Nutrition Specialist', 'Olympic Coach']
  },
  {
    id: 2,
    name: 'Priya Patel',
    role: 'Yoga Instructor',
    bio: 'Certified yoga master with expertise in various yoga forms and meditation.',
    specialties: ['Hatha Yoga', 'Power Yoga', 'Meditation'],
    image: '/images/trainers/priya.jpg',
    achievements: ['500-hour Yoga Certification', 'Meditation Master', 'International Yoga Champion']
  },
  {
    id: 3,
    name: 'Amit Kumar',
    role: 'HIIT Specialist',
    bio: 'Expert in high-intensity interval training and functional fitness.',
    specialties: ['HIIT', 'Functional Training', 'Cardio'],
    image: '/images/trainers/amit.jpg',
    achievements: ['HIIT Certification', 'Functional Training Expert', 'Group Fitness Leader']
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    role: 'Nutrition Coach',
    bio: 'Registered dietitian specializing in sports nutrition and weight management.',
    specialties: ['Sports Nutrition', 'Weight Management', 'Meal Planning'],
    image: '/images/trainers/sneha.jpg',
    achievements: ['Registered Dietitian', 'Sports Nutrition Specialist', 'Certified Nutrition Coach']
  }
]

// Transformations Data
export const TRANSFORMATIONS = [
  {
    id: 1,
    name: 'Vikram Singh',
    beforeWeight: '95 kg',
    afterWeight: '75 kg',
    duration: '6 months',
    testimonial: 'The trainers at IRONPEAK helped me transform my life completely. The results speak for themselves!',
    image: '/images/transformations/vikram.jpg'
  },
  {
    id: 2,
    name: 'Anita Desai',
    beforeWeight: '80 kg',
    afterWeight: '60 kg',
    duration: '4 months',
    testimonial: 'I never thought I could achieve this. The personalized training made all the difference.',
    image: '/images/transformations/anita.jpg'
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    beforeWeight: '110 kg',
    afterWeight: '85 kg',
    duration: '8 months',
    testimonial: 'IRONPEAK is not just a gym, it\'s a lifestyle. The support and guidance is incredible.',
    image: '/images/transformations/rahul.jpg'
  }
]

// Pricing Data
export const PRICING_PLANS = {
  monthly: [
    {
      id: 1,
      title: 'Starter',
      price: '1,499',
      period: '/month • billed monthly',
      features: [
        { text: 'Gym access 6AM-10PM', disabled: false },
        { text: 'Locker + shower', disabled: false },
        { text: 'Basic assessment', disabled: false },
        { text: 'Group classes 2/week', disabled: false }
      ],
      featured: false
    },
    {
      id: 2,
      title: 'Elite',
      price: '2,999',
      period: '/month • billed monthly',
      features: [
        { text: 'Gym access 5AM-11PM', disabled: false },
        { text: 'All unlimited classes', disabled: false },
        { text: '4 PT sessions/month', disabled: false },
        { text: 'Monthly nutrition check', disabled: false },
        { text: 'Progress app', disabled: false },
        { text: '2 guest passes', disabled: false }
      ],
      featured: true
    },
    {
      id: 3,
      title: 'Champion',
      price: '5,499',
      period: '/month • billed monthly',
      features: [
        { text: '24/7 unlimited access', disabled: false },
        { text: 'All classes', disabled: false },
        { text: 'Unlimited PT', disabled: false },
        { text: 'Dedicated coach', disabled: false },
        { text: 'Custom meal plan', disabled: false },
        { text: 'Unlimited guests', disabled: false },
        { text: 'VIP lounge', disabled: false }
      ],
      featured: false
    }
  ],
  yearly: [
    {
      id: 1,
      title: 'Starter',
      price: '1,124',
      period: '/month • billed yearly (₹13,488/yr)',
      features: [
        { text: 'Gym access 6AM-10PM', disabled: false },
        { text: 'Locker + shower', disabled: false },
        { text: 'Basic assessment', disabled: false },
        { text: 'Group classes 2/week', disabled: false }
      ],
      featured: false
    },
    {
      id: 2,
      title: 'Elite',
      price: '2,249',
      period: '/month • billed yearly (₹26,988/yr)',
      features: [
        { text: 'Gym access 5AM-11PM', disabled: false },
        { text: 'All unlimited classes', disabled: false },
        { text: '4 PT sessions/month', disabled: false },
        { text: 'Monthly nutrition check', disabled: false },
        { text: 'Progress app', disabled: false },
        { text: '2 guest passes', disabled: false }
      ],
      featured: true
    },
    {
      id: 3,
      title: 'Champion',
      price: '4,124',
      period: '/month • billed yearly (₹49,488/yr)',
      features: [
        { text: '24/7 unlimited access', disabled: false },
        { text: 'All classes', disabled: false },
        { text: 'Unlimited PT', disabled: false },
        { text: 'Dedicated coach', disabled: false },
        { text: 'Custom meal plan', disabled: false },
        { text: 'Unlimited guests', disabled: false },
        { text: 'VIP lounge', disabled: false }
      ],
      featured: false
    }
  ]
}

// Comparison Table Features
export const COMPARISON_FEATURES = [
  { category: 'Access', features: ['Gym access 6AM-10PM', 'Gym access 5AM-11PM', '24/7 unlimited access'] },
  { category: 'Facilities', features: ['Locker + shower', 'All unlimited classes', 'All classes'] },
  { category: 'Training', features: ['Basic assessment', '4 PT sessions/month', 'Unlimited PT'] },
  { category: 'Support', features: ['Group classes 2/week', 'Monthly nutrition check', 'Dedicated coach'] },
  { category: 'Technology', features: ['Progress app', 'Progress app', 'Progress app'] },
  { category: 'Guests', features: ['', '2 guest passes', 'Unlimited guests'] },
  { category: 'Premium', features: ['', '', 'Custom meal plan'] },
  { category: 'VIP', features: ['', '', 'VIP lounge'] }
]

// Premium Facility Gallery Zones
export const GALLERY_ZONES = [
  {
    id: 1,
    name: 'STRENGTH ZONE',
    gradient: 'linear-gradient(135deg, #1a0008 0%, #2a1520 50%, #0d0d0d 100%)',
    description: 'Premium strength training equipment',
    colSpan: 4,
    rowSpan: 2
  },
  {
    id: 2,
    name: 'CARDIO FLOOR',
    gradient: 'linear-gradient(225deg, #0d0005 0%, #1a1a1a 60%, #111 100%)',
    description: 'State-of-the-art cardiovascular machines',
    colSpan: 4,
    rowSpan: 1
  },
  {
    id: 3,
    name: 'POWER CAGE',
    gradient: 'linear-gradient(45deg, #1a1a1a 0%, #2d0012 50%, #111 100%)',
    description: 'Heavy lifting and functional training',
    colSpan: 4,
    rowSpan: 2
  },
  {
    id: 4,
    name: 'FREE WEIGHTS',
    gradient: 'linear-gradient(315deg, #050505 0%, #1a0008 40%, #1a1a1a 100%)',
    description: 'Olympic barbells and dumbbells',
    colSpan: 4,
    rowSpan: 1
  },
  {
    id: 5,
    name: 'YOGA STUDIO',
    gradient: 'linear-gradient(160deg, #001a10 0%, #0d0d0d 60%)',
    description: 'Peaceful space for mind and body',
    colSpan: 3,
    rowSpan: 1
  },
  {
    id: 6,
    name: 'BOXING RING',
    gradient: 'linear-gradient(180deg, #1a1500 0%, #0d0d0d 100%)',
    description: 'Professional combat training area',
    colSpan: 3,
    rowSpan: 1
  },
  {
    id: 7,
    name: 'VIP LOUNGE',
    gradient: 'linear-gradient(90deg, #0a0a1a 0%, #0d0005 100%)',
    description: 'Exclusive relaxation and recovery space',
    colSpan: 6,
    rowSpan: 1
  }
]

// FAQ Data
export const FAQ = [
  {
    question: 'What are the gym timings?',
    answer: 'Mon–Sat: 5AM–11PM | Sun: 6AM–9PM | Champion members: 24/7'
  },
  {
    question: 'Do you offer trial memberships?',
    answer: 'Yes! Free one-day trial — no commitment. Walk in anytime.'
  },
  {
    question: 'What equipment brands do you have?',
    answer: 'Life Fitness, Hammer Strength, Technogym — ₹2Cr+ in premium equipment.'
  },
  {
    question: 'Are your trainers internationally certified?',
    answer: 'All trainers hold NSCA, ACE, ISSA or equivalent certifications. 5–10+ years experience.'
  },
  {
    question: 'Can I freeze or pause my membership?',
    answer: 'Yes. Pause up to 2 months/year. Medical pauses are unlimited with documentation.'
  },
  {
    question: 'Is there parking available?',
    answer: 'Covered parking for 100+ vehicles, free for all members.'
  },
  {
    question: 'Do you have nutrition support?',
    answer: 'Yes — certified nutritionists on staff. Meal plans included in Elite & Champion plans.'
  },
  {
    question: 'Can I bring a guest?',
    answer: 'Elite gets 2 guest passes/month. Champion gets unlimited. Starter can purchase day passes.'
  }
]

// Contact Information
export const CONTACT_INFO = {
  address: 'Kurnool Main Road, Near Clock Tower, Kurnool - 518001, AP',
  phone: '+91 98765 43210',
  email: 'hello@ironpeakgym.in',
  social: {
    facebook: 'https://facebook.com/ironpeakfitness',
    instagram: 'https://instagram.com/ironpeakfitness',
    twitter: 'https://twitter.com/ironpeakfitness',
    youtube: 'https://youtube.com/ironpeakfitness'
  }
}

// Social Proof
export const SOCIAL_PROOF = [
  { name: '5000+', text: 'Happy Members' },
  { name: '50+', text: 'Expert Trainers' },
  { name: '15+', text: 'Years Experience' },
  { name: '24/7', text: 'Gym Access' }
]

// App Promo Data
export const APP_PROMO = {
  title: 'Get the IRONPEAK App',
  description: 'Track your workouts, get personalized plans, and stay connected with our trainers on the go.',
  features: [
    'Workout tracking',
    'Nutrition planning',
    'Progress monitoring',
    'Trainer chat',
    'Class booking'
  ],
  downloadLinks: {
    android: 'https://play.google.com/store/apps/details?id=com.ironpeakfitness',
    ios: 'https://apps.apple.com/app/ironpeak-fitness/id123456789'
  }
}

// BMI Categories
export const BMI_CATEGORIES = {
  underweight: { min: 0, max: 18.5, color: '#3b82f6', label: 'Underweight' },
  normal: { min: 18.5, max: 25, color: '#10b981', label: 'Normal' },
  overweight: { min: 25, max: 30, color: '#f59e0b', label: 'Overweight' },
  obese: { min: 30, max: 50, color: '#ef4444', label: 'Obese' }
}

// Elite Programs Data
export const ELITE_PROGRAMS = [
  {
    id: 1,
    number: 1,
    icon: '💪',
    name: 'Weight Training',
    description: 'Build elite strength with periodised programming',
    tag: 'STRENGTH',
    color: 'red'
  },
  {
    id: 2,
    number: 2,
    icon: '🔥',
    name: 'Fat Loss Program',
    description: 'Science-backed body recomposition + nutrition',
    tag: 'BURN',
    color: 'orange'
  },
  {
    id: 3,
    number: 3,
    icon: '⚡',
    name: 'HIIT & Crossfit',
    description: 'Athletic functional training, max endurance',
    tag: 'ENDURANCE',
    color: 'yellow'
  },
  {
    id: 4,
    number: 4,
    icon: '🧘',
    name: 'Yoga & Mobility',
    description: 'Restore, recover, and prevent injury',
    tag: 'WELLNESS',
    color: 'green'
  },
  {
    id: 5,
    number: 5,
    icon: '🎯',
    name: 'Personal Training',
    description: '1-on-1 dedicated coaching, full customisation',
    tag: 'PREMIUM',
    color: 'blue'
  },
  {
    id: 6,
    number: 6,
    icon: '🥊',
    name: 'Boxing & MMA',
    description: 'Combat conditioning, speed, explosive power',
    tag: 'COMBAT',
    color: 'red'
  },
  {
    id: 7,
    number: 7,
    icon: '❤️',
    name: 'Cardio Studio',
    description: 'Premium machines, live performance tracking',
    tag: 'CARDIO',
    color: 'red'
  },
  {
    id: 8,
    number: 8,
    icon: '🥗',
    name: 'Nutrition Coaching',
    description: 'Personalised diet plans by certified experts',
    tag: 'NUTRITION',
    color: 'green'
  }
]