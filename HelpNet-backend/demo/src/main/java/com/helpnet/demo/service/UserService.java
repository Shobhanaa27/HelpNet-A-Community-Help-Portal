package com.helpnet.demo.service;

import com.helpnet.demo.model.User;
import com.helpnet.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public Optional<User> login(String username, String password) {
        Optional<User> user = userRepository.findByUsername(username);
        return user.filter(u -> u.getPassword().equals(password));
    }

    // Add a new user with the next available ID
    public User addUser(User user) {
        Long maxId = userRepository.findMaxId(); // Get the current maximum ID
        user.setId(Long.valueOf(maxId + 1)); // Set ID to max + 1 with explicit Long conversion
        return userRepository.save(user);
    }


    // Method to find a user by ID
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }


   public boolean deleteUser(Long id, User requester) {
    if (requester.isAdmin()) {
        userRepository.deleteById(id);
        // Database cascade delete will handle associated requests deletion.
        return true;
    }
    return false;
}


    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
