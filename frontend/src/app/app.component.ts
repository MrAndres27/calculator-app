import { Component, HostListener } from '@angular/core';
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
  public lastOperation: string = ''; 
  public activeInput: 'num1' | 'num2' = 'num1';

  constructor(private http: HttpClient) {}

  calculate(operation: string) {
    this.lastOperation = operation;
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
    this.activeInput = 'num1';
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
      this.addDigit(key);
    }

    if (key === '+') this.calculate('add');
    if (key === '-') this.calculate('subtract');
    if (key === '*') this.calculate('multiply');
    if (key === '/') this.calculate('divide');

    if (key === 'Enter' && this.lastOperation) {
      this.calculate(this.lastOperation);
    }

    if (key === 'Escape') this.clear();
    if (key === 'Backspace') this.removeLastDigit();
  }

  public addDigit(digit: string) {
    if (this.activeInput === 'num1') {
      this.num1 = Number(String(this.num1) + digit);
    } else {
      this.num2 = Number(String(this.num2) + digit);
    }
  }

  public removeLastDigit() {
    if (this.activeInput === 'num1') {
      this.num1 = Math.floor(this.num1 / 10);
    } else {
      this.num2 = Math.floor(this.num2 / 10);
    }
  }

  setActiveInput(input: 'num1' | 'num2') {
    this.activeInput = input;
  }
}
