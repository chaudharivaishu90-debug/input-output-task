import { Component, OnInit ,Input,Output} from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  @Input() studentArr: IStudent[] =[]

  
  constructor() { }

  ngOnInit(): void {
  }

}
