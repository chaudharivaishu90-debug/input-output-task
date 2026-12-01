
import { Component, OnInit } from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';
import { SnackbarService } from 'src/app/services/snackbar.service';
@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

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

}
