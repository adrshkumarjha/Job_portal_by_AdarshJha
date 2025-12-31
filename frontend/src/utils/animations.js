/**
 * Master Animation Variants 2025 - FINAL VERSION
 * This file consolidates all animations for:
 * Navbar, Home, Hero, Jobs, Filters, Profile, & Dialogs.
 */

// 1. Navigation & Global Page Entry
export const navVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

export const pageVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 0.5 } 
  }
};

// General fade-in for page transitions
export const pageFade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 }
};


// 2. Containers & Staggering (Used for Job Grids, Filter Pills, and Table Rows)
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.08, 
      delayChildren: 0.1 
    }
  }
};


// 3. Section Transitions (Slide & Fade)
export const slideIn = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export const slideUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

// Section slide-up for Home components with custom delay support (usage: variants={sectionVariants} custom={0.2})
export const sectionVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: { delay: delay, duration: 0.5 }
  })
};


// 4. Micro-interactions (Buttons, Links, Filters, and Badges)
export const btnHover = { 
  scale: 1.05, 
  transition: { type: "spring", stiffness: 400, damping: 10 } 
};

export const btnTap = { 
  scale: 0.95 
};

// For Navigation Links sliding from left
export const navLinkVariants = {
  hidden: { x: -10, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 120 }
  }
};

// High-quality Spring Lift for Job Cards
export const cardHover = {
  y: -8,
  transition: { type: "spring", stiffness: 300, damping: 20 }
};

// Smooth pop effect for Badges, Bento Cards, and Dialogs
export const popIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1, 
    transition: { type: "spring", stiffness: 200, damping: 15 } 
  }
};

// For smooth appearance of individual filter pills
export const filterItemFade = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.3 } 
  }
};


// 5. Continuous & Scroll Animations
// Floating effect for Hero visual cards (Non-fading loop)
export const float = {
  y: [0, -12, 0],
  transition: { 
    duration: 3, 
    repeat: Infinity, 
    ease: "easeInOut" 
  }
};

// Standard scroll reveal for categories or footer
export const scrollRevealVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.5 } 
  }
};
