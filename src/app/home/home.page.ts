import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  data: any;
  nombre = '';
  apellido = '';
  nivelEducacion = '';
  fechaNacimiento: Date | null = null;
  animateNombre = false;
  animateApellido = false;

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    const stateData = this.router.getCurrentNavigation()?.extras?.state?.['user'];
    let userData = stateData;

    if (!userData) {
      const stored = localStorage.getItem('loginUser');
      if (stored) {
        try {
          userData = JSON.parse(stored);
        } catch {
          userData = null;
        }
      }
    }

    if (userData) {
      this.data = userData;
    } else {
      this.router.navigate(['/login']);
    }
  }

  limpiar() {
    this.nombre = '';
    this.apellido = '';
    this.nivelEducacion = '';
    this.fechaNacimiento = null;

    this.animateNombre = true;
    this.animateApellido = true;

    setTimeout(() => {
      this.animateNombre = false;
      this.animateApellido = false;
    }, 1000);
  }

  async mostrar() {
    const nombre = this.nombre || '(vacío)';
    const apellido = this.apellido || '(vacío)';
    const nivel = this.nivelEducacion || '(no ingresado)';
    const fecha = this.fechaNacimiento ? this.fechaNacimiento.toLocaleDateString() : '(no ingresada)';

    const alert = await this.alertCtrl.create({
      header: 'Información del usuario',
      message: `Nombre: ${nombre}<br>Apellido: ${apellido}<br>Nivel de educación: ${nivel}<br>Fecha de nacimiento: ${fecha}`,
      buttons: ['OK']
    });

    await alert.present();
  }

  cerrarSesion() {
    localStorage.removeItem('loginUser');
    this.router.navigate(['/login']);
  }
}
