import { Component, signal } from '@angular/core';
import { DemoComponent } from './demo.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [DemoComponent],
})
export class App {
  messageFromChild = signal<string>('');
  mutableInputMessage = signal<string>('Default Message');
}
