import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // el titulo
  title = 'test-companies-angular13';

  // las empresas que consulto en la API
  companies = [
    { name: 'NVIDIA', symbol: 'NVDA' },
    { name: 'Apple', symbol: 'AAPL' },
    { name: 'Microsoft', symbol: 'MSFT' },
    { name: 'Alphabet', symbol: 'GOOGL' },
    { name: 'Amazon', symbol: 'AMZN' },
    { name: 'Meta', symbol: 'META' },
    { name: 'Tesla', symbol: 'TSLA' },
    { name: 'Walmart', symbol: 'WMT' },
    { name: 'JPMorgan Chase', symbol: 'JPM' },
    { name: 'Exxon Mobil', symbol: 'XOM' },
    { name: 'Visa', symbol: 'V' },
    { name: 'AMD', symbol: 'AMD' },
    { name: 'Mastercard', symbol: 'MA' },
    { name: 'Oracle', symbol: 'ORCL' },
    { name: 'Netflix', symbol: 'NFLX' }
  ];
}
