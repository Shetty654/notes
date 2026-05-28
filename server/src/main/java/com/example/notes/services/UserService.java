package com.example.notes.services;

import com.example.notes.models.User;
import com.example.notes.payloads.UserDTO;
import com.example.notes.repositories.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream().map((user -> mapUserToUserDTO(user))).collect(Collectors.toList());
    }

    public UserDTO mapUserToUserDTO(User user){
        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setUsername(user.getUsername());
        userDTO.setEmail(user.getEmail());
        userDTO.setRoles(user.getRoles().stream().map(role -> {
            return role.getName().toString();
        }).collect(Collectors.toList()));
        return userDTO;
    }
}
