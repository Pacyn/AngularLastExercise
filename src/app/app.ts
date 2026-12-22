import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Random } from './random/random';
// import { List } from './list/list';

@Component({
  // imports: [RouterOutlet, Random, List],
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularProject');
  testString = "I have an IDEA";
  
}
