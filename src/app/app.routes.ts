import { Routes } from '@angular/router';
import { Feed } from './layout/feed/feed';
import { Profile } from './layout/profile/profile';

export const routes: Routes = [
    {path:"",component:Feed},
    {path:"profile",component:Profile}
];
