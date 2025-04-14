import {Component} from '@angular/core';
import {HttpClient, HttpClientModule} from "@angular/common/http";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-map',
  standalone: true,
    imports: [
        HttpClientModule, CommonModule
    ],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent {
  countryName = '';
  countryCapital = '';
  countryRegion = '';
  countryIncome = '';
  countryLatitude = '';
  countryLongitude = '';

  constructor(private http: HttpClient) {}

  onSelectCountry(event: MouseEvent): void {
    const target = event.target as SVGPathElement;
    const countryCode = target.id.toUpperCase();

    this.http.get(`https://api.worldbank.org/v2/country/${countryCode}?format=json`)
      .subscribe((res: any) => {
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
        console.log(`Clicked country: ${countryCode}`);
      });
  }
}
