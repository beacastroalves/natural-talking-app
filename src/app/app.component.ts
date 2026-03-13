import { Component, Injectable } from '@angular/core';
import { InputValue } from './shared/components/input/input.component';
import { SelectItem } from './shared/components/select/select.component';
import { LoadingControler } from './shared/components/loading/loading.controller';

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

   myOptions: SelectItem[] = [
    {
      id: 'student01',
      text: 'Beatriz Castro'
    },
    {
      id: 'student02',
      text: 'Derick Florencio'
    },
    {
      id: 'student03',
      text: 'Jon Doe'
    },
    {
      id: 'student04',
      text: 'Jane Doe'
    },
  ]

  myOptions2: SelectItem[] = [
    {
      id: 'student01',
      text: 'Beatriz Castro'
    },
    {
      id: 'student02',
      text: 'Derick Florencio'
    }
  ]

  myOptions3: SelectItem[] = [
    {
      id: 'student03',
      text: 'Jon Doe'
    },
    {
      id: 'student04',
      text: 'Jane Doe'
    },
  ]

  students = [
    {
      id: 'student01',
      name: 'Beatriz Castro',
      totalHours: 100
    },
    {
      id: 'student02',
      name: 'Derick Felix',
      totalHours: 800
    }
  ]

  studentsConverted: SelectItem[] = this.students.map(student => {
    return {
      id: student.id,
      text: student.name
    };
  });

  // Enxugando o código com desestruturação
  // studentsConverted: SelectItem[] = this.students.map(({ id, name }) =>
  //   ({ id, text: name })
  // );

  constructor(private loadingCtrl: LoadingControler) {}

  onInputChanged(value: InputValue) {
    console.log(value)
  }

  onSelectOneChanged(id: string) {
    console.log('From select one: ', id);
  }

  onSelectTwoChanged(id: string) {
    console.log('From select two: ',id);
  }

  onStudentChanged(id: string) {
    // const studentFound = this.students.find(student => student.id === id);
    // console.log(`The total hours of ${studentFound?.name} student is ${studentFound?.totalHours} hours`);
    const studentFound = this.students.findIndex(student => student.id === id);
    console.log(`The total hours of the student before ${this.students[studentFound]?.name} is ${this.students[studentFound - 1]?.totalHours} hours`);
  }

  onClickToLoading() {
    this.loadingCtrl.show();
    setTimeout(()=> {
      this.loadingCtrl.hide();
    }, 2000);
  }
}
