package com.helpnet.demo.service;


import com.helpnet.demo.model.Request;
import com.helpnet.demo.model.User;
import com.helpnet.demo.repository.RequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RequestService {

    @Autowired
    private RequestRepository requestRepository;

    // Fetch all requests in new-to-old order
    public List<Request> getAllRequests() {
        return requestRepository.findAllByOrderByIdDesc();
    }

   // Add a new request with the next available ID
   public Request addRequest(Request request) {
    Long maxId = requestRepository.findMaxId(); // Get the current maximum ID
    request.setId(maxId + 1); // Set ID to max + 1
    return requestRepository.save(request);
}

public Request save(Request request) {
    // Additional logic can be added here if necessary
    return requestRepository.save(request);
}



    // Update an existing request
    public Optional<Request> updateRequest(Long id, Request newRequestData, User requester) {
        return requestRepository.findById(id).map(existingRequest -> {
            // Allow update if requester is admin or original creator
            if (requester.isAdmin() || existingRequest.getContactInformation().equals(requester.getUsername())) {
                existingRequest.setRequestType(newRequestData.getRequestType());
                existingRequest.setEmergency(newRequestData.getEmergency());
                existingRequest.setTitle(newRequestData.getTitle());
                existingRequest.setDescription(newRequestData.getDescription());
                existingRequest.setLocation(newRequestData.getLocation());
                return requestRepository.save(existingRequest);
            }
            return null;
        });
    }

    // Delete an existing request
    public boolean deleteRequest(Long id, User requester) {
        return requestRepository.findById(id).map(request -> {
            // Allow deletion if requester is admin or original creator
            if (requester.isAdmin() || request.getContactInformation().equals(requester.getUsername())) {
                requestRepository.delete(request);
                return true;
            }
            return false;
        }).orElse(false);
    }

    public List<Request> getRequestsByUser(String username) {
        return requestRepository.findByPostedBy(username);
    }
}
