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
  isResetModalVisible = false;
  private _volume: number = 1;
  private shuffleAudio: HTMLAudioElement;
  enableNextButton = true;

  constructor(
    public bingoStateService: BingoStateService,
    private speechService: SpeechService
  ) {
    this.bingoState$ = this.bingoStateService.state$;
    this.isAudioEnabled$ = this.speechService.isAudioEnabled$;

    this.shuffleAudio = new Audio('assets/sounds/shuffling2.wav');
    this.shuffleAudio.volume = this._volume;
    this.shuffleAudio.load();
  }

  private playShuffleSound(): void {
    this.shuffleAudio.currentTime = 0;
    this.shuffleAudio.play().catch(error => {
      console.error('Error playing shuffle sound:', error);
    });
  }

  callNext(): void {
    if (this.isCalling) return;
    // this.unlockAudioIfNecessary();
    this.isCalling = true;
    this.enableNextButton = false;

    const minDelay = 1000;
    const maxDelay = 2000;

    const randomDelay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    this.playShuffleSound();

    setTimeout(() => {
      this.shuffleAudio.pause();
      this.shuffleAudio.currentTime = 0;
      this.bingoStateService.callNextNumber(() => {
        this.isCalling = false;
        this.enableNextButton = true;
        this.focusNextButton();
      });
      this.isCalling = false;
    }, randomDelay);
  }

  focusNextButton(): void {
    setTimeout(() => {
      if (this.nextButton && this.nextButton.nativeElement) {
        this.nextButton.nativeElement.focus();
      }
    }, 100);
  }

  showResetModal(): void {
    this.isResetModalVisible = true;
  }

  undo(): void {
    this.bingoStateService.undo();
  }

  redo(): void {
    this.bingoStateService.redo();
  }

  confirmResetGame(): void {
    this.isResetModalVisible = false;
    this.bingoStateService.resetGame();
    this.selectedPattern = null;
    if (this.bingoBoard) {
      this.bingoBoard.resetColumnStatus();
    }
    this.focusNextButton();
  }

  cancelResetGame(): void {
    this.isResetModalVisible = false;
    this.focusNextButton();
  }

  resetGame(): void {
    this.showResetModal();
  }

  toggleAudio(): void {
    this.speechService.toggleAudio();
  }

  // private unlockAudioIfNecessary(): void {
  //   if (this.hasInteracted) return;
  //   if ('speechSynthesis' in window) {
  //     const synth = window.speechSynthesis;
  //     if (!synth.speaking) {
  //       const dummyUtterance = new SpeechSynthesisUtterance('');
  //       synth.speak(dummyUtterance);
  //       synth.cancel();
  //     }
  //   }
  //   this.hasInteracted = true;
  // }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  showPatternModal(): void {
    this.isPatternModalVisible = true;
  }

  hidePatternModal(pattern?: Pattern): void {
    this.isPatternModalVisible = false;
    if (pattern) {
      this.selectedPattern = pattern;
      console.log('Selected pattern:', pattern.name);
      if (pattern.sound) {
        this.speechService.speakRecording(pattern.sound);
      }
    }
  }

  showSelectedPattern(): void {
    if (this.selectedPattern) {
      this.isShowSelectedPatternModalVisible = true;
      if (this.selectedPattern.sound) {
        this.speechService.speakRecording(this.selectedPattern.sound);
      }
    } else {
      alert('Please select a pattern first using the Patterns button.');
    }
  }

  hideShowSelectedPatternModal(): void {
    this.isShowSelectedPatternModalVisible = false;
  }

  handleColumnToggle(disabledNumbers: number[]): void {
    this.bingoStateService.updateExcludedNumbers(disabledNumbers);
  }
}
