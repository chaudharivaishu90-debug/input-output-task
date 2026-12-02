
import {
  Component, OnInit, Output, EventEmitter,
  ViewChild, Input, OnChanges, SimpleChanges
} from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';
import { UuidService } from 'src/app/services/uuid.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
  if (changes['onEditStudent'] && changes['onEditStudent'].currentValue) {

    this.IsinEditmode = true;

    this.studentForm?.setValue({
      fname: this.onEditStudent.fname,
      email: this.onEditStudent.email,
      mobile: this.onEditStudent.mobile,
      course: this.onEditStudent.course
    });

  }
}

  IsinEditmode: boolean = false;

  @ViewChild('studentForm') studentForm!: NgForm;

  @Output() createStudentObj = new EventEmitter<IStudent>();
  @Input() onEditStudent!: IStudent;

@Output() updateStudentObj = new EventEmitter<IStudent>();

  constructor(private uuidService: UuidService) { }

  ngOnInit(): void { }

  oncreate(studentForm: NgForm): void {

    if (studentForm.invalid) {
      studentForm.form.markAllAsTouched();
      return;
    }

    let studentData: IStudent = studentForm.value;

    studentData.stdId = this.uuidService.getuuid();

    console.log(studentData);

    this.createStudentObj.emit(studentData);

    this.studentForm.resetForm();
  }




  onUpdate(studentForm: NgForm): void {

    if (studentForm.invalid) {
      studentForm.form.markAllAsTouched();
      return;
    }

    let studentData: IStudent = studentForm.value;

    studentData.stdId = this.onEditStudent.stdId;

    console.log(studentData);

    this.updateStudentObj.emit(studentData);

    this.studentForm.resetForm();

    this.IsinEditmode = false;
  }
}
