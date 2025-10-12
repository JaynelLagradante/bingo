import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-reset-modal',
  template: `
    <div class="modal-backdrop" (click)="cancel.emit()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <h2>Reset Bingo Game?</h2>
        <p>Are you sure you want to reset the game? This action will clear all history and called numbers.</p>

        <div class="modal-actions">
          <button class="secondary-btn" (click)="cancel.emit()">Cancel</button>
          <button class="danger-btn" (click)="confirm.emit()">Confirm Reset</button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./reset-modal.component.css'],
})
export class ResetModalComponent {
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
