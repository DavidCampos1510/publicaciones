import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import {
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonText,
  IonButton,
  IonIcon,
  IonImg,
  IonContent
} from '@ionic/angular/standalone';

import { Publicacion } from '../../models/publicacion.model';
import { PublicacionesService } from '../../services/publicaciones';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-crear-aviso',
  standalone: true,
  templateUrl: './crear-aviso.component.html',
  styleUrls: ['./crear-aviso.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonText,
    IonButton,
    IonIcon,
    IonImg,
    IonContent
  ]
})
export class CrearAvisoComponent {

  @Output() publicado = new EventEmitter<void>(); // 🔑 AVISA A LA PÁGINA

  titulo = '';
  descripcion = '';
  imagen: string | null = null;

  constructor(
    private publicacionesService: PublicacionesService
  ) {}

  // 📸 Tomar fotografía
  async tomarFoto(): Promise<void> {
    const foto = await Camera.getPhoto({
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera,
      quality: 80
    });

    this.imagen = foto.dataUrl ?? null;
  }

  // 💾 Guardar publicación
  async guardar(form: NgForm): Promise<void> {
    if (form.invalid) return;

    const nuevaPublicacion: Publicacion = {
      id: Date.now(),
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: new Date().toISOString(),
      imagen: this.imagen
    };

    await this.publicacionesService.guardarPublicacion(nuevaPublicacion);

    // 🧼 LIMPIAR FORMULARIO
    form.resetForm();
    this.imagen = null;

    // 🚀 NOTIFICAR A LA PÁGINA
    this.publicado.emit();
  }
    capitalizarTitulo(): void {
    if (!this.titulo) return;
    this.titulo =
      this.titulo.charAt(0).toUpperCase() + this.titulo.slice(1);
  }

  capitalizarDescripcion(): void {
    if (!this.descripcion) return;
    this.descripcion =
      this.descripcion.charAt(0).toUpperCase() + this.descripcion.slice(1);
  }

}


