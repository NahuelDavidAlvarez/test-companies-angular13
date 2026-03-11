import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { AlphaVantageResponse } from './models/stock.model';

@Injectable({
    providedIn: 'root'
})
export class StockService {
    // la API Key en el archivo environment.ts
    private apiKey = environment.alphaVantageKey;
    // URL base de la API
    private baseUrl = 'https://www.alphavantage.co/query';

    constructor(private http: HttpClient) { }

    getStockQuote(symbol: string): Observable<AlphaVantageResponse> {
        // estamos en el observable de tipo AlphaVantageResponse (el modelo esta definido en stock.model.ts)
        // estructura de la URL con los parametros que pide la doc de alphavantage
        const url = `${this.baseUrl}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${this.apiKey}`;

        // el get y el tipado de la respuesta
        return this.http.get<AlphaVantageResponse>(url);
    }
}
