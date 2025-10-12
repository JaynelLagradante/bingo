import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { PatternService } from '../services/pattern.service';
import { Pattern } from '../models/bingo.model';

@Component({
  selector: 'app-pattern-modal',
  template: `
    <div class="modal-backdrop" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <h2>Select Winning Pattern</h2>

        <div class="pattern-grid">
          <div *ngFor="let pattern of patterns" class="pattern-card" (click)="onSelect(pattern)">
            <img [src]="pattern.imagePath" [alt]="pattern.name" />
            <h3>{{ pattern.name }}</h3>
            <p>{{ pattern.description }}</p>
          </div>
        </div>

        <button class="modal-close-btn" (click)="onClose()">Close</button>
      </div>
    </div>
  `,
  styles: [
    `
      /* --- Modal Base --- */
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
        z-index: 1000;
      }
      .modal-content {
        font-family: Arial, sans-serif;
        width: 100%;
        background: white;
        padding: 20px;
        border-radius: 8px;
        max-width: 90vw;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
      }
      h2 {
        color: #122385ff;
        margin-top: 0;
      }

      /* --- Pattern Grid --- */
      .pattern-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-top: 20px;
        color: #122385ff;
      }
      .pattern-card {
        border: 2px solid #ddd;
        border-radius: 8px;
        padding: 10px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
      }
      .pattern-card:hover {
        border-color: #ff4081;
        box-shadow: 0 0 10px rgba(255, 64, 129, 0.5);
        background-color: #fce4ec;
      }
      .pattern-card img {
        width: 100%;
        max-height: 150px;
        object-fit: contain;
        border-bottom: 1px solid #eee;
        margin-bottom: 10px;
      }
      .modal-close-btn {
        margin-top: 20px;
        background-color: #f44336;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
      }
    `,
  ],
})
export class PatternModalComponent implements OnInit {
  @Output() close = new EventEmitter<Pattern | undefined>();
  patterns: Pattern[] = [];

  constructor(private patternService: PatternService) {}

  ngOnInit() {
    this.patternService.getPatterns().subscribe(p => (this.patterns = p));
  }

  onSelect(pattern: Pattern): void {
    // Emit the selected pattern back to the App Component
    this.close.emit(pattern);
  }

  onClose(): void {
    // Emit undefined to close the modal without selecting
    this.close.emit(undefined);
  }
}
