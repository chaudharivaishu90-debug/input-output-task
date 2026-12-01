import { Component, OnInit,Output,Input,EventEmitter,SimpleChanges,ViewChild } from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';
import { UuidService } from 'src/app/services/uuid.service';
@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
IsinEditmode:boolean=false;
@ViewChild('studentForm') studentForm!:any;
@Output() createStudentObj=new EventEmitter<IStudent>();
  constructor(private uuidService: UuidService) { }

  ngOnInit(): void {
  }


  oncreate(studentForm:any){
    if(studentForm.invalid){
      this.studentForm.form.markAllAsTouched();
      return;
    }else{

        let studentData:IStudent=studentForm.form.value;
        this.studentForm.form.value.id=this.uuidService.getuuid();
    console.log(studentData);
    this.createStudentObj.emit(studentData);
    this.studentForm.reset();
      
    }
    }
    

  }

