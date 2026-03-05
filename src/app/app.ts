import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RightPanel } from './layout/right-panel/right-panel';
import { Sidebar } from './layout/sidebar/sidebar';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RightPanel, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Feed');
}
