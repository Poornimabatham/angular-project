import { Routes } from '@angular/router';
import { App } from './app';
import { GetStarted } from './get-started/get-started';
import { Dashboard } from './dashboard/dashboard';
import { Features } from './features/features';
import { More } from './more/more';
export const routes: Routes = [
    { path: 'get', component: GetStarted },
    { path: '', component: Dashboard },
    { path: 'features', component: Features },
    { path: 'features', component: Features },
      { path: 'more', component: More }, // 👈 add this



//   { path: '**', redirectTo: '' }


];
