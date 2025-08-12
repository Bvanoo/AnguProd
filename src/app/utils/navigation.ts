import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Navigation {
  constructor(private router: Router) {}
  
  goToMain(){
    this.router.navigate(['/main'])
  }
  goToRecom(){
    this.router.navigate(['/recom'])
  }
  goToMostPop(){
    this.router.navigate(['/mostPop'])
  }
  goToLastMonth(){
    this.router.navigate(['/lastMonth'])
  }
  goToLastWeek(){
    this.router.navigate(['/lastWeek'])
  }
  goToNextWeek(){
    this.router.navigate(['/nextWeek'])
  }
  goToBestOfTheYear(){
    this.router.navigate(['/BestOfTheYear'])
  }
  goToBestOfLastYear(){
    this.router.navigate(['/BestOfLastYear'])
  }
  goToTop250(){
    this.router.navigate(['/Top250'])
  }
  
  goToGenre(genre : string){
    this.router.navigate(['/genres/',genre])
  }
  goToSignUp(){
    this.router.navigate(['/signUp/'])
  }
  goToGameDetail(gameId: string){
    this.router.navigate(['/gameDetail/', gameId])
  }

  page = 1;
}