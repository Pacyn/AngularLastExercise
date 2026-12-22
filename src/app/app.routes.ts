import { Routes } from '@angular/router';

import { Locations } from './locations/locations';
import { Details } from './details/details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    { path: '', component: Locations },
    { path: 'details/:id', component: Details },
    { path: '**', component: NotFound }
];
