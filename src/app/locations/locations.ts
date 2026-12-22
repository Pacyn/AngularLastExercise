import { Component, OnInit } from '@angular/core';

import { Location } from '../models/location';
import { LocationService } from '../services/location';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

@Component({
  imports: [RouterLink, MatCardModule, MatListModule],
  selector: 'app-locations',
  styleUrl: './locations.css',
  templateUrl: './locations.html',
})
export class Locations implements OnInit {
  locations: Location[] = [];

  constructor(private locationService: LocationService) {}

  ngOnInit(): void {
    this.locationService.getLocations().subscribe(data => {
      this.locations = data;
    });
  }
}
