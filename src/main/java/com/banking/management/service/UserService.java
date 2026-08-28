package com.banking.management.service;

import com.banking.management.model.User;
import com.banking.management.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;


    public UserService(
            UserRepository userRepository
    ) {
        this.userRepository = userRepository;
    }


    // ============================================
    // GET USER BY ID
    // ============================================

    public User getUserById(
            int userId
    ) {

        return userRepository
                .findById(userId)
                .orElse(null);
    }


    // ============================================
    // GET USER BY USERNAME
    // ============================================

    public User getUserByUsername(
            String username
    ) {

        return userRepository
                .findByUsername(username)
                .orElse(null);
    }


    // ============================================
    // GET ALL USERS
    // ============================================

    public List<User> getAllUsers() {

        return userRepository.findAll();
    }


    // ============================================
    // CREATE USER
    // ============================================

    public User createUser(
            User user
    ) {

        if (
                userRepository
                        .findByUsername(
                                user.getUsername()
                        )
                        .isPresent()
        ) {

            throw new RuntimeException(
                    "Username already exists"
            );
        }


        return userRepository.save(
                user
        );
    }
}