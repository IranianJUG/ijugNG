import { Component, ElementRef, QueryList, ViewChildren, forwardRef, input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-otp-input',
  standalone: true,
  templateUrl: './otp-input.component.html',
  styleUrl: './otp-input.component.scss',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => OtpInputComponent),
    multi: true,
  }],
})
export class OtpInputComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly length = input(6);
  protected digits: string[] = [];
  protected disabled = false;

  @ViewChildren('digitInput') private digitInputs!: QueryList<ElementRef<HTMLInputElement>>;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected get slots(): number[] {
    return Array.from({ length: this.length() }, (_, index) => index);
  }

  writeValue(value: string | null): void {
    this.digits = Array.from({ length: this.length() }, (_, index) => value?.[index] ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }

  protected updateDigit(event: Event, index: number): void {
    const inputElement = event.target as HTMLInputElement;
    const digits = inputElement.value.replace(/\D/g, '');
    const nextValue = [...this.digits];
    nextValue[index] = digits.at(-1) ?? '';
    this.setValue(nextValue);
    inputElement.value = nextValue[index];

    if (digits && index < this.length() - 1) this.focus(index + 1);
  }

  protected handleKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace' && !this.digits[index] && index > 0) {
      event.preventDefault();
      this.focus(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      this.focus(index - 1);
    } else if (event.key === 'ArrowRight' && index < this.length() - 1) {
      event.preventDefault();
      this.focus(index + 1);
    }
  }

  protected pasteCode(event: ClipboardEvent): void {
    event.preventDefault();
    const digits = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, this.length()) ?? '';
    this.setValue(Array.from({ length: this.length() }, (_, index) => digits[index] ?? ''));
    this.focus(Math.min(digits.length, this.length() - 1));
  }

  protected markTouched(): void {
    this.onTouched();
  }

  private setValue(value: string[]): void {
    this.digits = value.slice(0, this.length());
    this.onChange(this.digits.join(''));
    this.onTouched();
  }

  private focus(index: number): void {
    this.digitInputs?.get(index)?.nativeElement.focus();
  }
}
