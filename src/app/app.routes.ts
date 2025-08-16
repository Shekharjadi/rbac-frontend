import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ContentListComponent } from './components/content/content-list/content-list.component';
import { ContentFormComponent } from './components/content/content-form/content-form.component';

import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { UserListComponent } from './components/users/user-list/user-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'content', 
    component: ContentListComponent, 
    canActivate: [authGuard, roleGuard],
    data: { expectedRoles: ['Admin', 'Editor', 'Viewer'] }
  },
  { 
    path: 'content/new', 
    component: ContentFormComponent, 
    canActivate: [authGuard, roleGuard],
    data: { expectedRoles: ['Admin', 'Editor'] }
  },
  { 
    path: 'content/edit/:id', 
    component: ContentFormComponent, 
    canActivate: [authGuard, roleGuard],
    data: { expectedRoles: ['Admin', 'Editor'] }
  },
  { 
    path: 'users', 
    component: UserListComponent, 
    canActivate: [authGuard, roleGuard],
    data: { expectedRoles: ['Admin'] }
  },
  { path: '**', redirectTo: '/dashboard' }
];
