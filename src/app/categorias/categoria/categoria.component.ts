import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from "@angular/forms"
import { CategoriaService } from '../categoria.service';
import { Categoria } from '../categoria';

@Component({
  selector: 'app-categoria',
  standalone: false,
  templateUrl: './categoria.component.html',
})
export class CategoriaComponent {
  camposFormulario: FormGroup;
  constructor(
    private service: CategoriaService
  ){
    this.camposFormulario = new FormGroup({
      nome: new FormControl("", Validators.required),
      descricao: new FormControl("", Validators.required)
    })
  }
  
  salvar(){
    this.camposFormulario.markAllAsTouched();

    if(this.camposFormulario.valid){
      this.service.salvar(this.camposFormulario.value).subscribe(
        {
          next: categoria=> {
            console.log("Categoria salva: ",categoria)
            this.camposFormulario.reset
          },
          error:erros=>console.log("Erros: ", erros)

        }
      )
    }

  }

  isCampoValido(nome:string):boolean{
    const campo= this.camposFormulario.get(nome);
    return (campo?.invalid && campo?.touched && campo?.errors?.['required']) ;
  }
}
