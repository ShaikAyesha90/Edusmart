package com.edusmart.dto;

import com.edusmart.model.Role;
import com.edusmart.model.UserStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String contactInfo;
    private UserStatus status;
    private LocalDateTime createdAt;
}
