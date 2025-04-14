import { Component } from '@angular/core';
import { CountryService} from "../country.service";

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent {
  // properties...
  countryName = '';
  countryCapital = '';
  countryRegion = '';
  countryIncome = '';
  countryLatitude = '';
  countryLongitude = '';

  constructor(private countryService: CountryService) {}

  onSelectCountry(event: MouseEvent): void {
    const target = event.target as SVGPathElement;
    const countryCode = target.id.toUpperCase();

    this.countryService.getCountryData(countryCode).subscribe((res: any) => {
      const country = res[1]?.[0];
      if (country) {
        this.countryName = country.name;
        this.countryCapital = country.capitalCity;
        this.countryRegion = country.region?.value;
        this.countryIncome = country.incomeLevel?.value;
        this.countryLatitude = country.latitude;
        this.countryLongitude = country.longitude;
      } else {
        console.error('Country not found');
      }
    });
  }
}
