import { Component, OnInit } from '@angular/core';
import { NgStyle } from "../../../node_modules/@angular/common/common_module.d-NEF7UaHr";

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './aleatorio.component.html',
  styleUrl: './aleatorio.component.scss'
})
export class AleatorioComponent implements OnInit {

  aleatorio:Number = Math.floor(Math.random() * 100);
  color:String = 'red';

  constructor(){ }

  ngOnInit(): void {
      
      

  }

  


}
