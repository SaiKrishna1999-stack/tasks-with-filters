import { inject, Injectable,signal } from "@angular/core";
import { Task, TaskStatus } from "./task.model";
import { LogServiceService } from "../log-service.service";

// @Injectable({
//   providedIn: 'root'
// })
export class TaskService {
  private tasks = signal<Task[]>([]);
  alltasks = this.tasks.asReadonly();
  private logService =  inject(LogServiceService);
  addTask(task: { title: string; description: string; }) {
    let newTask: Task = {
        ...task,
      id: Math.random().toString(),
      status: 'OPEN'
    };
    this.tasks.update((currentTasks) => [...currentTasks, newTask]);
    this.logService.log(`Task added: ${newTask.title}`);
  }

  updateTaskStatus(taskId: string, status: TaskStatus) {
    this.tasks.update((currentTasks) => 
      currentTasks.map((task) => 
        task.id === taskId ? { ...task, status } : task
      )
    );
    this.logService.log(`Task status updated: ${taskId} to ${status}`);
  }
}