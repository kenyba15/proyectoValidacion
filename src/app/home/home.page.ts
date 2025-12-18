import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  registerForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      fechaNacimiento: ['', Validators.required]
    });
  }

  onRegister() {
    if (this.registerForm.valid) {
      console.log("Datos del formulario:", this.registerForm.value);
      alert('Registro exitoso');
    }
  }

  blockLetters(event: KeyboardEvent) {
      const allowedKeys = [
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 
        'Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'
      ];
      if (!allowedKeys.includes(event.key)) {
        event.preventDefault();
      }
    }
}
