import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatQueueNumber(sequence: number) {
  return `KPS-${String(sequence).padStart(3, '0')}`;
}
