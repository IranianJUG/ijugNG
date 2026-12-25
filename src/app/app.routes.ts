import { Routes } from '@angular/router';
import {IndexComponent} from "./components/index/index.component";
import {EventsComponent} from "./components/events/events.component";
import {EventComponent} from "./components/events/event/event.component";
import {
  Error404Component
} from "./components/errors/error-404/error-404.component";
import {UserComponent} from "./components/user/user.component";
import {TicketComponent} from "./components/user/tickets/ticket/ticket.component";
import {TicketsComponent} from "./components/user/tickets/tickets.component";
import {PaymentsComponent} from "./components/user/payments/payments.component";
import {ContactUsComponent} from "./components/contact-us/contact-us.component";
import {AboutUsComponent} from "./components/about-us/about-us.component";
import {FrameworksComponent} from "./components/frameworks/frameworks.component";
import {SpecificationsComponent} from "./components/specifications/specifications.component";
import {ToolsComponent} from "./components/tools/tools.component";

export const routes: Routes = [
  {
    path: '',
    component:IndexComponent,
  },
  {
    path: 'events',
    component:EventsComponent,
  },
  {
    path:'contact',
    component:ContactUsComponent,
  },
  {
    path:'about',
    component:AboutUsComponent,
  },
  {
    path:'frameworks',
    component:FrameworksComponent,
  },
  {
    path:'specifications',
    component:SpecificationsComponent,
  },
  {
    path:'tools',
    component:ToolsComponent,
  },
  {
    path: 'events/:code',
    component: EventComponent
  },
  {
    path: 'user',
    children:[
      {
        path: '',
        component:UserComponent
      },
      {
        path:'tickets',
        children:[
          {
            path: '',
            component:TicketsComponent
          },
          {
            path: ':id',
            component:TicketComponent
          }
        ]
      },
      {
        path:'payments',
        children:[
          {
            path: '',
            component:PaymentsComponent
          },
        ]
      }
    ]
  },
  // The admin pages are not protected: neither this site nor the event API has admin accounts yet.
  {
    path: 'admin/events',
    loadComponent: () =>
      import('./components/admin/admin-event/admin-event.component').then((m) => m.AdminEventComponent),
  },
  {
    path: 'admin/events/new',
    loadComponent: () => import('./components/admin/add-event/add-event.component').then((m) => m.AddEventComponent),
  },
  {
    path: 'errors',
    children: [{
      path: '404',
      component: Error404Component
    }]
  }
];
