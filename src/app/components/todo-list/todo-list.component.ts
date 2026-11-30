
import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Itodo } from 'src/app/model/todointerface';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todos!: Itodo[];

  @Output() emitNewtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Output() Removetodo:EventEmitter<string>=new EventEmitter<string>()
  constructor() { }

  ngOnInit(): void {
  }

  // Edit
  onEditTodo(todo: Itodo) {
    this.emitNewtodo.emit(todo);
  }


  //delete
  onRemovetodo(id:string){
    let getconfirm=confirm("are you sure to remove")
    if(getconfirm)
      this.Removetodo.emit(id)

  }

}
