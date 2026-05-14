import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

type DonationFormModel = {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorPan: string;
  donorAddress: string;
};

@Component({
  selector: 'app-donate',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './donate.component.html',
  styleUrl: './donate.component.css'
})
export class DonateComponent {
  readonly amountOptions = [2500, 5000, 10000, 25000, 50000, 100000];

  selectedPresetAmount: number | null = 5000;
  customAmount = '5000';
  selectedFrequency = 'one-time';
  isProcessing = false;
  formModel: DonationFormModel = this.getInitialModel();

  selectAmount(amount: number): void {
    this.selectedPresetAmount = amount;
    this.customAmount = String(amount);
  }

  handleCustomAmountChange(): void {
    this.selectedPresetAmount = null;
  }

  selectFrequency(frequency: string): void {
    this.selectedFrequency = frequency;
  }

  submitDonation(form: NgForm): void {
    if (form.invalid || this.isProcessing) {
      form.control.markAllAsTouched();
      return;
    }

    this.isProcessing = true;

    window.setTimeout(() => {
      const donorName = this.formModel.donorName;
      const amount = this.currentDonationAmount;
      const frequency = this.selectedFrequency;

      this.isProcessing = false;

      window.alert(
        `Thank you ${donorName}! Your ${frequency} donation of ₹${this.formatAmount(amount)} is being processed. You'll receive a confirmation email shortly with your 80G tax certificate.`
      );

      this.resetForm(form);
    }, 3000);
  }

  get currentDonationAmount(): number {
    const parsedAmount = Number.parseInt(this.customAmount, 10);
    return Number.isNaN(parsedAmount) || parsedAmount < 100 ? 5000 : parsedAmount;
  }

  formatAmount(amount: number): string {
    return new Intl.NumberFormat('en-IN').format(amount);
  }

  private resetForm(form: NgForm): void {
    this.selectedPresetAmount = null;
    this.selectedFrequency = 'one-time';
    this.customAmount = '5000';
    this.formModel = this.getInitialModel();
    form.resetForm(this.getInitialModel());
  }

  private getInitialModel(): DonationFormModel {
    return {
      donorName: '',
      donorEmail: '',
      donorPhone: '',
      donorPan: '',
      donorAddress: ''
    };
  }
}
