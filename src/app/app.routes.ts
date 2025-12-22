import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AgentsListComponent } from './pages/agents-list/agents-list.component';
import { AgentLogsComponent } from './components/agent-logs/agent-logs.component';
import { AgentLogsHistoryComponent } from './pages/agent-logs-history/agent-logs-history.component';
import { MitreComponent } from './pages/mitre/mitre.component';
import { UsersComponent } from './pages/users/users.component';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './auth/admin.guard';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },

  { path: '', component: LayoutComponent,canActivate: [authGuard],
    children: [

    { path: 'home', component: HomeComponent, canActivate: [authGuard] },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard]},
    { path: 'agents', component: AgentsListComponent, canActivate: [authGuard] },
    { path: 'agents/:id/logs', component: AgentLogsComponent, canActivate: [authGuard] },
    { path: 'agents/:id/logs-history', component: AgentLogsHistoryComponent, canActivate: [authGuard] },
    { path: 'users', component: UsersComponent, canActivate: [ adminGuard] },
    { path: 'mitre', component: MitreComponent,  canActivate: [authGuard]},
    { path: '', redirectTo: 'home', pathMatch: 'full'},
  ]},
  { path: '**', redirectTo: 'login' }
];
