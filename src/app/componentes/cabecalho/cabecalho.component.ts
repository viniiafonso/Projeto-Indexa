import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-cabecalho',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cabecalho.component.html',
  styleUrl: './cabecalho.component.css'
})
export class CabecalhoComponent {
  @Input() set titulo(value: string) {
    this._tituloSanitizado = this.sanitizer.sanitize(1, value) || value;
  }
  
  _tituloSanitizado: string = '';
  @Input() bannerSrc: string = '';
  @Input() telaInicial: boolean = false;

  constructor(private sanitizer: DomSanitizer) {}
}
