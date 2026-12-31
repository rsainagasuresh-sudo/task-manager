import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  task = '';
  tasks: Task[] = [];

  api = window.location.port === '4200'
  ? 'http://localhost:5000/tasks'
  : '/tasks';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getTasks();
  }

  getTasks() {
    this.http.get<Task[]>(this.api)
      .subscribe(data => {
        this.tasks = data;
      });
  }

  addTask() {
    if (this.task.trim()) {
      this.http.post(this.api, {
        name: this.task
      }).subscribe(() => {
        this.task = '';
        this.getTasks();
      });
    }
  }

  deleteTask(id: number) {
    this.http.delete(`${this.api}/${id}`)
      .subscribe(() => this.getTasks());
  }

  editTask(t: Task) {
    const name = prompt('Edit task', t.name);

    if (name && name.trim()) {
      this.http.put(`${this.api}/${t.id}`, {
        name: name
      }).subscribe(() => this.getTasks());
    }
  }

  completeTask(t: Task) {
    this.http.put(`${this.api}/${t.id}`, {
      completed: !t.completed
    }).subscribe(() => this.getTasks());
  }
}