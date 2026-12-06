package com.helpnet.demo.controller;


import com.helpnet.demo.model.User;
import com.helpnet.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002", "http://localhost:3003"})
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

   @PostMapping("/login")
public ResponseEntity<User> login(@RequestParam String username, @RequestParam String password) {
    Optional<User> userOptional = userService.login(username, password);
    if (userOptional.isPresent()) {
        User loggedInUser = userOptional.get();
        return ResponseEntity.ok(loggedInUser); // Return the full User object
    }
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(null);
}



    @PostMapping("/add")
    public User addUser(@RequestBody User user) {
        return userService.addUser(user);
    }

    @DeleteMapping("/delete/{id}")
public ResponseEntity<String> deleteUser(@PathVariable Long id, @RequestParam Long requesterId) {
    Optional<User> requester = userService.findById(requesterId);
    if (requester.isPresent() && requester.get().isAdmin()) {
        boolean deleted = userService.deleteUser(id, requester.get());
        if (deleted) {
            return ResponseEntity.ok("User and their requests deleted successfully");
        } else {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("You do not have permission to delete this user");
        }
    }
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid admin credentials");
}



    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
}
