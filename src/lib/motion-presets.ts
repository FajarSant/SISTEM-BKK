/**
 * Motion & Animation Utilities
 * Preset animasi yang smooth untuk digunakan di seluruh aplikasi
 */

import { Variants, TargetAndTransition } from 'framer-motion';

// Easing functions yang kompatibel dengan Framer Motion
// Menggunakan cubic-bezier arrays (bukan string)
export const easings = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeIn: [0.55, 0, 1, 0.45] as const,
  easeInOut: [0.45, 0, 0.55, 1] as const,
  customEase: [0.25, 0.46, 0.45, 0.94] as const,
};

/**
 * Animasi Fade In - Sederhana dan smooth
 */
export const fadeInAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: {
    duration: 0.6,
    ease: easings.easeOut,
  },
};

/**
 * Animasi Fade In + Slide Up - Classic entrance
 */
export const fadeInUpAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    ease: easings.easeOut,
  },
};

/**
 * Animasi Fade In + Slide Down
 */
export const fadeInDownAnimation = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    ease: easings.customEase,
  },
};

/**
 * Animasi Fade In + Slide Left
 */
export const fadeInLeftAnimation = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: {
    duration: 0.6,
    ease: easings.customEase,
  },
};

/**
 * Animasi Fade In + Slide Right
 */
export const fadeInRightAnimation = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: {
    duration: 0.6,
    ease: easings.customEase,
  },
};

/**
 * Animasi Scale + Fade In - Untuk cards dan containers
 */
export const scaleInAnimation = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: {
    duration: 0.6,
    ease: easings.customEase,
  },
};

/**
 * Animasi Shimmer - Untuk skeleton loaders
 */
export const shimmerAnimation: TargetAndTransition = {
  opacity: [0.5, 1, 0.5],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: easings.easeInOut,
  },
};

/**
 * Animasi Pulse - Untuk elements yang butuh perhatian
 */
export const pulseAnimation = {
  animate: {
    scale: [1, 1.02, 1],
    opacity: [1, 0.95, 1],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: easings.easeInOut,
  },
};

/**
 * Stagger Container - Untuk multiple items dengan delay
 * Gunakan di parent container - PERBAIKAN: menghapus initial dan whileInView dari object
 */
export const staggerContainerAnimation: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Stagger Item - Untuk child items dalam stagger container
 */
export const staggerItemAnimation: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easings.customEase,
    },
  },
};

/**
 * Viewport Settings untuk Scroll Trigger
 * Gunakan sebagai prop terpisah, bukan di dalam object animation
 */
export const viewportSettings = {
  once: true,
  amount: 0.1,
  margin: "0px 0px -100px 0px",
};

/**
 * Viewport Settings Aggressive - Trigger lebih awal
 */
export const viewportSettingsAggressive = {
  once: true,
  amount: 0.05,
  margin: "0px 0px -150px 0px",
};

/**
 * Viewport Settings Conservative - Trigger lebih lambat
 */
export const viewportSettingsConservative = {
  once: true,
  amount: 0.25,
  margin: "0px 0px 0px 0px",
};

/**
 * Animasi untuk Navbar/Header
 */
export const navbarAnimation = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: {
    duration: 0.7,
    ease: easings.customEase,
  },
};

/**
 * Animasi untuk Hero Section
 */
export const heroTitleAnimation = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
    ease: easings.easeOut,
    delay: 0.1,
  },
};

export const heroSubtitleAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
    ease: easings.easeOut,
    delay: 0.3,
  },
};

export const heroButtonAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
    ease: easings.easeOut,
    delay: 0.5,
  },
};

/**
 * Animasi untuk Button Hover
 */
export const buttonHoverAnimation = {
  whileHover: { scale: 1.05, y: -2 },
  whileTap: { scale: 0.95 },
  transition: {
    duration: 0.3,
    ease: easings.easeOut,
  },
};

/**
 * Animasi untuk Card Hover - DIPERBAIKI (menghapus properti shadow yang tidak valid)
 */
export const cardHoverAnimation = {
  whileHover: { 
    y: -8,
  },
  transition: {
    duration: 0.3,
    ease: easings.easeOut,
  },
};