export const COLORS = {
  // Brand Colors (Swiggy Orange & White)
  primary: '#FC8019',       // Swiggy Vibrant Orange
  primaryDark: '#E25600',   // Deep Orange
  primaryLight: '#FFA35C',  // Light Orange
  primaryMuted: 'rgba(252, 128, 25, 0.12)', // Soft Orange Tint
  
  // Backgrounds (Clean Swiggy White & Light Mode)
  bgDarkest: '#FFFFFF',
  bgDark: '#F4F5F7',        // Main Page Background (Light Gray)
  bgCard: '#FFFFFF',        // Card Background (Pure White)
  bgCardHover: '#FAFAFA',
  bgInput: '#FFFFFF',       // Input Background
  
  // Borders
  border: '#E2E8F0',        // Subtle divider
  borderLight: '#F1F5F9',
  borderGold: '#FC8019',    // Swiggy Orange Accent Border
  
  // Text Colors (High Contrast on White)
  textPrimary: '#1E293B',   // Dark Charcoal / Slate
  textSecondary: '#686B78', // Swiggy Subtitle Gray
  textMuted: '#93959F',     // Muted Gray
  textGold: '#FC8019',      // Orange Highlight Text
  
  // Status Colors
  success: '#10B981',       // Emerald Green
  successMuted: 'rgba(16, 185, 129, 0.12)',
  warning: '#F59E0B',       // Amber
  warningMuted: 'rgba(245, 158, 11, 0.12)',
  danger: '#EF4444',        // Red
  dangerMuted: 'rgba(239, 68, 68, 0.12)',
  info: '#3B82F6',          // Blue
  infoMuted: 'rgba(59, 130, 246, 0.12)',
  purple: '#8B5CF6',
  purpleMuted: 'rgba(139, 92, 246, 0.12)',
};

export const ALLOWED_CITIES = [
  'Vijayawada',
  'Guntur',
  'Visakhapatnam',
  'Tirupati',
  'Kakinada',
  'Nellore',
  'Kurnool',
  'Rajahmundry',
  'Kadapa',
  'Anantapur',
  'Kalasalingam Academy of Research and Education',
  'Krishnan Koil',
  'Srivilliputtur',
  'Rajapalayam',
  'Virudhunagar'
];

export const INITIATIVES = [
  {
    id: 'annamitra-seva',
    name: 'Annamitra Seva',
    icon: 'Utensils',
    emoji: '🍛',
    tagline: 'Surplus Food Distribution',
    description: 'Connect surplus cooked food, groceries, and packaged meals with local families and shelters.',
    color: '#10B981',
    bgColor: 'rgba(16, 185, 129, 0.15)',
  },
  {
    id: 'vidya-jyothi',
    name: 'Vidya Jyothi',
    icon: 'GraduationCap',
    emoji: '📚',
    tagline: 'Student & Education Support',
    description: 'Sponsor school fees, stationery, books, uniforms, and learning essentials for bright children.',
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.15)',
  },
  {
    id: 'suraksha-setu',
    name: 'Suraksha Setu',
    icon: 'Shield',
    emoji: '🛡️',
    tagline: 'Emergency Essentials & Safety',
    description: 'Provide hygiene kits, protective wear, emergency rations, and safety nets to vulnerable citizens.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.15)',
  },
  {
    id: 'punarasha',
    name: 'PunarAsha',
    icon: 'Recycle',
    emoji: '🔄',
    tagline: 'Rehabilitation & Reusable Items',
    description: 'Donate wearable clothes, electronics, appliances, and usable furniture to rebuild lives.',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.15)',
  },
  {
    id: 'raksha-jyothi',
    name: 'Raksha Jyothi',
    icon: 'Zap',
    emoji: '⚡',
    tagline: 'Critical Crisis & Medical Aid',
    description: 'Urgent medical expenses, accident response support, and stray animal rescue care.',
    color: '#EF4444',
    bgColor: 'rgba(239, 68, 68, 0.15)',
  },
  {
    id: 'jyothi-nilayam',
    name: 'Jyothi Nilayam',
    icon: 'Home',
    emoji: '🏛️',
    tagline: 'Shelter & Habitat Support',
    description: 'Direct support for orphanages, old-age homes, and animal shelters with infrastructure & provisions.',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.15)',
  },
];
