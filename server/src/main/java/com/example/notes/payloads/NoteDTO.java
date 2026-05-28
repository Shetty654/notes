package com.example.notes.payloads;

import com.example.notes.models.Tag;
import jakarta.persistence.ManyToMany;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Data
public class NoteDTO {
    private Long id;
    private String title;
    private String content;
    private Boolean isPinned;
    private Boolean isArchived;
    private LocalDateTime lastAccessedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Set<TagDTO> tagSet;
}
