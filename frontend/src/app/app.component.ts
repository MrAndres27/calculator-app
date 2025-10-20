import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = '🧮 Calculadora Full Stack';
  num1: number = 0;
  num2: number = 0;
  result: number | null = null;
  error: string = '';
  loading: boolean = false;

  private apiUrl = 'http://localhost:3800/calculate';

  constructor(private http: HttpClient) {}

  calculate(operation: string) {
    this.loading = true;
    this.error = '';
    this.result = null;

    const payload = {
      num1: this.num1,
      num2: this.num2,
      operation: operation
    };

    this.http.post<any>(this.apiUrl, payload).subscribe({
      next: (response) => {
        this.result = response.result;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al realizar la operación';
        this.loading = false;
      }
    });
  }

  clear() {
    this.num1 = 0;
    this.num2 = 0;
    this.result = null;
    this.error = '';
  }
}