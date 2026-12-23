import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Weather } from '../models/weather';

export interface WeatherCreatePayload {
  temperature: number;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private readonly baseUrl = 'http://localhost:55847/api/locations';

  constructor(private http: HttpClient) {}

  getWeather(locationId: number): Observable<Weather[]> {
    return this.http.get<Weather[]>(`${this.baseUrl}/${locationId}/weather`);
  }

  addWeather(locationId: number, payload: WeatherCreatePayload): Observable<Weather> {
    return this.http.post<Weather>(`${this.baseUrl}/${locationId}/weather`, payload);
  }
}