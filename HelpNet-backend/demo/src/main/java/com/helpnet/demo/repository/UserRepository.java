package com.helpnet.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.helpnet.demo.model.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    @Query("SELECT COALESCE(MAX(u.id), 0) FROM User u")
    Long findMaxId(); // Method to get the current maximum ID

    
    Optional<User> findByUsername(String username);
}
