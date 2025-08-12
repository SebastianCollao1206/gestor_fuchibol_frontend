import { Routes } from '@angular/router';
import { ClientLayout } from './layouts/client-layout/client-layout';
import { Index } from './features/client/pages/index';
import { Torneo } from './features/client/pages/torneo/torneo';
import { Faq } from './features/client/pages/faq/faq';

export const routes: Routes = [
    {
        path: '',
        component: ClientLayout,
        children: [
            {
                path: '',
                redirectTo: 'index',
                pathMatch: 'full'
            },
            {
                path: 'index',
                component: Index
            },
            {
                path: 'buscar-torneo',
                component: Torneo
            },
            {
                path: 'faq',
                component: Faq
            }
        ]
    }
];
