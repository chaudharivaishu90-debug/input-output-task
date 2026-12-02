
import { Component, OnInit } from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';
import { SnackbarService } from 'src/app/services/snackbar.service';
@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  updateStudentObj: boolean = false;
selectedStudent!: IStudent;
  studentArr: IStudent[] = [
    {
      fname: 'Rahul',
      email: 'rahul@gmail.com',
      mobile: 9876543210,
      course: 'Angular',
      stdId: '101'
    },
    {
      fname: 'Priya',
      email: 'priya@gmail.com',
      mobile: 9876543211,
      course: 'React',
      stdId: '102'
    },
    {
      fname: 'Amit',
      email: 'amit@gmail.com',
      mobile: 9876543212,
      course: 'Node.js',
      stdId: '103'
    },
    {
      fname: 'Sneha',
      email: 'sneha@gmail.com',
      mobile: 9876543213,
      course: 'Java',
      stdId: '104'
    }
  ];

  constructor(private _snackbar: SnackbarService) { }

  ngOnInit(): void { }

  oncreate(studentData: IStudent): void {
    this.studentArr.push(studentData);
    console.log(studentData);
      this._snackbar.showsnackBar('Student Added Successfully');

  }


  onEdit(stdId: string): void {
  this.selectedStudent = this.studentArr.find(
    student => student.stdId === stdId
  )!;
}





onUpdate(updatedStudent: IStudent): void {
  let index = this.studentArr.findIndex(
    student => student.stdId === updatedStudent.stdId
  );

  if (index !== -1) {
    this.studentArr[index] = updatedStudent;

    this._snackbar.showsnackBar(
      `Student Updated Successfully with Id ${updatedStudent.stdId}`
    );

    this.selectedStudent = undefined!;
    this.updateStudentObj = !this.updateStudentObj;
  }
}


  onremove(stdId: string): void {
    let index=this.studentArr.findIndex((student) => student.stdId === stdId);
    if(index !== -1){
      this.studentArr.splice(index, 1);
      this._snackbar.showsnackBar(`Student Removed Successfully with Id ${stdId}`);
    }
}
}