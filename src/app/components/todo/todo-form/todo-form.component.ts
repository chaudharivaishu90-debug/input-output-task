
import { Component, OnInit, ViewChild, Output, Input, EventEmitter, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/model/todointerface';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isInEditMode: boolean = false;
@Output() updateTodoObj = new EventEmitter<Itodo>();
  @ViewChild('todoForm') todoForm!: NgForm;

  @Input() onEditTodo!: Itodo;

  @Output() newTodoObj = new EventEmitter<Itodo>();

  constructor() { }

  ngOnInit(): void {
  }

  // ngOnChanges
  ngOnChanges(changes: SimpleChanges): void {

    if (changes['onEditTodo'] && changes['onEditTodo'].currentValue) {

      let edittodo = changes['onEditTodo'].currentValue;

      this.todoForm.form.patchValue(edittodo);

      this.isInEditMode = true;
    }
  }

  // Create
  // Add Todo
OntoAdd() {

  if (this.todoForm.invalid) {
    this.todoForm.form.markAllAsTouched();
    return;
  }

  if (this.isInEditMode) {
    this.Updatetodo();
  } 
  else {

    let val = this.todoForm.form.value;

    let newTodo: Itodo = {
      todoitem: val.todoitem,
      todoid: Date.now().toString(),
      isCompleted: val.isCompleted === true || val.isCompleted === 'true'
    };

    this.newTodoObj.emit(newTodo);

    this.todoForm.resetForm();
  }
}


// Update Todo
Updatetodo() {

  let val = this.todoForm.form.value;

  let updateobj: Itodo = {
    todoitem: val.todoitem,
    isCompleted: val.isCompleted === 'true' || val.isCompleted === true,
    todoid: this.onEditTodo.todoid
  };

  this.updateTodoObj.emit(updateobj);

  this.todoForm.resetForm();
  this.isInEditMode = false;
}
}