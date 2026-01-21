package com.example.notes.services;

import com.example.notes.exceptions.ResourceNotFound;
import com.example.notes.exceptions.UnauthorizedException;
import com.example.notes.models.Note;
import com.example.notes.models.User;
import com.example.notes.payloads.NoteDTO;
import com.example.notes.repositories.NoteRepository;
import com.example.notes.repositories.UserRepository;
import com.example.notes.security.service.UserDetailsImpl;
import lombok.AllArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collector;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class NoteService {
    private final NoteRepository noteRepository;
    private final UserRepository userRepository;

    public NoteDTO createNote(NoteDTO request, UserDetailsImpl userDetails) {
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(()->new ResourceNotFound("User not found"));
        Note note = new Note();
        note.setUser(user);
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setIsArchived(request.getIsArchived());
        note.setIsPinned(request.getIsPinned());
        Note savedNote = noteRepository.save(note);
        return mapNoteToNoteDTO(savedNote);
    }

    public List<NoteDTO> getAllNotes(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(()->new ResourceNotFound("User not found"));
        return noteRepository.findAllByUserId(userId)
                .stream()
                .map(this::mapNoteToNoteDTO)
                .collect(Collectors.toList());
    }

    private NoteDTO mapNoteToNoteDTO(Note note) {
        NoteDTO noteDTO = new NoteDTO();
        noteDTO.setId(note.getId());
        noteDTO.setTitle(note.getTitle());
        noteDTO.setContent(note.getContent());
        noteDTO.setCreatedAt(note.getCreatedAt());
        noteDTO.setUpdatedAt(note.getUpdatedAt());
        noteDTO.setIsPinned(note.getIsPinned());
        noteDTO.setIsArchived(note.getIsArchived());
        noteDTO.setLastAccessedAt(note.getLastAccessedAt());
        return noteDTO;
    }

    public NoteDTO getNoteById(Long noteId, Long userId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFound("Note not found"));
        if(note.getUser().getId()!=userId){
            throw new UnauthorizedException("You don't have access to this note");
        }
        note.setLastAccessedAt(LocalDateTime.now());
        noteRepository.save(note);
        return mapNoteToNoteDTO(note);
    }

    public NoteDTO updateNote(Long noteId, NoteDTO request, Long userId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFound("Note not found"));

        if(note.getUser().getId()!=userId){
            throw new UnauthorizedException("You don't have access to this note");
        }
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setIsPinned(request.getIsPinned());
        note.setIsArchived(request.getIsArchived());

        Note updatedNote = noteRepository.save(note);
        return mapNoteToNoteDTO(updatedNote);
    }

    public void deleteNote(Long noteId, Long userId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFound("Note not found"));
        if(note.getUser().getId()!=userId){
            throw new UnauthorizedException("You don't have access to this note");
        }
        noteRepository.delete(note);
    }
}
