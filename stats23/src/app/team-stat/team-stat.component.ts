import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team-stat',
  imports: [CommonModule],
  templateUrl: './team-stat.component.html',
  styles: ``
})
export class TeamStatComponent implements OnInit
{
  result: any= {};
  loading = true;

  constructor(private api: ApiService){}

  ngOnInit(): void {
      this.api.getTeam().subscribe({
        next: (data)=>{
          this.result = data;
          this.loading = false
        },
        error: (err)=>{
          console.error('Error fetching posts', err);
          this.loading = false
        }
      })
  }

}
