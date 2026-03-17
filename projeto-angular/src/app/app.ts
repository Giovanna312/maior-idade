import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaiorIdade } from './maior-idade/maior-idade';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MaiorIdade],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-angular');
}
