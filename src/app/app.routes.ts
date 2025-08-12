import { Routes } from '@angular/router';
import { Acceuil } from './acceuil/acceuil';
import { LastMonth } from './last-month/last-month';
import { LastWeek } from './last-week/last-week';
import { NextWeek } from './next-week/next-week';
import { BestOfTheYear } from './best-of-the-year/best-of-the-year';
import { BestOfLastYear } from './best-of-last-year/best-of-last-year';
import { Top250 } from './top250/top250';
import { Genres } from './genres/genres';
import { SignUp } from './sign-up/sign-up';
import { GameDetail } from './game-detail/game-detail';

export const routes: Routes = [

    {
        path:'main',
        component : Acceuil
    },
    {
        path:'lastMonth', 
        component : LastMonth
    },
    {
        path:'lastWeek', 
        component : LastWeek
    },
    {
        path:'nextWeek', 
        component : NextWeek
    },
    {
        path:'BestOfTheYear', 
        component : BestOfTheYear
    },
    {
        path:'BestOfLastYear', 
        component : BestOfLastYear
    },
    {
        path:'Top250', 
        component : Top250
    },
    {
        path:'signUp', 
        component : SignUp
    },
    {
        path:'gameDetail/:game', 
        component : GameDetail
    },
    {
        path:'genres/:genre', 
        component : Genres
    },
    {
        path:"**", 
        redirectTo : '/main'
    }

];
