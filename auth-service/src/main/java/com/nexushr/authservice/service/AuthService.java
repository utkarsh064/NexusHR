package com.nexushr.authservice.service;

import com.nexushr.authservice.dto.RegisterRequest;
import com.nexushr.authservice.entity.Role;
import com.nexushr.authservice.entity.User;
import com.nexushr.authservice.repository.RoleRepository;
import com.nexushr.authservice.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) {

        String encodedPassword =
                passwordEncoder.encode(request.getPassword());

        Role role = roleRepository.findByName("EMPLOYEE")
                .orElseGet(() ->
                        roleRepository.save(new Role("EMPLOYEE"))
                );

        User user = new User(
                request.getUsername(),
                request.getEmail(),
                encodedPassword,
                role
        );

        return userRepository.save(user);
    }
}