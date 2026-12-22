import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Weather } from '../models/weather';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private weatherData: { [key: number]: Weather[] } = {
    1: [
      {
        temperature: 22,
        humidity: 55,
        pressure: 1015,
        windSpeed: 12,
        date: '2026-12-18'
      },
      {
        temperature: 20,
        humidity: 60,
        pressure: 1012,
        windSpeed: 15,
        date: '2026-12-17'
      }
    ],

    2: [
      {
        temperature: 18,
        humidity: 65,
        pressure: 1010,
        windSpeed: 10,
        date: '2026-12-18'
      },
      {
        temperature: 17,
        humidity: 70,
        pressure: 1008,
        windSpeed: 13,
        date: '2026-12-17'
      }
    ],

    3: [
      {
        temperature: 15,
        humidity: 75,
        pressure: 1018,
        windSpeed: 20,
        date: '2026-12-18'
      },
      {
        temperature: 14,
        humidity: 80,
        pressure: 1016,
        windSpeed: 18,
        date: '2026-12-17'
      }
    ]
  };

  getWeather(locationId: number): Observable<Weather[]> {
    return of(this.weatherData[locationId] ?? []);
  }
}