import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { BingoStateService } from './state/bingo-state.service';
import { Observable, Subject } from 'rxjs';
import { BingoState, Pattern } from './models/bingo.model';
import { SpeechService } from './services/speech.service';
import { BingoBoardComponent } from './bingo-board/bingo-board.component';

@Component({
  selector: 'app-root',
  templateUrl: `./app.component.html`,
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnDestroy {
  @ViewChild(BingoBoardComponent) bingoBoard!: BingoBoardComponent;
  @ViewChild('nextButton', { static: false }) nextButton!: ElementRef<HTMLButtonElement>;
  bingoState$: Observable<BingoState | null>;
  isAudioEnabled$: Observable<boolean>;
  isCalling = false;
  private destroy$ = new Subject<void>();
  private hasInteracted = false;

  isPatternModalVisible = false;
  selectedPattern: Pattern | null = null;

  isShowSelectedPatternModalVisible = false;

  constructor(
    public bingoStateService: BingoStateService,
    private speechService: SpeechService
  ) {
    this.bingoState$ = this.bingoStateService.state$;
    this.isAudioEnabled$ = this.speechService.isAudioEnabled$;
  }

  callNext(): void {
    if (this.isCalling) return;
    this.unlockAudioIfNecessary();
    this.isCalling = true;

    const minDelay = 1000;
    const maxDelay = 2000;

    const randomDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

    setTimeout(() => {
      this.bingoStateService.callNextNumber(
        () => {
          this.isCalling = false; // Unlock button
          this.focusNextButton(); // Return focus to the button
        }
      );
      this.isCalling = false;
    }, randomDelay);
  }

  focusNextButton(): void {
    if (this.nextButton && this.nextButton.nativeElement) {
      this.nextButton.nativeElement.focus();
    }
  }

  undo(): void {
    this.bingoStateService.undo();
  }
  redo(): void {
    this.bingoStateService.redo();
  }
  resetGame(): void {
    this.bingoStateService.resetGame();
    this.selectedPattern = null;
    if (this.bingoBoard) {
      this.bingoBoard.resetColumnStatus();
    }
    this.focusNextButton();
  }
  toggleAudio(): void {
    this.speechService.toggleAudio();
  }

  private unlockAudioIfNecessary(): void {
    if (this.hasInteracted) return;
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (!synth.speaking) {
        const dummyUtterance = new SpeechSynthesisUtterance('');
        synth.speak(dummyUtterance);
        synth.cancel();
      }
    }
    this.hasInteracted = true;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  showPatternModal(): void {
    this.isPatternModalVisible = true;
  }

  // Handles the modal closing, and captures the selected pattern if provided
  hidePatternModal(pattern?: Pattern): void {
    this.isPatternModalVisible = false;
    if (pattern) {
      this.selectedPattern = pattern;
      console.log('Selected pattern:', pattern.name);
      // Optionally, announce the selected pattern
      if(pattern.sound) {
        this.speechService.speakRecording(pattern.sound);
      }
    }
  }

  showSelectedPattern(): void {
    if (this.selectedPattern) {
      this.isShowSelectedPatternModalVisible = true; // Show the new modal
      // Optionally, announce the pattern again when showing it
      if(this.selectedPattern.sound) {
        this.speechService.speakRecording(this.selectedPattern.sound);
      }
    } else {
      alert('Please select a pattern first using the ⭐ Patterns button.');
    }
  }

  // --- NEW METHOD ---
  hideShowSelectedPatternModal(): void {
    this.isShowSelectedPatternModalVisible = false;
  }

  handleColumnToggle(disabledNumbers: number[]): void {
    // Pass the array of all numbers that should now be excluded from the draw pool
    this.bingoStateService.updateExcludedNumbers(disabledNumbers);
  }
}
