import { Component } from '@angular/core';
import { OnInit } from "@angular/core"
import { Lugar } from '../../lugares/lugar';
import { LugarService } from '../../lugares/lugar.service';
import { CategoriaService } from '../../categorias/categoria.service';
import { Categoria } from '../../categorias/categoria';
 
@Component({
  selector: 'app-galeria',
  standalone: false,
  templateUrl: './galeria.component.html',
})
export class GaleriaComponent implements OnInit{

  lugares: Lugar[] = [];
  categorias : Categoria[] = [];
  lugaresFiltados: Lugar[] = [];

  categorafilter:string='';
  nomefilter:string='';

  constructor(
    private lugarService: LugarService,
    private categoriaService: CategoriaService
  ){

  }
  ngOnInit(): void {
      this.categoriaService.obterTodas().subscribe(categoria=> this.categorias = categoria);

     this.lugarService.obterTodos().subscribe(lugares=> {
        this.lugares = lugares        
      })
  }

  getTotalEstrelas(lugar : Lugar):string{
    const avaliacao =(Number)(lugar.avaliacao) || 0
    return '&#9733;'.repeat(avaliacao) + '&#9734;'.repeat(5-(avaliacao));
  }

  filtrar(){

    this.lugarService.obterTodos().subscribe(lugares=> {
      this.lugares = lugares        
      this.lugares = this.lugares.filter(lugar => {
        if(this.categorafilter === "-1"){
          return (
            (this.nomefilter ? lugar.nome?.includes(this.nomefilter): true)
        );  
        }
        return (
          (this.categorafilter ? lugar.categoria === this.categorafilter : true) &&
          (this.nomefilter ? lugar.nome?.includes(this.nomefilter): true)
        );
      });
    })  
  }
}
