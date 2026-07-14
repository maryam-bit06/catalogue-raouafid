package com.catalogue.Services;
import com.catalogue.Dto.LoginRequest;
import com.catalogue.Dto.LoginResponse;
import com.catalogue.Entities.Admin;
import com.catalogue.Exception.BadRequestException;
import com.catalogue.Exception.ResourceNotFoundException;
import com.catalogue.Repositories.AdminRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminService(AdminRepository adminRepository,PasswordEncoder passwordEncoder)
                        {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public void register(Admin admin) {

        if (adminRepository.existsByEmail(admin.getEmail())) {
            throw new BadRequestException("Email already exists.");
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));

        adminRepository.save(admin);

    }

    public Admin login(LoginRequest request) {

        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Admin not found."));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new BadRequestException("Invalid password.");
        }

        return admin;

    }

}