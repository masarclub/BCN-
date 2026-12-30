import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isContentAllowed(contentAge: string | undefined, userAge: number | undefined): boolean {
  if (!userAge || !contentAge) return true;
  
  // Extract number from contentAge (e.g., "+16", "16+", "Age 16", "16")
  const match = contentAge.match(/(\d+)/);
  if (!match) return true;
  
  const requiredAge = parseInt(match[1]);
  return userAge >= requiredAge;
}
