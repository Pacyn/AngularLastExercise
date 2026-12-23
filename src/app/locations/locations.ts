import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDivider } from '@angular/material/divider'; // <- popraw na @angular/material/divider
import { MatButtonModule } from '@angular/material/button';

import { Location } from '../models/location';
import { LocationService } from '../services/location';

@Component({
  standalone: true,
  imports: [
    RouterLink,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatDivider
  ],
  selector: 'app-locations',
  styleUrl: './locations.css',
  templateUrl: './locations.html',
})
export class Locations implements OnInit {
  locations: Location[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(
    private locationService: LocationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.locationService.getLocations().subscribe({
      next: (data) => {
        this.locations = data ?? [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.locations = [];
        this.isLoading = false;
        this.errorMessage = this.formatHttpError(err, 'Nie udało się pobrać lokalizacji.');
        this.cdr.detectChanges();
      },
    });
  }

  private formatHttpError(err: any, fallback: string): string {
    if (err?.status === 0) return 'Brak połączenia z backendem (http://localhost:55847).';
    return err?.error?.message || `${fallback} (HTTP ${err?.status ?? 'err'})`;
  }
}