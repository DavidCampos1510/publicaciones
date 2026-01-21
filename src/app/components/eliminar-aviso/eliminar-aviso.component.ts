import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  ModalController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-eliminar-aviso',
  templateUrl: './eliminar-aviso.component.html',
  styleUrls: ['./eliminar-aviso.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton
  ]
})
export class EliminarAvisoComponent {

  @Input() titulo = '';
  @Output() confirmado = new EventEmitter<boolean>();

  constructor(private modalCtrl: ModalController) {}

  cancelar(): void {
    this.modalCtrl.dismiss(false);
  }

  confirmar(): void {
    this.modalCtrl.dismiss(true);
  }
}


