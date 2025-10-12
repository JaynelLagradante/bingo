import { Component, Input, OnInit, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { BingoState } from '../models/bingo.model'; // Import getBingoLetter
const COLUMN_STATUS_KEY = 'bingoColumnStatus';

@Component({
  selector: 'app-bingo-board',
  template: `
    <div class="bingo-board-container">
      <!-- <h2>Bingo Board Tracker</h2> -->

      <div class="bingo-header">
        <button
          *ngFor="let letter of BINGO_LETTERS; let j = index"
          class="header-letter"
          [ngClass]="{ 'not-selected': !isColumnEnabled(j) }"
          (click)="toggleColumn(j)"
        >
          {{ letter }}
        </button>
      </div>

      <div class="bingo-grid">
        <ng-container *ngFor="let row of BINGO_ROWS_COUNT; let i = index">
          <div
            *ngFor="let col of BINGO_LETTERS; let j = index"
            class="board-chip"
            [class.called]="isCalled(getNumberForCell(i, j))"
            [class.last-called]="isLastCalled(getNumberForCell(i, j))"
            [class.disabled]="!isColumnEnabled(j)"
          >
            {{ getNumberForCell(i, j) }}
          </div>
        </ng-container>
      </div>

      <!-- <ng-container *ngIf="state?.calledNumbers?.length === 0">
        <p class="start-message">Ready to call the first number!</p>
      </ng-container> -->
    </div>
  `,
  styleUrls: [`bingo-board.component.css`],
})
export class BingoBoardComponent implements OnInit, OnChanges {
  // Added OnChanges
  @Input() state: BingoState | null = null;
  @Output() columnToggled = new EventEmitter<number[]>();
  BINGO_LETTERS = ['B', 'I', 'N', 'G', 'O'];
  BINGO_ROWS_COUNT = Array.from({ length: 15 }, (_, i) => i); // Array for 15 rows (0-14)
  columnStatus: boolean[] = [true, true, true, true, true]; // B, I, N, G, O
  private calledSet: Set<number> = new Set();

  ngOnInit() {
    this.loadColumnStatus();
    
    setTimeout(() => {
        this.columnToggled.emit(this.getDisabledNumbers());
    }, 0); 
  }

  private loadColumnStatus(): void {
    try {
        const savedStatus = localStorage.getItem(COLUMN_STATUS_KEY);
        if (savedStatus) {
            const parsedStatus = JSON.parse(savedStatus);
            if (Array.isArray(parsedStatus) && parsedStatus.length === 5) {
                this.columnStatus = parsedStatus;
            }
        }
    } catch (e) {
        console.error('Error loading column status from local storage', e);
    }
  }

  private saveColumnStatus(): void {
    try {
        localStorage.setItem(COLUMN_STATUS_KEY, JSON.stringify(this.columnStatus));
    } catch (e) {
        console.error('Error saving column status to local storage', e);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['state'] && this.state && this.state.calledNumbers) {
      this.calledSet = new Set(this.state.calledNumbers.map(e => e.number));
    }
  }

  getNumberForCell(rowIndex: number, colIndex: number): number {
    return colIndex * 15 + (rowIndex + 1);
  }

  isCalled(num: number): boolean {
    return this.calledSet.has(num);
  }

  isLastCalled(num: number): boolean {
    return this.state?.lastCalledNumber?.number === num;
  }

  // --- NEW: Toggle function ---
  // toggleColumn(colIndex: number): void {
  //   this.columnStatus[colIndex] = !this.columnStatus[colIndex];

  //   // Calculate the list of disabled numbers to send to the parent/service
  //   const disabledNumbers = this.getDisabledNumbers();
  //   this.columnToggled.emit(disabledNumbers);
  // }
  toggleColumn(colIndex: number): void {
    this.columnStatus[colIndex] = !this.columnStatus[colIndex];
    this.saveColumnStatus(); 
    const disabledNumbers = this.getDisabledNumbers();
    this.columnToggled.emit(disabledNumbers);
  }

  // --- UPDATED: Reset function to reset and clear state ---
  public resetColumnStatus(): void {
    this.columnStatus = [true, true, true, true, true];
    try {
        localStorage.removeItem(COLUMN_STATUS_KEY);
    } catch (e) {
        console.error('Error clearing column status from local storage', e);
    }
    
    // 3. Notify the parent/service
    this.columnToggled.emit(this.getDisabledNumbers()); 
  }

  // --- NEW: Helper to check column status ---
  isColumnEnabled(colIndex: number): boolean {
    return this.columnStatus[colIndex];
  }

  // --- NEW: Helper to generate all numbers for the currently disabled columns ---
  getDisabledNumbers(): number[] {
    const disabledNums: number[] = [];
    for (let j = 0; j < this.BINGO_LETTERS.length; j++) {
      if (!this.columnStatus[j]) {
        // If column is disabled, add all 15 numbers from that column
        for (let i = 0; i < 15; i++) {
          disabledNums.push(this.getNumberForCell(i, j));
        }
      }
    }
    return disabledNums;
  }

  // public resetColumnStatus(): void {
  //   this.columnStatus = [true, true, true, true, true];
  //   this.columnToggled.emit(this.getDisabledNumbers());
  // }
}
