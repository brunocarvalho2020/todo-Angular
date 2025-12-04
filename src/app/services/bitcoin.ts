import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BitcoinService {
  apiUrlBtc = "https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT";
  apiUrlSol = "https://api.binance.com/api/v3/ticker/price?symbol=SOLUSDT";

  constructor (
    private http: HttpClient
  ) {}
  
  getBitcoinPrice(): Observable<ModelPrice> {
    return this.http.get<ModelPrice>(this.apiUrlBtc);
  }

  getSolanaPrice(): Observable<ModelPrice> {
    return this.http.get<ModelPrice>(this.apiUrlSol);
  }

}
