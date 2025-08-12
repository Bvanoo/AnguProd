import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Rawg } from '../utils/rawg';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
  _RawG = inject(Rawg)
  _form = inject(FormBuilder)
  
  signUpForm = this._form.group({
    fullName: [''],
    mail: [''],
    tel: [''],
    sexe: [''],
    jeux: this._form.array([
      this._form.control('')
    ])
  })

  get jeuxArray(): FormArray {
    return this.signUpForm.get('jeux') as FormArray;
  }

  addGame() {
    this.jeuxArray.push(this._form.control(''));
  }

  removeGame(index: number) {
    this.jeuxArray.removeAt(index);
    this.suggestions.splice(index, 1);
  }

  onsubmit() {
    console.log(this.signUpForm.value);
  }

  dropdownVisible = false;
  activeInputIndex: number | null = null;
  dropdownPosition = { top: 0, left: 0, width: 0 };
  suggestions: string[][] = [];

  onSearch(index: number, event: Event) {
    const query = (event.target as HTMLInputElement).value;

    while (this.suggestions.length <= index) {
      this.suggestions.push([]);
    }

    if (!query.trim()) {
      this.suggestions[index] = [];
      this.dropdownVisible = false;
      return;
    }

    this._RawG.getGamesByQuery(query).subscribe({
      next: (res) => {
        this.suggestions[index] = res.results.map((g: any) => g.name).slice(0, 10);
        if (index === this.activeInputIndex) {
          this.dropdownVisible = this.suggestions[index].length > 0;
        }
      },
      error: () => {
        this.suggestions[index] = [];
        this.dropdownVisible = false;
      }
    });
  }

  openDropdown(index: number, event: Event) {
    const target = event.target as HTMLElement;
    if (!target) return;
    
    this.activeInputIndex = index;
    const rect = target.getBoundingClientRect();
    this.dropdownPosition = {
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    };

    if (this.suggestions[index]?.length > 0) {
      this.dropdownVisible = true;
    }
  }

  closeDropdownWithDelay(index: number) {
    setTimeout(() => {
      if (this.activeInputIndex === index) {
        this.dropdownVisible = false;
        this.activeInputIndex = null;
      }
    }, 200);
  }

  selectSuggestion(index: number, suggestion: string) {
    this.jeuxArray.at(index).setValue(suggestion);
    this.suggestions[index] = [];
    this.dropdownVisible = false;
    this.activeInputIndex = null;
  }
}