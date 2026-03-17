import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-maior-idade',
  imports: [FormsModule, CommonModule],
  templateUrl: './maior-idade.html',
  styleUrl: './maior-idade.css',
})
export class MaiorIdade {
  idade: number = 0;
  resultado: String = '';
  CalcularIdade() {
    if(this.idade<=0) {
      this.resultado = 'Por favor, insira uma idade válida';
    } else if (this.idade >= 18) {
      this.resultado = 'Você é maior de idade';
    } else {
      this.resultado = 'Você é menor de idade';
    }
  }
}


