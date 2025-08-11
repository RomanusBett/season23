import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private teamUrl = 'https://v3.football.api-sports.io/teams/statistics?season=2023&team=42&league=39';
  private apiKey = '';

  constructor(private http: HttpClient) { }
  getTeam(): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': this.apiKey 
    })
    return this.http.get(this.teamUrl, {headers});
  }
}
