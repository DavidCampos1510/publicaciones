import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Capacitor } from '@capacitor/core';
import { SQLiteConnection, CapacitorSQLite } from '@capacitor-community/sqlite';
import { Publicacion } from '../models/publicacion.model';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {

  private readonly STORAGE_KEY = 'publicaciones';
  private publicaciones: Publicacion[] = [];

  // SQLite
  private sqlite: SQLiteConnection;
  private db: any;

  constructor() {
    this.sqlite = new SQLiteConnection(CapacitorSQLite);
  }

  /* =========================
     INICIALIZACIÓN
  ========================== */
  async init(): Promise<void> {
    if (Capacitor.getPlatform() === 'web') {
      await this.cargarDesdePreferences();
    } else {
      await this.initSQLite();
      await this.cargarDesdeSQLite();
    }
  }

  /* =========================
     WEB → PREFERENCES
  ========================== */
  private async cargarDesdePreferences(): Promise<void> {
    const data = await Preferences.get({ key: this.STORAGE_KEY });
    this.publicaciones = data.value ? JSON.parse(data.value) : [];
  }

  private async guardarEnPreferences(): Promise<void> {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(this.publicaciones)
    });
  }

  /* =========================
     ANDROID → SQLITE
  ========================== */
  private async initSQLite(): Promise<void> {
    this.db = await this.sqlite.createConnection(
      'publicacionesDB',
      false,
      'no-encryption',
      1,
      false
    );

    await this.db.open();

    const sql = `
      CREATE TABLE IF NOT EXISTS publicaciones (
        id INTEGER PRIMARY KEY,
        titulo TEXT,
        descripcion TEXT,
        imagen TEXT,
        fecha TEXT
      );
    `;
    await this.db.execute(sql);
  }

  private async cargarDesdeSQLite(): Promise<void> {
    const res = await this.db.query('SELECT * FROM publicaciones');
    this.publicaciones = res.values ?? [];
  }

  private async guardarEnSQLite(): Promise<void> {
    await this.db.execute('DELETE FROM publicaciones');

    for (const p of this.publicaciones) {
      await this.db.run(
        `INSERT INTO publicaciones (id, titulo, descripcion, imagen, fecha)
         VALUES (?, ?, ?, ?, ?)`,
        [p.id, p.titulo, p.descripcion, p.imagen ?? '', p.fecha]
      );
    }
  }

  /* =========================
     MÉTODOS PÚBLICOS
  ========================== */

  /** Obtener publicaciones */
  getPublicaciones(): Publicacion[] {
    // devolver copia para refrescar la vista
    return [...this.publicaciones];
  }

  /** Guardar publicación */
  async guardarPublicacion(publicacion: Publicacion): Promise<void> {
    // agregar arriba (UX correcto)
    this.publicaciones.unshift(publicacion);

    if (Capacitor.getPlatform() === 'web') {
      await this.guardarEnPreferences();
    } else {
      await this.guardarEnSQLite();
    }
  }

  /** Eliminar publicación */
  async eliminarPublicacion(id: number): Promise<void> {
    this.publicaciones = this.publicaciones.filter(p => p.id !== id);

    if (Capacitor.getPlatform() === 'web') {
      await this.guardarEnPreferences();
    } else {
      await this.guardarEnSQLite();
    }
  }
}
