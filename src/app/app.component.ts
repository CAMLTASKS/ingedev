import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Libro }  from './common/types';
import { NgZone } from '@angular/core';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'ingedev';
  miVar:number = 0;
  color:string = 'red';

  misLibros: Libro[];
  private colors = ['green', 'blue', 'purple', 'orange']; // colores a rotar
  private index = 0;



  constructor(
    private ngZone: NgZone


  ){
      this.misLibros = [
        {
          id:1,
          titulo: 'Nuevo Libro',
        }
      ];
      


  }

  ngOnInit(): void {
    this.ngZone.runOutsideAngular(() => {
      setInterval(() => {
        this.ngZone.run(() => {
          this.color = this.colors[this.index];
          this.index = (this.index + 1) % this.colors.length;
        });
      }, 2000);
    });

    

  }


}
