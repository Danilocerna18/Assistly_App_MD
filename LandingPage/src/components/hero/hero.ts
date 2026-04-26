import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrls: ['./hero.css']
})
export class HeroComponent {

  messages = [
    "Busco regalo para cumpleaños 🎁",
    "Necesito outfit elegante 👗",
    "Laptop para programar 💻"
  ];

  current = 0;

  ngOnInit() {
    setInterval(() => {
      this.current = (this.current + 1) % this.messages.length;
    }, 2500);
  }
}