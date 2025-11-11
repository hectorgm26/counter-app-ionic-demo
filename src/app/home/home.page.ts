import { Component } from '@angular/core';
import { IonHeader, IonContent, IonButton, IonFooter, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { caretUpOutline, caretDownOutline } from 'ionicons/icons';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonButton, IonHeader, IonContent, IonFooter, IonIcon],
})
export class HomePage {

  public num: number = 1;
  public readonly MIN: number = 0;
  public readonly MAX: number = 9999;

  private readonly KEY_NUMBER: string = "ddr_key_number";


  constructor() {
    // Para añadir iconos se deben aparte de importar, agregar en el constructor
    // Se usa la función addIcons, que recibe un objeto con los iconos a agregar
    // Se le pasa la clase de los iconos en el html, pero con camelCase, y se importa { addIcons } from 'ionicons'; y los icons desde 'ionicons/icons'
    addIcons({
      caretUpOutline,
      caretDownOutline,
    });
  }

  async ionViewWillEnter() {
     console.log('ionViewWillEnter HomePage');

     const counterPreferences = await Preferences.get({ key: this.KEY_NUMBER });

     if (counterPreferences.value) {

        const num: number = +counterPreferences.value;
        // El signo + convierte string a number, es lo mismo que usar parseInt() o parseFloat()

        // Validar que el valor sea un número y esté dentro del rango, si no, dejar el valor por defecto
        // IsNaN devuelve true si el valor no es un número
        if (isNaN(num) || num < this.MIN || num > this.MAX) {
            this.num = this.MIN;
            this.saveNum(); // Guardar el valor corregido
        } else {
            this.num = num;
        }
     }
  }

  // No se utiliza async ni await porque no necesitamos esperar a que se guarde, ya que necesitamos el valor inmediatamente, sin esperar a que la promesa se resuelva
  // Con Preferences.set() lo que hace es guardar el valor en el almacenamiento local del dispositivo
  // Y ese valor se puede recuperar luego con Preferences.get()
  // La key es un string que identifica el valor, y el value es el valor a guardar, que debe ser un string
  saveNum() {
    Preferences.set({
      key: this.KEY_NUMBER,
      value: this.num.toString(), // es necesario convertir a string ya que el value debe ser un string
    });
  }

  up() {
    if (this.num < this.MAX) {
        this.num = this.num + 1;
        this.saveNum(); // Guardar el valor actualizado
    }
    console.log("Numero despues de subir:", this.num);
  }

  down() {
    if (this.num > this.MIN) {
        this.num = this.num - 1;
        this.saveNum(); // Guardar el valor actualizado
    }
    console.log("Numero despues de bajar:", this.num);
  }


}
