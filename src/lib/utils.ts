import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes and handles conflicts properly
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Responsive padding from edges
 * Returns consistent horizontal padding classes
 */
export const edgePadding = {
  sm: "px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16",
  md: "px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20",
  lg: "px-8 sm:px-12 md:px-16 lg:px-20 xl:px-24",
  xl: "px-12 sm:px-16 md:px-20 lg:px-24 xl:px-32",
  "2xl": "px-16 sm:px-20 md:px-24 lg:px-32 xl:px-40",
};

/**
 * Responsive margin from edges
 */
export const edgeMargin = {
  sm: "mx-4 sm:mx-6 md:mx-8 lg:mx-12 xl:mx-16",
  md: "mx-6 sm:mx-8 md:mx-12 lg:mx-16 xl:mx-20",
  lg: "mx-8 sm:mx-12 md:mx-16 lg:mx-20 xl:mx-24",
  xl: "mx-12 sm:mx-16 md:mx-20 lg:mx-24 xl:mx-32",
  "2xl": "mx-16 sm:mx-20 md:mx-24 lg:mx-32 xl:mx-40",
};

/**
 * Responsive container max-width
 */
export const containerWidth = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  "7xl": "max-w-7xl",
  full: "max-w-full",
};








