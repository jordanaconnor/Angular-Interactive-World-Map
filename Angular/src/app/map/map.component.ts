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
  countryInfo: any;

  constructor(private http: HttpClient) {
  }

  onSelectCountry(event: MouseEvent): void {
    const target = event.target as SVGPathElement;
    const countryCode: string = target.id.toUpperCase();

    this.http.get(`https://api.worldbank.org/v2/country/${countryCode}?format=json`)
      .subscribe((res: any) => {
        const country = res[1]?.[0];
        if (country) {
          this.countryInfo = {
            Name: country.name,
            Capital: country.capitalCity,
            Region: country.region?.value,
            Income: country.incomeLevel?.value,
            Latitude: country.latitude,
            Longitude: country.longitude
          };
          console.log('Country info:', this.countryInfo);
        } else {
          this.countryInfo = null;
          console.error('Invalid response from API for', countryCode);
        }
      });
  }
}
