import { Component, Injectable } from '@angular/core';
import { InputValue } from './shared/components/input/input.component';
import { SelectItem } from './shared/components/select/select.component';
import { LoadingController } from './shared/components/loading/loading.controller';
import { ModalController } from './shared/components/modal/modal.controller';
import { max } from 'rxjs';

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

  constructor(
    private loadingCtrl: LoadingController,
    private modalCtrl: ModalController
  ) {}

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
    setTimeout(() => {
      this.loadingCtrl.hide();
    }, 2000);
  }

  onClickToLoadingError() {
    this.loadingCtrl.show();
    setTimeout(() => {
      this.loadingCtrl.error(new Error('Please try again later'));
    }, 2000);
  }

  onClickToModal() {
    this.modalCtrl.present({
      header: 'This is the modal one',
      message: 'This is the message of modal one',
      buttons: ['Ok']
    });
  }

  onClickToModal2() {
    this.modalCtrl.present({
      header: 'This is the modal two',
      message: 'This is the message of modal two',
      buttons: ['Cancel', 'Ok']
    });
  }

  onClickToModal3() {
    this.modalCtrl.present({
      header: 'Save changes',
      message: 'Do you want to save these changes?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Save',
          handler: () => {
            console.log('Save was clicked');
          }
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            console.log('Delete was clicked');
          }
        }
      ]
    });
  }

  onClickToModalStudent(isEdit?: boolean) {
    this.modalCtrl.present({
      header: `${isEdit ? 'Edit' : 'New'} student`,
      inputs: [
        {
          type: 'text',
          placeholder: 'Username',
          value: isEdit ? 'bea' : '',
        },
        {
          type: 'password',
          placeholder: 'Password',
          value: isEdit ? 'secret' : '',
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: isEdit ? 'Save' : 'Create',
          handler: () => {
            console.log('Create fruit');
          }
        }
      ]
    });
  }

  onClickToModalStudentInfo() {
    this.modalCtrl.present({
      header: 'Edit student info',
      subHeader: 'user01',
      inputs: [
        {
          type: 'text',
          placeholder: 'Name',
        },
        {
          type: 'number',
          placeholder: 'Initial',
          label: 'Progress (hours)',
          isHalf: true,
          attributes: {
            min: 0,
            max: 2
          }
        },
        {
          type: 'number',
          placeholder: 'Total',
          isHalf: true,
          attributes: {
            min: 0,
            max: 4,
          }
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Save',
          handler: results => {
            console.log(results);
          }
        }
      ]
    });
  }

  onClickToModalClass(isEdit?: boolean) {
    this.modalCtrl.present({
      header: isEdit ? 'Edit class' : 'New class',
      inputs: [
        {
          type: 'text',
          placeholder: 'Title',
          value: isEdit ? 'American vs British accent' : '',
        },
        {
          type: 'datetime-local',
          value: isEdit ? '2026-03-01T12:00' : '',
        },
        {
          type: 'text',
          placeholder: 'Meet code',
          value: isEdit ? 'g2da-0234-abcd' : '',
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: isEdit ? 'Save' : 'Create',
          handler: ([title, dateHour, meetCode]) => {
            console.log({
              title,
              dateHour,
              meetCode
            });
          }
        }
      ]
    })
  }
}
