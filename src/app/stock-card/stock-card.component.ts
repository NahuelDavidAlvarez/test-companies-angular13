import { Component, Input } from '@angular/core';
import { StockService } from '../stock.service';
import { GlobalQuote, AlphaVantageResponse } from '../models/stock.model';

@Component({
    selector: 'app-stock-card',
    templateUrl: './stock-card.component.html',
    styleUrls: ['./stock-card.component.scss']
})
export class StockCardComponent {
    @Input() name: string = '';
    @Input() symbol: string = '';

    // variables de estado para la logica de la UI / esto si escala en varios componentes y estados se podria utilizar la arquitectura Redux
    stockData: GlobalQuote | null = null;
    loading: boolean = false;    // el clasico loading esperando la respuesta
    error: string | null = null; // guardamos el error si algo falla

    constructor(private stockService: StockService) { }

    fetchStock(): void {
        this.loading = true; // mostramos el spinner con el mensaje de "cargando"
        this.error = null;   // limpiamos errores previos

        // llamada al servicio y nos suscripcion para reaccionar a los datos que lleguen
        this.stockService.getStockQuote(this.symbol).subscribe({
            // next: Se ejecuta cuando la respuesta es exitosa
            next: (data: AlphaVantageResponse) => {
                // 'data'es de tipo AlphaVantageResponse como definimos en stock.models
                this.stockData = data['Global Quote'];
                this.loading = false;

                // validacion por si la API no devuelve nada
                if (!this.stockData) {
                    this.error = 'No se encontraron datos';
                }
            },
            // si api devuelve un error
            error: (err: any) => {
                this.error = 'Error al cargar datos';
                this.loading = false;
            }
        });
    }

    isPositiveChange(): boolean {
        // si no hay datos, retornamos false
        if (!this.stockData) return false;

        // extraemos el valor del cambio porcentual
        const changePercent = this.stockData['10. change percent'];

        // verificamos si comienza con el símbolo '-' para saber si es negativo el precio del momento de la consulta en torno al precio diario
        return !changePercent.startsWith('-');
    }
}
