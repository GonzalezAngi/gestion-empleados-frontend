import { Component } from '@angular/core';
import { Empleado } from '../empleado';
import { EmpleadoService } from '../empleado.service';
import { ActivatedRoute } from '@angular/router';
import swal from 'sweetalert2';

@Component({
  selector: 'app-empleado-detalles',
  imports: [],
  templateUrl: './empleado-detalles.component.html',
  styleUrl: './empleado-detalles.component.css'
})
export class EmpleadoDetallesComponent {

  id:number;
  empleado:Empleado;
  constructor(private route:ActivatedRoute, private empleadoServicio:EmpleadoService) { }
    
    ngOnInit(): void {
      this.id = this.route.snapshot.params['id'];
      this.empleado = new Empleado();
      this.empleadoServicio.obtenerEmpleadoPorId(this.id).subscribe(dato => {
        this.empleado = dato;
        swal(`Detalles del empleado ${this.empleado.nombre}`);
      });

  }

}
