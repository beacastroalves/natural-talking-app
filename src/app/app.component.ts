import { Component } from '@angular/core';
import { min } from 'rxjs';
import { InputValue } from './shared/components/input/input.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  fieldTotalHoursAttributes = {
    min: 100,
    max: 1000
  }

  myFields: {
    type: 'text' | 'password' | 'number' | 'datetime-local';
    placeholder: string;
    value: string | number;
    attributes: { [key: string ]: string | number };
  }[] = [
    {
      type: 'text',
      placeholder: 'Type your text',
      value: 'Test',
      attributes: {
        maxlength: 4
      }
    },
    {
      type: 'password',
      placeholder: 'Type your password',
      value: 'secret',
      attributes: {
        maxlength: 6
      }
    },
    {
      type: 'number',
      placeholder: 'Type the total hours',
      value: 10,
      attributes: {
        min: 0,
        max: 50
      }
    }
  ];

  onChanged(value: InputValue) {
    console.log(value)
  }
}
