import { Component } from '@angular/core';

@Component({
  selector: 'app-imc',
  standalone: false,
  templateUrl: './imc.html',
  styleUrl: './imc.css',
})
export class Imc {
   peso: number = 0;
  altura: number = 0;
  imc: number = 0;
  classificacao: string = '';
  calculado: boolean = false;

  calcularIMC() {

    if (this.altura > 0 && this.peso > 0) {

      this.imc = this.peso / (this.altura * this.altura);


      if (this.imc < 18.5) {
        this.classificacao = 'Abaixo do peso';
      } else if (this.imc >= 18.5 && this.imc < 25) {
        this.classificacao = 'Peso normal';
      } else if (this.imc >= 25 && this.imc < 30) {
        this.classificacao = 'Sobrepeso';
      } else if (this.imc >= 30 && this.imc < 35) {
        this.classificacao = 'Obesidade grau I';
      } else if (this.imc >= 35 && this.imc < 40) {
        this.classificacao = 'Obesidade grau II';
      } else if (this.imc >= 40) {
        this.classificacao = 'Obesidade grau III';
      }

      this.calculado = true;
    } else {
      alert("Por favor, insira valores válidos para peso e altura.");
    }
  }
}
