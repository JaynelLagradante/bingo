import { Injectable } from '@angular/core';
import { Pattern } from '../models/bingo.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PatternService {
  private patterns: Pattern[] = [
    {
      id: 1,
      name: 'Blackout',
      imagePath: 'assets/patterns/blackout.jpg',
      description: 'Cover all 25 squares on the card.',
      sound: 'Blackout',
    },
    {
      id: 2,
      name: 'Diagonal',
      imagePath: 'assets/patterns/diagonal.jpg',
      description: 'Cover all squares on both diagonal lines.',
      sound: 'Diagonal',
    },
    {
      id: 3,
      name: 'Inside 4 Corners',
      imagePath: 'assets/patterns/inside4corners.jpg',
      description: 'Cover the four corners of the inner 3x3 square.',
      sound: 'Inside4Corners',
    },
    {
      id: 4,
      name: 'Inside Picture Frame',
      imagePath: 'assets/patterns/insidepictureframe.jpg',
      description: 'Cover the border of the inner 3x3 square.',
      sound: 'insidepictureframe',
    },
    {
      id: 5,
      name: 'Letter I',
      imagePath: 'assets/patterns/letteri.jpg',
      description: 'Form the letter I on the card.',
      sound: 'letteri',
    },
    {
      id: 6,
      name: 'Letter L',
      imagePath: 'assets/patterns/letterl.jpg',
      description: 'Form the letter L on the card.',
      sound: 'letterl',
    },
    {
      id: 7,
      name: 'Letter M',
      imagePath: 'assets/patterns/letterm.jpg',
      description: 'Form the letter M on the card.',
      sound: 'letterm',
    },
    {
      id: 8,
      name: 'Letter N',
      imagePath: 'assets/patterns/lettern.jpg',
      description: 'Form the letter N on the card.',
      sound: 'lettern',
    },
    {
      id: 9,
      name: 'Letter U',
      imagePath: 'assets/patterns/letteru.jpg',
      description: 'Form the letter U on the card.',
      sound: 'letteru',
    },
    {
      id: 10,
      name: 'Letter W',
      imagePath: 'assets/patterns/letterw.jpg',
      description: 'Form the letter W on the card.',
      sound: 'letterw',
    },
    {
      id: 11,
      name: 'Letter Y',
      imagePath: 'assets/patterns/lettery.jpg',
      description: 'Form the letter Y on the card.',
      sound: 'lettery',
    },
    {
      id: 12,
      name: 'Letter Z',
      imagePath: 'assets/patterns/letterz.jpg',
      description: 'Form the letter Z on the card.',
      sound: 'letterz',
    },
    {
      id: 13,
      name: 'Outside 4 Corners',
      imagePath: 'assets/patterns/outside4corners.jpg',
      description: 'Cover the four corner squares of the entire card.',
      sound: 'outside4corners',
    },
    {
      id: 14,
      name: 'Outside Picture Frame',
      imagePath: 'assets/patterns/outsidepictureframe.jpg',
      description: 'Cover the border (frame) of the entire card.',
      sound: 'outsidepictureframe',
    },
    {
      id: 15,
      name: 'Plus Sign',
      imagePath: 'assets/patterns/plus.jpg',
      description: 'Cover the center column and the center row.',
      sound: 'plus',
    },
    {
      id: 16,
      name: 'Railroad Tracks',
      imagePath: 'assets/patterns/railroad.jpg',
      description: 'Cover two parallel lines.',
      sound: 'railroad',
    },
    {
      id: 17,
      name: 'Single Line 4 Corners',
      imagePath: 'assets/patterns/singleline4corners.jpg',
      description: 'Four corners connected by a single line.',
      sound: 'singleline4corners',
    },
    {
      id: 18,
      name: 'Small Diamond',
      imagePath: 'assets/patterns/smalldiamond.jpg',
      description: 'Cover the inner four squares diagonally.',
      sound: 'smalldiamond',
    },
    {
      id: 19,
      name: 'Standard',
      imagePath: 'assets/patterns/standard.jpg',
      description: 'Cover any straight line (horizontal, vertical, or diagonal).',
      sound: 'standard',
    },
    {
      id: 20,
      name: 'Top Bottom',
      imagePath: 'assets/patterns/topbottom.jpg',
      description: 'Cover the top and bottom rows.',
      sound: 'topbottom',
    },
  ];

  constructor() {}

  getPatterns(): Observable<Pattern[]> {
    return of(this.patterns);
  }

  getPatternById(id: number): Pattern | undefined {
    return this.patterns.find(p => p.id === id);
  }
}
