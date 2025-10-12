import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Pattern } from '../models/bingo.model';

@Component({
  selector: 'app-show-pattern-modal',
  template: `
    <div class="modal-backdrop" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <h2>Current Winning Pattern: {{ pattern?.name }}</h2>

        <div *ngIf="pattern" class="selected-pattern-display">
          <img [src]="pattern.imagePath" [alt]="pattern.name" />
          <p>{{ pattern.description }}</p>
        </div>
        <div *ngIf="!pattern">
          <p>No pattern selected.</p>
        </div>

        <button class="modal-close-btn" (click)="onClose()">Close</button>
      </div>
    </div>
  `,
  styles: [
    `
      /* --- Modal Base (Similar to PatternModalComponent) --- */
      .modal-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1001; /* Higher z-index than the selection modal */
      }
      .modal-content {
        font-family: Arial, sans-serif;
        background: white;
        padding: 20px;
        border-radius: 8px;
        max-width: 80vw;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        text-align: center; /* Center content inside */
      }
      h2 {
        color: #122385ff;
        margin-top: 0;
      }

      /* --- Selected Pattern Display --- */
      .selected-pattern-display {
        margin-top: 20px;
      }
      .selected-pattern-display img {
        max-width: 100%;
        max-height: 400px; /* Limit height for large images */
        object-fit: contain;
        border: 1px solid #eee;
        border-radius: 5px;
        margin-bottom: 15px;
      }
      .selected-pattern-display p {
        font-size: 1.1rem;
        color: #555;
      }

      .modal-close-btn {
        margin-top: 20px;
        background-color: #f44336; /* Different color for this close button */
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
      }
      .modal-close-btn:hover {
        background-color: #f44336;
      }
    `,
  ],
})
export class ShowPatternModalComponent {
  @Input() pattern: Pattern | null = null; // Input to receive the pattern to display
  @Output() close = new EventEmitter<void>(); // Emits when the modal should close

  onClose(): void {
    this.close.emit();
  }
}
