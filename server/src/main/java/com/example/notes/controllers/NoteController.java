package com.example.notes.controllers;

import com.example.notes.payloads.NoteDTO;
import com.example.notes.payloads.TagDTO;
import com.example.notes.security.service.UserDetailsImpl;
import com.example.notes.services.NoteService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/notes")
@AllArgsConstructor
public class NoteController {
    private final NoteService noteService;

    @PostMapping
    public ResponseEntity<?> createNote(@RequestBody NoteDTO request, Authentication authentication){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(noteService.createNote(request, userDetails));
    }

    @GetMapping
    public ResponseEntity<?> getAllNotes(Authentication authentication){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(noteService.getAllNotes(userDetails.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getNoteById(@PathVariable("id") Long noteId, Authentication authentication){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(noteService.getNoteById(noteId, userDetails.getId()));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> updateNote(@PathVariable("id") Long noteId, @RequestBody NoteDTO request, Authentication authentication){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(noteService.updateNote(noteId, request, userDetails.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteNote(@PathVariable("id") Long noteId, Authentication authentication){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        noteService.deleteNote(noteId, userDetails.getId());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/tags")
    public ResponseEntity<?> createTag(@PathVariable("id") Long noteId, Authentication authentication, @RequestBody TagDTO request){
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(noteService.createTag(noteId, userDetails.getId(), request.getTagName()));
    }
}

