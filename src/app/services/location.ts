import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Location } from '../models/location';

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  private locations: Location[] = [
    {
      id: 1,
      name: 'Warszawa',
      latitude: 52.2297,
      longitude: 21.0122
    },
    {
      id: 2,
      name: 'Kraków',
      latitude: 50.0647,
      longitude: 19.9450
    },
    {
      id: 3,
      name: 'Gdańsk',
      latitude: 54.3520,
      longitude: 18.6466
    },
    {
      id: 4,
      name: 'Wrocław',
      latitude: 51.1079,
      longitude: 17.0385
    }
  ];

  getLocations(): Observable<Location[]> {
    return of(this.locations);
  }

  getLocationById(id: number): Observable<Location | undefined> {
    return of(this.locations.find(location => location.id === id));
  }
}