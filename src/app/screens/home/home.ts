import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { BitcoinService } from '../../services/bitcoin';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexStroke,
  ApexFill,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  ApexGrid,
  ApexMarkers
} from "ng-apexcharts";
import { interval, Subscription, switchMap } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  btc = inject(BitcoinService);
  cdr = inject(ChangeDetectorRef);

  btcInformacoes: any = null;
  dataAtual = new Date();

  precosAcumulados: number[] = [];
  private updateSubscription!: Subscription;

  ngOnInit(): void {
    this.iniciarMonitoramentoRealTime();
  }

  iniciarMonitoramentoRealTime(): void {
    this.updateSubscription = interval(2000)
      .pipe(switchMap(() => this.btc.getBitcoinPrice()))
      .subscribe((data: any) => {
        // 1. Dados Básicos
        this.btcInformacoes = data;
        this.dataAtual = new Date();

        // 2. Lógica do Array
        const precoNumerico = parseFloat(data.price);
        this.precosAcumulados.push(precoNumerico);

        if (this.precosAcumulados.length > 20) {
          this.precosAcumulados.shift();
        }

        const ultimoIndex = this.precosAcumulados.length - 1;

        // 3. A CORREÇÃO: Atualize as propriedades DIRETO, sem recriar o objeto pai

        // Atualiza a Linha
        this.chartOptions.series = [{
          name: "BTC Live",
          data: [...this.precosAcumulados]
        }];

        // Atualiza a Bolinha (Marcador)
        this.chartOptions.markers = {
          ...this.chartOptions.markers, // Mantém tamanho e cor padrão
          discreteMarkers: [{
            seriesIndex: 0,
            dataPointIndex: ultimoIndex,
            fillColor: "#ffffff",
            strokeColor: "#f97316",
            size: 6,
            shape: "circle"
          }]
        } as any;

        // 4. O SALVA-VIDAS: Obriga o Angular a desenhar a tela AGORA
        this.cdr.detectChanges();
      });
  }

  // Importante: Para de atualizar quando você sai dessa tela
  ngOnDestroy(): void {
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
  }

  // Essa é a configuração que define o visual "Cyberpunk/Fintech"
  public chartOptions: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    stroke: ApexStroke;
    fill: ApexFill; // <--- O segredo do degradê está aqui
    tooltip: ApexTooltip;
    xaxis: ApexXAxis;
    yaxis: ApexYAxis;
    grid: ApexGrid;
    colors: string[];
    markers: ApexMarkers;
  } = {
      // Os dados virão da API da Binance (Histórico de 24h por exemplo)
      series: [{
        name: "Preço BTC",
        data: [] // Começa vazio, sua função bitcoinPrice() vai preencher isso
      }],
      chart: {
        type: "area", // Tipo 'area' permite o preenchimento embaixo da linha
        height: "300",
        sparkline: { enabled: true }, // <--- SPARKLINE: O segredo! Remove eixos, labels e deixa só a linha pura.
        animations: {
          enabled: true,
          //easing: 'easeinout',
          speed: 800
        }
      },
      // Define a linha como curva suave e um pouco mais grossa
      stroke: {
        curve: 'smooth',
        width: 3
      },
      // O EFEITO ESPECIAL: Um degradê laranja brilhante embaixo da linha
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7, // Começa forte perto da linha
          opacityTo: 0.1,   // Termina transparente embaixo
          stops: [0, 90, 100],
          colorStops: [
            { offset: 0, color: "#f97316", opacity: 0.6 }, // Laranja Binance
            { offset: 100, color: "#f97316", opacity: 0 }
          ]
        }
      },
      colors: ["#fb923c"], // Cor principal da linha (Laranja claro)

      // Configurações para esconder tudo que não seja a linha
      grid: { show: false },
      xaxis: { labels: { show: false }, axisBorder: { show: false } },
      yaxis: { show: false },
      tooltip: {
        theme: 'dark',
        x: { show: false },
        marker: { show: false }
      },
      // Configuração Base dos Marcadores
      markers: {
        size: 0, // Tamanho 0 significa: não mostre bolinhas em toda a linha
        colors: ["#fff"], // Cor do miolo do ponto
        strokeColors: "#f97316", // Cor da borda (Laranja)
        strokeWidth: 3,
        hover: { size: 7 }
      }
    };

}
