import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Calculator } from './calculator';
import { InputValidator } from './input-validator';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pruebasUnitarias');
  protected email: string = '';
  protected emailError: boolean = false;
  protected emailMessage: string = '';
  
  private validator = new InputValidator();
  ngOnInit(): void {
  }
  
  /* istanbul ignore next */
  onEmailChange(): void {
    const validation = this.validator.validateEmail(this.email);
    this.emailError = !validation.isValid;
    this.emailMessage = validation.message;
    console.log(true);
    console.log(true);
    console.log(true);
    console.log(true);
  }
}
