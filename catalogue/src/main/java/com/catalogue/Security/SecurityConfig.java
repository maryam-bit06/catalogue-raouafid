package com.catalogue.Security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.http.HttpMethod;
@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CustomUserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;

    public SecurityConfig(CustomUserDetailsService userDetailsService,
                          PasswordEncoder passwordEncoder,
                        JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.userDetailsService = userDetailsService;
        this.passwordEncoder = passwordEncoder;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http)
        throws Exception {

    http

            .cors(Customizer.withDefaults()) 
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth

                 // Public
               
           .requestMatchers(
                "/swagger-ui/**",
                "/v3/api-docs/**",
                "/api/auth/**",
                "/uploads/**"
              ).permitAll()
        // Everyone can view products & categories
            .requestMatchers(HttpMethod.GET,
                "/api/products/**",
                "/api/categories/**")
             .permitAll()

        // Only ADMIN can create
            .requestMatchers(HttpMethod.POST,
                "/api/products/**",
                "/api/categories/**")
            .hasRole("ADMIN")

        // Only ADMIN can update
            .requestMatchers(HttpMethod.PUT,
                "/api/products/**",
                "/api/categories/**")
            .hasRole("ADMIN")

        // Only ADMIN can delete
            .requestMatchers(HttpMethod.DELETE,
                "/api/products/**",
                "/api/categories/**")
             .hasRole("ADMIN")

        // Everything else requires authentication
          .anyRequest().authenticated())
         
            .addFilterBefore(jwtAuthenticationFilter,
                    UsernamePasswordAuthenticationFilter.class);

    return http.build();

    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }

}