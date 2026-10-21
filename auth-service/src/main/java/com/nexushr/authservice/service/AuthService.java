package com.nexushr.authservice.service;

import com.nexushr.authservice.dto.AuthResponse;
import com.nexushr.authservice.dto.LoginRequest;
import com.nexushr.authservice.dto.LogoutRequest;
import com.nexushr.authservice.dto.RefreshTokenRequest;
import com.nexushr.authservice.dto.RegisterRequest;
import com.nexushr.authservice.entity.Role;
import com.nexushr.authservice.entity.User;
import com.nexushr.authservice.repository.RoleRepository;
import com.nexushr.authservice.repository.UserRepository;
import com.nexushr.authservice.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final TokenBlacklistService tokenBlacklistService;

    public AuthService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       TokenBlacklistService tokenBlacklistService) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.tokenBlacklistService = tokenBlacklistService;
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

    public AuthResponse login(LoginRequest request) {
        long start = System.nanoTime();

        User user = userRepository
                .findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("Invalid username or password"));

        long userLookupMs = (System.nanoTime() - start) / 1_000_000;
        long passwordStart = System.nanoTime();

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        long passwordCheckMs =
                (System.nanoTime() - passwordStart) / 1_000_000;

        System.out.println(
                "[LOGIN TIMING] userLookupMs=" + userLookupMs
                        + ", passwordCheckMs=" + passwordCheckMs
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid username or password");
        }

        String accessToken =
                jwtService.generateToken(user.getUsername());

        String refreshToken =
                jwtService.generateRefreshToken(user.getUsername());

        return new AuthResponse(accessToken, refreshToken);
    }

    public AuthResponse refreshToken(RefreshTokenRequest request) {

        String refreshToken = request.getRefreshToken();

        if (tokenBlacklistService.isBlacklisted(refreshToken)) {
            throw new RuntimeException("Refresh token has been revoked");
        }

        String username =
                jwtService.extractUsername(refreshToken);

        String newAccessToken =
                jwtService.generateToken(username);

        return new AuthResponse(
                newAccessToken,
                refreshToken
        );
    }

    public void logout(LogoutRequest request) {

        tokenBlacklistService.blacklistToken(
                request.getRefreshToken()
        );
    }
}