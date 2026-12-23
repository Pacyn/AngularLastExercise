import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { WeatherService } from '../services/weather';
import { Weather } from '../models/weather';
import { Location } from '../models/location';
import { LocationService } from '../services/location';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink,FormsModule,MatCardModule,MatChipsModule,MatFormFieldModule,MatInputModule,MatButtonModule,],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  locationId = 0;
  location?: Location;
  weather: Weather[] = [];

  temperature: number | null = null;
  dateInput = '';
  errorMessage = '';
  weatherError = '';

  constructor(
    private route: ActivatedRoute,
    private locationService: LocationService,
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.locationId = Number(params.get('id'));
      this.loadDetails(this.locationId);
    });
  }

  loadDetails(id: number): void {
    this.errorMessage = '';
    this.weatherError = '';

    this.locationService.getLocationById(id).subscribe({
      next: (data) => {
        this.location = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.location = undefined;
        this.errorMessage = this.formatHttpError(err, 'Nie znaleziono lokalizacji.');
        this.cdr.detectChanges();
      },
    });

    this.weatherService.getWeather(id).subscribe({
      next: (data) => {
        this.weather = Array.isArray(data) ? data : [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.weather = [];
        this.weatherError = this.formatHttpError(err, 'Nie udało się pobrać pomiarów.');
        this.cdr.detectChanges();
      },
    });
  }

  addWeather(): void {
    this.weatherError = '';

    if (this.temperature === null || Number.isNaN(this.temperature) || !this.dateInput) {
      this.weatherError = 'Podaj temperaturę oraz datę pomiaru.';
      return;
    }

    const payload = {
      temperature: Number(this.temperature),
      date: this.dateInput.length === 16 ? `${this.dateInput}:00` : this.dateInput,
    };

    this.weatherService.addWeather(this.locationId, payload).subscribe({
      next: (created) => {
        this.weather = [...this.weather, created];
        this.temperature = null;
        this.dateInput = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.weatherError = this.formatHttpError(err, 'Nie udało się dodać pomiaru.');
        this.cdr.detectChanges();
      },
    });
  }

  private formatHttpError(err: any, fallback: string): string {
    if (err?.status === 0) {
      return 'Brak połączenia z backendem (http://localhost:55847).';
    }
    return err?.error?.message || `${fallback} (HTTP ${err?.status ?? 'err'})`;
  }
}