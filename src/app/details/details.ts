import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { WeatherService } from '../services/weather';
import { Weather } from '../models/weather';
import { Location } from '../models/location';
import { LocationService } from '../services/location';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, MatCardModule, MatChipsModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  location?: Location;
  weather: Weather[] = [];

  constructor(
    private route: ActivatedRoute,
    private locationService: LocationService,
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      this.locationService.getLocationById(id).subscribe(data => {
        this.location = data;
      });

      this.weatherService.getWeather(id).subscribe(data => {
        this.weather = data;
      });

    });

  }
}