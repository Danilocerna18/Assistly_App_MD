import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-valueprop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './valueprop.html',
  styleUrls: ['./valueprop.css']
})
export class ValuepropComponent {

  values = [
    {
      title: 'Ahorro de tiempo',
      desc: 'Reducimos horas de búsqueda a minutos.'
    },
    {
      title: 'Mejores decisiones',
      desc: 'Recomendaciones basadas en contexto real.'
    },
    {
      title: 'Experiencia personalizada',
      desc: 'Cada compra es única.'
    }
  ];
}