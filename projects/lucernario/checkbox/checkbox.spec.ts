import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LcCheckbox } from './checkbox';

@Component({
  imports: [LcCheckbox, ReactiveFormsModule],
  template: `<lc-checkbox [formControl]="control">Remember me</lc-checkbox>`,
})
class Host {
  control = new FormControl(false);
}

describe('LcCheckbox', () => {
  it('writes and reads the form value', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type=checkbox]');

    fixture.componentInstance.control.setValue(true);
    await fixture.whenStable();
    expect(input.checked).toBe(true);

    input.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.control.value).toBe(false);
  });

  it('disables through the form control', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.control.disable();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input').disabled).toBe(true);
  });
});
