import { Component, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  contador = new BehaviorSubject<number>(0);

  //Próximo passo: usar signal do Angular
  contador_signal = signal(0);

  get contadorValue() {
    return this.contador.value;
  }

  incrementar() {
    this.contador.next(this.contador.value + 1);
  }

  decrementar() {
    this.contador.next(this.contador.value - 1);
  }

  resetar() {
    this.contador.next(0);
  }
}
