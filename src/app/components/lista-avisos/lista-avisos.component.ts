import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonList,
  IonItem,
  IonImg,
  IonButton,
  IonIcon,
  IonLabel,
  IonCard
} from '@ionic/angular/standalone';

import { Publicacion } from '../../models/publicacion.model';

@Component({
  selector: 'app-lista-avisos',
  standalone: true,
  imports: [
    CommonModule,
    IonList,
    IonItem,
    IonImg,
    IonButton,
    IonIcon,
    IonLabel,
    IonCard
  ],
  templateUrl: './lista-avisos.component.html',
  styleUrls: ['./lista-avisos.component.scss']
})
export class ListadoAvisosComponent {

  @Input() publicaciones: Publicacion[] = [];

  @Output() eliminar = new EventEmitter<Publicacion>();

  solicitarEliminar(pub: Publicacion): void {
    this.eliminar.emit(pub);
  }

  // =========================
  // 👇 LÓGICA PARA 2 LÍNEAS
  // =========================

  obtenerPrimeraLinea(titulo: string): string {
    if (!titulo) return '';
    return titulo.trim().split(' ')[0];
  }

  obtenerSegundaLinea(titulo: string): string | null {
    if (!titulo) return null;

    const partes = titulo.trim().split(' ');
    return partes.length > 1 ? partes.slice(1).join(' ') : null;
  }

  publicacionAbiertaId: number | null = null;

  toggleDescripcion(pubId: number): void {
    this.publicacionAbiertaId =
      this.publicacionAbiertaId === pubId ? null : pubId;
  }

}
