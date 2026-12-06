package com.helpnet.demo.repository;


import com.helpnet.demo.model.Request;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;




public interface RequestRepository extends JpaRepository<Request, Long> {
    List<Request> findAllByOrderByIdDesc(); // Fetch all requests in new-to-old order

     @Query("SELECT COALESCE(MAX(r.id), 0) FROM Request r")
    Long findMaxId(); // Method to get the current maximum ID

    List<Request> findByPostedBy(String postedBy); // Find requests by username in 'posted_by' columnpo

}
