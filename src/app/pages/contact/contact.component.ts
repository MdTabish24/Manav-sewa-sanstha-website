import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

type ContactFormModel = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  inquiryType: string;
  subject: string;
  message: string;
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  isSubmitting = false;
  isSubmitted = false;

  formModel: ContactFormModel = this.getInitialModel();

  submitForm(form: NgForm): void {
    if (form.invalid || this.isSubmitting) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.isSubmitted = false;

    window.setTimeout(() => {
      this.isSubmitting = false;
      this.isSubmitted = true;
      this.formModel = this.getInitialModel();
      form.resetForm(this.getInitialModel());

      window.setTimeout(() => {
        this.isSubmitted = false;
      }, 3000);
    }, 2000);
  }

  private getInitialModel(): ContactFormModel {
    return {
      name: '',
      email: '',
      phone: '',
      organization: '',
      inquiryType: '',
      subject: '',
      message: ''
    };
  }
}
