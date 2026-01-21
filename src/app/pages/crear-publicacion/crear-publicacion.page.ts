import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavController } from '@ionic/angular';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';

import { CrearAvisoComponent } from '../../components/crear-aviso/crear-aviso.component';

@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.page.html',
  styleUrls: ['./crear-publicacion.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    CrearAvisoComponent
  ]
})
export class CrearPublicacionPage {

  constructor(private navCtrl: NavController) {}

  onPublicado(): void {
    // 🔥 Navegación correcta en Ionic
    this.navCtrl.navigateRoot('/home');
  }
}



