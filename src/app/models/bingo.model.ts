export interface BingoState {
  calledNumbers: { number: number; letter: string }[];
  availableNumbers: number[];
  lastCalledNumber: { number: number; letter: string } | null;
}

export function getBingoLetter(num: number): string {
  if (num >= 1 && num <= 15) return 'B';
  if (num >= 16 && num <= 30) return 'I';
  if (num >= 31 && num <= 45) return 'N';
  if (num >= 46 && num <= 60) return 'G';
  if (num >= 61 && num <= 75) return 'O';
  return '';
}

export interface Pattern {
  id: number;
  name: string;
  imagePath: string; // Path to the image in assets/patterns/
  description?: string;
  sound?: string;
}
