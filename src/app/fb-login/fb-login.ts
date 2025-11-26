import { Component } from '@angular/core';

@Component({
  selector: 'app-fb-login',
  templateUrl: './fb-login.html',
  styleUrls: ['./fb-login.css']
})
export class FbLoginComponent {
  onSubmit(e: Event) {
    e.preventDefault();
    // para demo: solo mostrar alerta (en producción reemplazar por lógica real)
    alert('Formulario enviado (demo).');
  }

  createAccount(){
    alert('Crear cuenta (demo).');
  }
}
