import { Component, inject, OnInit } from '@angular/core';
import { BitcoinService } from '../../services/bitcoin';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  btc = inject(BitcoinService);

  btcInformacoes: any = null;
  solInformacoes: Partial<ModelPrice> = {};

  dataAtual = new Date();

  bitcoinPrice(): void {
    this.btc.getBitcoinPrice().subscribe(
      (data) => {
        this.btcInformacoes = data;
        this.dataAtual
      }
    );
  }

  solanaPrice(): void {
    this.btc.getSolanaPrice().subscribe(
      (data) => this.solInformacoes = data
    )
  }

  ngOnInit(): void {
    this.bitcoinPrice();
  }
}
