package com.catalogue.Services;

import com.catalogue.Dto.LoginRequest;
import com.catalogue.Dto.LoginResponse;
import com.catalogue.Entities.Admin;
import com.catalogue.Entities.Role;
import com.catalogue.Exception.BadRequestException;
import com.catalogue.Repositories.AdminRepository;
import com.catalogue.Security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(AdminRepository adminRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public void register(Admin admin) {

        if (adminRepository.existsByEmail(admin.getEmail())) {
            throw new BadRequestException("Email already exists.");
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        admin.setRole(Role.ADMIN);

        adminRepository.save(admin);
    }

    public LoginResponse login(LoginRequest request) {

        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new BadRequestException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                admin.getPassword())) {

            throw new BadRequestException("Invalid email or password");
        }

        String token = jwtService.generateToken(admin.getEmail());

        return new LoginResponse(
                token,
                admin.getFullName(),
                admin.getEmail()
        );
    }
}