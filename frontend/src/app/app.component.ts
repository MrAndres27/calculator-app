import { Component, HostListener, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = '🧮 Calculadora Full Stack';
  displayValue: string = '';
  result: number | null = null;
  error: string = '';
  loading: boolean = false;

  historyList: { expresion: string, resultado: number }[] = [];

  private apiUrl = 'http://localhost:3800/calculate';
  private historyUrl = 'http://localhost:3800/history';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchHistory(); 
  }

  press(value: string) {
    if (this.result !== null) {
      this.displayValue = '';
      this.result = null;
    }
    this.displayValue += value;
  }

  clear() {
    this.displayValue = '';
    this.result = null;
    this.error = '';
  }

  backspace() {
    this.displayValue = this.displayValue.slice(0, -1);
  }

  calculate() {
    if (!this.displayValue) return;

    this.loading = true;
    this.error = '';
    this.result = null;

    this.http.post<any>(this.apiUrl, { expression: this.displayValue }).subscribe({
      next: (response) => {
        this.result = response.result; 
        this.loading = false;
        this.displayValue = '';
        this.fetchHistory();
      },
      error: (err) => {
        this.error = err.error?.detail || 'Error al calcular';
        this.loading = false;
      }
    });
  }

  fetchHistory() {
    this.http.get<any[]>(this.historyUrl).subscribe({
      next: (res) => {
        this.historyList = res.map(r => ({
          expresion: r.expresion,
          resultado: r.resultado
        }));
      },
      error: (err) => {
        console.error('Error al traer historial', err);
      }
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const key = event.key;

    if (/^[0-9+\-*/.]$/.test(key)) this.press(key);
    if (key === 'Enter') this.calculate();
    if (key === 'Backspace') this.backspace();
    if (key === 'Escape') this.clear();
  }
}


