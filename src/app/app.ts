import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [Home],
  template: `
    <main>
      <header class="brand-home">
        <img class="brand-logo" src="/public/logo.svg" alt="logo" aria-hidden="true" />
        <button class="btn-primary">Burron</button>
      </header>
      <section>
        <app-home />
      </section>
    </main>
  `,
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('Homes');
}
