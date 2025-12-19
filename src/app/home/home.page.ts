import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      fechaNacimiento: ['', [Validators.required]]
    });
  }

  // Bloqueo físico de letras
  blockLetters(e: KeyboardEvent) {
    const allowed = ['0','1','2','3','4','5','6','7','8','9','Backspace','Tab'];
    if (!allowed.includes(e.key)) e.preventDefault();
  }

  enviar() {
    console.log('Enviado:', this.registerForm.value);
  }
}