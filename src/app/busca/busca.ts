import { Component } from '@angular/core';
import { Deputado } from '../model/deputado';
import { DeputadoService } from '../model/deputado-service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-busca',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './busca.html',
  styleUrl: './busca.css'
})

export class Busca {

  despesas: any[] = [];
  formID: FormGroup;

  constructor(private ds: DeputadoService, private fb: FormBuilder) {
    this.formID = this.fb.group({
      id: ['', [Validators.required, Validators.min(1)]],
    });
  }

  buscar(): void {
    const id = this.formID.value.id;

    if (!id) return;

    this.ds.getDespesasbyId(id).subscribe((res: any) => {
      this.despesas = res.dados;
    });
  }
}

