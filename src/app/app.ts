import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  notes: string[] = [];
  newNote = '';
  editingIndex: number | null = null;
  editedNote = '';


  addNote() {
    if (this.newNote.trim()) {
      this.notes.push(this.newNote.trim());
      this.newNote = '';
    }
  }

  deleteNote(index: number) {
    this.notes.splice(index, 1);
  }

  startEdit(index: number) {
    this.editingIndex = index;
    this.editedNote = this.notes[index];
  }

  saveEdit() {
    if (this.editingIndex !== null && this.editedNote.trim()) {
      this.notes[this.editingIndex] = this.editedNote.trim();
      this.editingIndex = null;
      this.editedNote = '';
    }
  }

  cancelEdit() {
    this.editingIndex = null;
    this.editedNote = '';
  }

}