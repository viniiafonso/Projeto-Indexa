import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ContainerComponent } from "../../componentes/container/container.component";
import { Contato } from '../../componentes/contato/contato';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContatoService } from '../../services/contato.service';
import { SeparadorComponent } from "../../componentes/separador/separador.component";
import { CabecalhoComponent } from '../../componentes/cabecalho/cabecalho.component';

@Component({
  selector: 'app-perfil-contato',
  providers: [DatePipe],
  standalone: true,
  imports: [
    CommonModule,
    ContainerComponent,
    RouterLink,
    SeparadorComponent,
    CabecalhoComponent
],
  templateUrl: './perfil-contato.component.html',
  styleUrl: './perfil-contato.component.css'
})
export class PerfilContatoComponent implements OnInit {

  contato: Contato = {
    id: 0,
    nome: '',
    avatar: '',
    telefone: '',
    email: '',
    aniversario: '',
    redes: ''
  };

  constructor(
    private contatoService: ContatoService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private datePipe: DatePipe
  ) {}

  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.contatoService.buscarContatoPorId(parseInt(id))
        .subscribe((contato) => {
          this.contato = contato;
        });
    }
  }

  excluir() {
    if (this.contato.id) {
      this.contatoService.removerContato(this.contato.id).subscribe(() => {
        window.alert('Contato excluído com sucesso!');
        this.router.navigate(['/lista-contatos']);
      });
    }
  }

  editar() {
    if (this.contato.id) {
      this.router.navigate(['/formulario', this.contato.id]);
    }
  }
    

  formatarData(data: string | undefined): string | undefined {
    if (this.isNotNullOrUndefined(data)) {
      const parsedDate = new Date(data!);
      if (!isNaN(parsedDate.getTime())) {
        return this.datePipe.transform(parsedDate, 'dd/MM/yyyy') as string;
      }
    }
    return '';
  }

  isNotNullOrUndefined(value: any): boolean {
    return value !== null && value !== undefined && value !== '';
  }

}
