import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TeamStatComponent } from './team-stat/team-stat.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TeamStatComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'stats23';
}
