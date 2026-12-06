package com.helpnet.demo.controller;



import com.helpnet.demo.model.Request;
import com.helpnet.demo.model.User;
import com.helpnet.demo.service.RequestService;
import com.helpnet.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002", "http://localhost:3003"})
@RequestMapping("/api/requests")
public class RequestController {

    @Autowired
    private RequestService requestService;

    @Autowired
    private UserService userService;

    // Fetch all requests in new-to-old order
    @GetMapping("/all")
    public List<Request> getAllRequests() {
        return requestService.getAllRequests();
    }


    @PostMapping("/add")
public ResponseEntity<?> addRequest(@RequestBody Request request) {
    // Validate required fields
    if (request.getContactInformation() == null || request.getContactInformation().isEmpty()) {
        return ResponseEntity.badRequest().body("Contact information is required.");
    }

    // Logic to save the request
    Request savedRequest = requestService.save(request); // Make sure this returns the saved request
    return ResponseEntity.status(HttpStatus.CREATED).body(savedRequest); // Return the saved request
}


    // Update an existing request
    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateRequest(@PathVariable Long id, @RequestBody Request newRequestData, @RequestParam Long requesterId) {
        Optional<User> requester = userService.findById(requesterId);
        if (requester.isPresent()) {
            Optional<Request> updatedRequest = requestService.updateRequest(id, newRequestData, requester.get());
            if (updatedRequest.isPresent()) {
                return ResponseEntity.ok("Request updated successfully");
            } else {
                return ResponseEntity.status(403).body("You do not have permission to update this request");
            }
        }
        return ResponseEntity.status(404).body("Requester not found");
    }

    // Delete an existing request
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteRequest(@PathVariable Long id, @RequestParam Long requesterId) {
        Optional<User> requester = userService.findById(requesterId);
        if (requester.isPresent()) {
            boolean deleted = requestService.deleteRequest(id, requester.get());
            if (deleted) {
                return ResponseEntity.ok("Request deleted successfully");
            } else {
                return ResponseEntity.status(403).body("You do not have permission to delete this request");
            }
        }
        return ResponseEntity.status(404).body("Requester not found");
    }

    // Add endpoint to get requests by username
@GetMapping("/user/{username}")
public ResponseEntity<List<Request>> getRequestsByUser(@PathVariable String username) {
    List<Request> requests = requestService.getRequestsByUser(username);
    return requests.isEmpty() 
           ? ResponseEntity.noContent().build() 
           : ResponseEntity.ok(requests);
}
}

