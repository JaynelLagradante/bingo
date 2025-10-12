import { Component, Input, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { BingoStateService } from '../state/bingo-state.service';

@Component({
  selector: 'app-number-display',
  template: `
    <div class="display-container" *ngIf="calledNumbers.length > 0 || getLetter()">
      <div class="last-number-display" [class.exciting]="isCalling">
        <div class="bingo-call">
          <span class="bingo-letter">{{ getLetter() }}</span>
          <span class="number-value">{{ getNumber() }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .display-container {
        margin: 20px 0;
        text-align: center;
      }
      .last-number-display {
        display: inline-block;
        border: 5px solid #122385ff;
        padding: 10px 20px;
        border-radius: 10px;
        background-color: #e8eaf6;
        transition: all 0.3s ease;
        min-width: 250px; /* Ensure space for the large number */
        min-height: 170px;
      }

      @media (min-width: 1200px) {
        .last-number-display {
          min-width: 300px;
          min-height: 250px;
          padding: 20px 30px; /* Add more padding on larger screens */
        }
      }

      .label {
        font-size: 1rem;
        color: #122385ff;
        font-weight: bold;
        margin-bottom: 5px;
      }
      .bingo-call {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
      }
      .bingo-letter {
        font-size: clamp(9rem, 15vw, 10rem);
        font-weight: 700;
        color: #122385ff;
        margin-right: 10px;
        min-width: 30px; /* Consistent spacing */
      }
      .number-value {
        font-size: clamp(10rem, 20vw, 15rem);
        font-weight: 900;
        color: #851313ff;
        min-width: 80px; /* Consistent spacing */
      }
      /* --- Excitement Effect --- */
      .exciting {
        box-shadow: 0 0 15px rgba(255, 64, 129, 0.7);
        background-color: #fce4ec;
        animation: pulse 0.5s infinite alternate;
      }
      @keyframes pulse {
        from {
          transform: scale(1);
        }
        to {
          transform: scale(1.05);
        }
      }
    `,
  ],
})
export class NumberDisplayComponent implements OnChanges, OnDestroy {
  @Input() lastNumber: { number: number; letter: string } | null = null;
  @Input() isCalling: boolean = false;
  flickerNumber: number | null = null;
  private flickerInterval: any;
  private availableNumbers: number[] = [];
  public calledNumbers: { number: number; letter: string }[] = [];

  constructor(private bingoStateService: BingoStateService) {
    this.bingoStateService.state$.subscribe(state => {
      this.availableNumbers = state ? state.availableNumbers : [];
      this.calledNumbers = state ? state.calledNumbers : [];
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isCalling']) {
      if (this.isCalling) {
        this.startFlicker();
      } else {
        this.stopFlicker();
      }
    }
  }

  startFlicker(): void {
    if (this.flickerInterval) {
      clearInterval(this.flickerInterval);
    }

    this.flickerInterval = setInterval(() => {
      if (this.availableNumbers.length > 0) {
        const randomIndex = Math.floor(Math.random() * this.availableNumbers.length);
        this.flickerNumber = this.availableNumbers[randomIndex];
      } else {
        this.flickerNumber = null;
      }
    }, 50);
  }

  stopFlicker(): void {
    if (this.flickerInterval) {
      clearInterval(this.flickerInterval);
      this.flickerInterval = null;
      this.flickerNumber = null;
    }
  }

  getLetter(): string {
    if (this.isCalling) {
      return this.flickerNumber ? this.getFlickerLetter() : '?';
    }
    return this.lastNumber?.letter || '';
  }

  getNumber(): string {
    if (this.isCalling) {
      return this.flickerNumber?.toString() || '';
    }
    return this.lastNumber?.number.toString() || '';
  }

  getFlickerLetter(): string {
    if (this.flickerNumber) {
      if (this.flickerNumber >= 1 && this.flickerNumber <= 15) return 'B';
      if (this.flickerNumber >= 16 && this.flickerNumber <= 30) return 'I';
      if (this.flickerNumber >= 31 && this.flickerNumber <= 45) return 'N';
      if (this.flickerNumber >= 46 && this.flickerNumber <= 60) return 'G';
      if (this.flickerNumber >= 61 && this.flickerNumber <= 75) return 'O';
    }
    return '?';
  }

  ngOnDestroy(): void {
    this.stopFlicker();
  }
}
