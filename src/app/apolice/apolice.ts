import { Component } from '@angular/core';

@Component({
  selector: 'app-apolice',
  standalone: false,
  templateUrl: './apolice.html',
  styleUrl: './apolice.css',
})
export class Apolice {
   nome = '';
  sexo = '';
  idade = 0;
  valor = 0;

  apolice = 0;

  calcular(){

    if(this.sexo == 'M' && this.idade <= 25){
      this.apolice = this.valor * 0.15;
    }
    else if(this.sexo == 'M' && this.idade > 25){
      this.apolice = this.valor * 0.10;
    }
    else if(this.sexo == 'F'){
      this.apolice = this.valor * 0.08;
    }

  }

}

