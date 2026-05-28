package com.example.notes.services;

import com.example.notes.exceptions.ResourceNotFound;
import com.example.notes.exceptions.UnauthorizedException;
import com.example.notes.models.Note;
import com.example.notes.models.Tag;
import com.example.notes.models.User;
import com.example.notes.payloads.NoteDTO;
import com.example.notes.payloads.TagDTO;
import com.example.notes.repositories.NoteRepository;
import com.example.notes.repositories.RoleRepository;
import com.example.notes.repositories.TagRepository;
import com.example.notes.repositories.UserRepository;
import com.example.notes.security.service.UserDetailsImpl;
import lombok.AllArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collector;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class NoteService {
    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final TagRepository tagRepository;

    public NoteDTO createNote(NoteDTO request, UserDetailsImpl userDetails) {
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(()->new ResourceNotFound("User not found"));
        Note note = new Note();
        note.setUser(user);
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setIsArchived(request.getIsArchived());
        note.setIsPinned(request.getIsPinned());
        note.setTagSet(request.getTagSet().stream().map(tagDTO -> {
            return convertTagDTOToTag(tagDTO);
        }).collect(Collectors.toSet()));
        Note savedNote = noteRepository.save(note);
        return mapNoteToNoteDTO(savedNote);
    }

    private Tag convertTagDTOToTag(TagDTO tagDTO) {
        Tag tag = new Tag();
        tag.setName(tagDTO.getTagName());
        return tag;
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
        noteDTO.setTagSet(note.getTagSet().stream().map((tag)->{
            TagDTO tagDTO = new TagDTO();
            tagDTO.setId(tag.getId());
            tagDTO.setTagName(tag.getName());
            return tagDTO;
        }).collect(Collectors.toSet()));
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
        note.setTagSet(request.getTagSet().stream().map((tagDTO -> {
            return convertTagDTOToTag(tagDTO);
        })).collect(Collectors.toSet()));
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

    public NoteDTO createTag(Long noteId, Long userId, String tagName) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFound("Note not found"));
        if(note.getUser().getId()!=userId){
            throw new UnauthorizedException("You don't have access to this note");
        }
        Tag tag = tagRepository.findByName(tagName)
                .orElseGet(()->{
                    Tag newTag = new Tag();
                    newTag.setName(tagName);
                    return tagRepository.save(newTag);
                });
        note.getTagSet().add(tag);
        Note updatedNote = noteRepository.save(note);
        return mapNoteToNoteDTO(updatedNote);
    }

    public NoteDTO deleteTag(Long noteId, Long userId, String tagName) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFound("Note not found"));
        if(note.getUser().getId() != userId){
            throw new UnauthorizedException("You don't have access to this note");
        }

        Tag tag = tagRepository.findByName(tagName)
                .orElseThrow(() -> new ResourceNotFound("Tag not found"));

        note.getTagSet().remove(tag);

        Note updatedNote = noteRepository.save(note);
        return mapNoteToNoteDTO(updatedNote);
    }
}
