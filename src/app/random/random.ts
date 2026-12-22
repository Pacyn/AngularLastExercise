import { Component, Input } from '@angular/core';
import { RandomService } from '../randomize';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {

  @Input() max: number = 100;

  randomNumber: number = 0;

  constructor(private randomService: RandomService) { }

  generateNumber(): void {
    this.randomNumber = this.randomService.getRandomNumber(this.max);
  }

  get isLow(): boolean {
    return this.randomNumber <= 0.5 * this.max;
  }

}
