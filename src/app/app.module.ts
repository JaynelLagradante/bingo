import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BingoBoardComponent } from './bingo-board/bingo-board.component';
import { NumberDisplayComponent } from './number-display/number-display.component';
import { PatternModalComponent } from './pattern-modal/pattern-modal.component';
import { ShowPatternModalComponent } from './show-pattern-modal/show-pattern-modal.component';
import { ResetModalComponent } from './reset-modal/reset-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    BingoBoardComponent,
    NumberDisplayComponent,
    PatternModalComponent,
    ShowPatternModalComponent,
    ResetModalComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
