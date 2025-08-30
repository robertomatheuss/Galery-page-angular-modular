import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import {  FormControl, FormGroup, Validators } from "@angular/forms"
import { Categoria } from '../../categorias/categoria';
import { CategoriaService } from '../../categorias/categoria.service';
import { LugarService } from '../lugar.service';

@Component({
  selector: 'app-lugar',
  standalone: false,
  templateUrl: './lugar.component.html'
})
export class LugarComponent implements OnInit{
  camposFormularioLugar: FormGroup;
  categorias: Categoria[] = []
  
  constructor(
    private serviceCategoria: CategoriaService ,
    private service: LugarService
  ){
    this.camposFormularioLugar = new FormGroup({
        nome: new FormControl("", Validators.required),
        categoria: new FormControl("", Validators.required),
        avaliacao: new FormControl("", Validators.required),
        urlFoto: new FormControl("", Validators.required),
        localizacao: new FormControl("", Validators.required),
      
      }
    )
  }

  ngOnInit(): void {
      this.serviceCategoria.obterTodas().subscribe(
        {
          next: newCategorias=> {
            this.categorias = newCategorias
          }
        }
      )
  }
  salvar(){
    this.camposFormularioLugar.markAllAsTouched();

    if(this.camposFormularioLugar.valid){
      this.service.salva(this.camposFormularioLugar.value)
      .subscribe(
        {
          next:(lugar)=>{
            console.log("Cadastrado com sucesso: ", lugar);
            this.camposFormularioLugar.reset()
          },
          error:erro=>console.log("Ocorreu um erro: ",erro)
        }
      )

    }
  }

  isCampoValido(nome:string):boolean{
    const campo= this.camposFormularioLugar.get(nome);
    return (campo?.invalid && campo?.touched && campo?.errors?.['required']) ;
  }
  
}
