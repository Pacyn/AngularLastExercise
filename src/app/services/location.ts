import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../models/location';

export interface LocationCreatePayload {
  country: string;
  city: string;
}

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private readonly apiUrl = 'http://localhost:55847/api/locations';

  constructor(private http: HttpClient) {}

  getLocations(): Observable<Location[]> {
    return this.http.get<Location[]>(this.apiUrl);
  }

  getLocationById(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/${id}`);
  }

  createLocation(payload: LocationCreatePayload): Observable<Location> {
    return this.http.post<Location>(this.apiUrl, payload);
  }
}