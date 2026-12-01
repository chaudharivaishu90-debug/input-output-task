
import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/model/todointerface';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  edittodo!: Itodo;

  todoarr: Array<Itodo> = [
    {
      todoitem: "Crud",
      todoid: "111",
      isCompleted: true
    },
    {
      todoitem: "Create",
      todoid: "112",
      isCompleted: false
    }
  ];

  constructor(
    private SnackbarService: SnackbarService
  ) { }

  ngOnInit(): void {
  }

  // Create
  OntoAdd(newTodoObj: Itodo) {
    this.todoarr.unshift(newTodoObj);
    this.SnackbarService.showsnackBar('Todo created successfully!!');
  }

  // Edit
  onEditTodo(todo: Itodo) {
    this.edittodo = { ...todo };
  }

  //delete
  onRemovetodo(id:string){
    let index=this.todoarr.findIndex(t=>t.todoid===id)
    this.todoarr.splice(index,1)
        this.SnackbarService.showsnackBar('Todo Remove successfully!!');

  }

  //update
  Updatetodo(Updatetodo:Itodo){
let index=this.todoarr.findIndex(t=>t.todoid===Updatetodo.todoid)
this.todoarr[index] = Updatetodo;
        this.SnackbarService.showsnackBar('Todo Updated successfully!!');

  }
  

}
