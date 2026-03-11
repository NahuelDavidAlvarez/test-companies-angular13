// interfaces para que TypeScript conozca la forma de los datos que vienen de la API

export interface GlobalQuote {
    "01. symbol": string;
    "02. open": string;
    "03. high": string;
    "04. low": string;
    "05. price": string;
    "06. volume": string;
    "07. latest trading day": string;
    "08. previous close": string;
    "09. change": string;
    "10. change percent": string;
}

export interface AlphaVantageResponse {
    // La API de alphavantage devuelve un objeto con una clave "Global Quote" y dentro de ella los datos
    "Global Quote": GlobalQuote;
}


// este archivo es ideal por si escala el modulo o la app, para tener centralizado el tipado/modelo de datos