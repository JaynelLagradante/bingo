import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BingoState, getBingoLetter } from '../models/bingo.model';
import { SpeechService } from '../services/speech.service';

const BINGO_STORAGE_KEY = 'bingoStorage';
const ALL_NUMBERS = Array.from({ length: 75 }, (_, i) => i + 1);
const MAX_HISTORY = 10;

@Injectable({
  providedIn: 'root',
})
export class BingoStateService {
  private stateSubject = new BehaviorSubject<BingoState | null>(null);
  public state$: Observable<BingoState | null> = this.stateSubject.asObservable();

  private undoStack: BingoState[] = [];
  private redoStack: BingoState[] = [];

  private excludedNumbers: Set<number> = new Set();

  constructor(private speechService: SpeechService) {
    this.loadInitialState();
  }

  private saveStateToLocalStorage(state: BingoState): void {
    try {
      localStorage.setItem(BINGO_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error saving to local storage', e);
    }
  }

  private loadStateFromLocalStorage(): BingoState | null {
    try {
      const storedState = localStorage.getItem(BINGO_STORAGE_KEY);
      if (storedState) {
        const loadedState = JSON.parse(storedState) as BingoState;
        return loadedState;
      }
    } catch (e) {
      console.error('Error loading from local storage', e);
    }
    return null;
  }

  private getInitialState(): BingoState {
    return {
      calledNumbers: [],
      availableNumbers: [...ALL_NUMBERS],
      lastCalledNumber: null,
    };
  }

  private loadInitialState(): void {
    const loadedState = this.loadStateFromLocalStorage();

    if (loadedState) {
      this.setState(loadedState, false);
    } else {
      this.setState(this.getInitialState(), false);
    }
  }

  private setState(newState: BingoState, record: boolean): void {
    if (record) {
      this.undoStack.push(this.stateSubject.value!);
      this.redoStack = [];
      if (this.undoStack.length > MAX_HISTORY) {
        this.undoStack.shift();
      }
    }

    this.stateSubject.next(newState);
    this.saveStateToLocalStorage(newState);
  }

  callNextNumber(onAudioEnd?: () => void): { number: number; letter: string } | null {
    const currentState = this.stateSubject.value;
    if (!currentState) return null;

    const availableForDraw = currentState.availableNumbers;

    if (availableForDraw.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * availableForDraw.length);
    const newNumber = availableForDraw[randomIndex];
    const newLetter = getBingoLetter(newNumber);

    const newCalledEntry = { number: newNumber, letter: newLetter };

    const spokenText = `${newLetter}. ${newNumber}.`;
    this.speechService.speakRecording(spokenText, onAudioEnd);

    const newAvailable = availableForDraw.filter(n => n !== newNumber);

    const newCalled = [...currentState.calledNumbers, newCalledEntry];

    const newState: BingoState = {
      ...currentState,
      availableNumbers: newAvailable,
      calledNumbers: newCalled,
      lastCalledNumber: newCalledEntry,
    };

    this.setState(newState, true);
    return newCalledEntry;
  }

  resetGame(): void {
    if (!confirm('Are you sure you want to reset the game? This action will clear all history.')) return;
    this.undoStack = [];
    this.redoStack = [];
    this.setState(this.getInitialState(), false);
    localStorage.removeItem(BINGO_STORAGE_KEY);
  }

  undo(): void {
    if (this.undoStack.length === 0) return;
    this.redoStack.push(this.stateSubject.value!);
    const previousState = this.undoStack.pop();
    if (previousState) {
      this.setState(previousState, false);
    }
  }

  redo(): void {
    if (this.redoStack.length === 0) return;
    this.undoStack.push(this.stateSubject.value!);
    const nextState = this.redoStack.pop();
    if (nextState) {
      this.setState(nextState, false);
    }
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }
  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  updateExcludedNumbers(disabledNumbers: number[]): void {
    this.excludedNumbers = new Set(disabledNumbers);
    const currentState = this.stateSubject.value;
    if (currentState) {
      const newAvailable = ALL_NUMBERS.filter(
        n => !this.excludedNumbers.has(n) && !currentState.calledNumbers.some(cn => cn.number === n)
      );

      const newState: BingoState = {
        ...currentState,
        availableNumbers: newAvailable,
      };
      this.setState(newState, false);
    }
  }
}
