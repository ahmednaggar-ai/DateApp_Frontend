import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

export interface Member {
  id: string;
  displayName: string;
  email: string;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class App {
  title: string = 'Dating App';

  private http = inject(HttpClient);
  protected members = signal<Member[]>([] as Member[]);

  ngOnInit(): void {
    this.getMembersList();
  }

  getMembersList(): void {
    this.http.get('https://localhost:5001/api/members').subscribe({
      next: (response: any) => {
        this.members.set(response.data);
      },
      error: (error) => {
        console.log('error', error);
      },
    });
  }
}
