import { Injectable } from '@angular/core';
import { Note } from './note.model';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private notes: Note[] = [];
  private nextId = 1;

  getNotes(): Note[] {
    return this.notes;
  }

  addNote(content: string): void {
    this.notes.push({ id: this.nextId++, content });
  }

  deleteNote(id: number): void {
    this.notes = this.notes.filter(n => n.id !== id);
  }
}