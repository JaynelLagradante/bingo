import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SpeechService {
  // private synth: SpeechSynthesis;
  private voice: SpeechSynthesisVoice | null = null;

  private isAudioEnabledSubject = new BehaviorSubject<boolean>(true);
  public isAudioEnabled$: Observable<boolean> = this.isAudioEnabledSubject.asObservable(); // Expose as Observable

  private readonly rate = 1;
  private readonly pitch = 1.2;
  private readonly volume = 1;
  private readonly lang = 'en-US';

  private currentAudio: HTMLAudioElement | null = null;
  private _volume: number = 1; // Default volume for audio playback

  constructor() {
    // this.synth = window.speechSynthesis;

    // if (this.synth.onvoiceschanged !== undefined) {
    //   this.synth.onvoiceschanged = () => this.setVoice();
    // }

    // if (this.synth.getVoices().length > 0) {
    //   this.setVoice();
    // }
  }

  // private setVoice(): void {
  //   const voices = this.synth.getVoices();
  //   this.voice =
  //     voices.find(v => v.lang === this.lang && v.name.includes('Google')) ||
  //     voices.find(v => v.lang === this.lang && v.name.includes('Microsoft')) ||
  //     voices.find(v => v.lang.startsWith('en')) ||
  //     null;
  // }

  toggleAudio(): void {
    const currentState = this.isAudioEnabledSubject.value;
    const newState = !currentState;
    this.isAudioEnabledSubject.next(newState);

    // if (!newState) {
    //   this.synth.cancel();
    // }
  }

  speak(text: string): void {
    if (!this.isAudioEnabledSubject.value) {
      return;
    }

    if (!('speechSynthesis' in window)) {
      console.warn('Speech Synthesis not supported by this browser.');
      return;
    }

    // this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.voice = this.voice;
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;
    utterance.lang = this.lang;

    // this.synth.speak(utterance);
  }

  // speakRecording(text: string): void {
  //   if (!this.isAudioEnabledSubject.value) {
  //     return; 
  //   }

  //   const parts = text.split('.').map(s => s.trim());
  //   if (parts.length < 2) {
  //       console.warn('Invalid speak text format. Expected "Letter. Number."');
  //       return;
  //   }
  //   const letter = parts[0];
  //   const number = parts[1];

  //   const filename = `${letter}${number}.mp3`;
  //   const audioPath = `assets/sounds/${filename}`;
  //   if (this.currentAudio) {
  //       this.currentAudio.pause();
  //       this.currentAudio = null; 
  //   }

  //   this.currentAudio = new Audio(audioPath);
  //   this.currentAudio.volume = this._volume;

  //   this.currentAudio.play().catch(error => {
  //       console.error(`Error playing audio file: ${audioPath}`, error);
  //   });
  // }

  speakRecording(text: string,  onAudioEnd?: () => void): void {
    if (!this.isAudioEnabledSubject.value) {
      return;
    }

    let filename = '';
    const parts = text.split('.').map(s => s.trim());
    if (parts.length < 2) {
      filename = `${text}.wav`;
    } else {
      const letter = parts[0];
      const number = parts[1];
      filename = `${letter}${number}.wav`;
    }
    const audioPath = `assets/sounds/${filename}`;

    console.log(audioPath)
    if (!this.currentAudio) {
        this.currentAudio = new Audio();
    }
    
    this.currentAudio.pause();
    this.currentAudio.currentTime = 0; 
    this.currentAudio.src = audioPath;
    this.currentAudio.volume = 1;

    if (onAudioEnd) {
        const removeListener = () => {
            onAudioEnd();
            this.currentAudio?.removeEventListener('ended', removeListener);
        };
        this.currentAudio.addEventListener('ended', removeListener);
    }

    this.currentAudio.play().catch(error => {
        console.error(`Error playing audio file: ${audioPath}`, error);

        if (onAudioEnd) {
            onAudioEnd();
        }
    });
  }
}
