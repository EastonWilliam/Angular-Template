import { Component, Input } from '@angular/core';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  selector: 'app-housing-location',
  standalone: true,
  template: `
    <article>
      <img [src]="housingLocation.photo" alt="Photo of {{ housingLocation.name }}" />
      <h2>{{ housingLocation.name }}</h2>
      <p>{{ housingLocation.city }}, {{ housingLocation.state }}</p>
    </article>
  `,
})
export class HousingLocation {
  @Input() housingLocation!: HousingLocationInfo; // ✅ FIXED
}
