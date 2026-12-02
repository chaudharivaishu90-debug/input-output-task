import { Component, OnInit ,Input,Output,EventEmitter,SimpleChanges} from '@angular/core';
import { IStudent } from 'src/app/model/studentinterface';
import { MatDialog } from '@angular/material/dialog';

import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  @Output() deleteStudentObj = new EventEmitter<string>();
    @Output() emitstdobj = new EventEmitter<string>();

  @Input() studentArr: IStudent[] =[]
  @Output() RemoveStudentObj = new EventEmitter<string>();
  @Input()updateStudentObj: boolean = false;

  editId!:string;

// edit
ngOnChanges(changes: SimpleChanges): void {
if(changes['updateStudentObj']){
  this.editId='';
}
}
constructor(private dialog: MatDialog) { }
ngOnInit(): void {
  }

  onEdit(stdId:string):void{
    this.editId=stdId;
    this.emitstdobj.emit(stdId);
  }



  onRemove(stdId: string): void {

  const dialogRef = this.dialog.open(ConfirmDialogComponent);

  dialogRef.afterClosed().subscribe(result => {

    if (result) {
      this.RemoveStudentObj.emit(stdId);
    }

  });
}

}
