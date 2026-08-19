import { Injectable,signal } from "@angular/core";
import { Task, TaskStatus } from "./task.model";

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>([]);
  alltasks = this.tasks.asReadonly();

  addTask(task: { title: string; description: string; }) {
    let newTask: Task = {
        ...task,
      id: Math.random().toString(),
      status: 'OPEN'
    };
    this.tasks.update((currentTasks) => [...currentTasks, newTask]);
  }

  updateTaskStatus(taskId: string, status: TaskStatus) {
    this.tasks.update((currentTasks) => 
      currentTasks.map((task) => 
        task.id === taskId ? { ...task, status } : task
      )
    );
  }
}