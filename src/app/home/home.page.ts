import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  ModalController
} from '@ionic/angular/standalone';

import { Publicacion } from '../models/publicacion.model';
import { PublicacionesService } from '../services/publicaciones';
import { EliminarAvisoComponent } from '../components/eliminar-aviso/eliminar-aviso.component';
import { ListadoAvisosComponent } from '../components/lista-avisos/lista-avisos.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,

    // Ionic
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFab,
    IonFabButton,
    IonIcon,

    // Componente hijo
    ListadoAvisosComponent
  ]
})
export class HomePage {

  publicaciones: Publicacion[] = [];

  constructor(
    private publicacionesService: PublicacionesService,
    private modalCtrl: ModalController
  ) {}

  async ngOnInit(): Promise<void> {
    await this.publicacionesService.init();
    this.publicaciones = this.publicacionesService.getPublicaciones();
  }

  ionViewWillEnter(): void {
    this.publicaciones = this.publicacionesService.getPublicaciones();
  }

  // Confirmar eliminación con modal
  async confirmarEliminar(pub: Publicacion): Promise<void> {

    const modal = await this.modalCtrl.create({
      component: EliminarAvisoComponent,
      componentProps: {
        titulo: pub.titulo
      }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();

    if (data === true) {
      await this.publicacionesService.eliminarPublicacion(pub.id);
      this.publicaciones = this.publicacionesService.getPublicaciones();
    }
  }
}


