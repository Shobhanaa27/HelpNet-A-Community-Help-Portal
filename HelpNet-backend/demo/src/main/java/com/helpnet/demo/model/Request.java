package com.helpnet.demo.model;


import jakarta.persistence.*;

@Entity
@Table(name = "requests")
public class Request {

    @Id
    
    @GeneratedValue(strategy = GenerationType.IDENTITY) // This line enables auto-increment
    private Long id;

    @Column(nullable = false)
    private String requestType; // "Medical" or "Financial"

    @Column(nullable = false)
    private String emergency; // "Yes" or "No"

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(nullable = false)
    private String contactInformation;

    @Column(nullable = false)
    private String location;

    private String postedBy;

    public String getPostedBy() {
        return postedBy;
    }

    public void setPostedBy(String postedBy) {
        this.postedBy = postedBy;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRequestType() {
        return requestType;
    }

    public void setRequestType(String requestType) {
        this.requestType = requestType;
    }

    public String getEmergency() {
        return emergency;
    }

    public void setEmergency(String emergency) {
        this.emergency = emergency;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getContactInformation() {
        return contactInformation;
    }

    public void setContactInformation(String contactInformation) {
        this.contactInformation = contactInformation;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    // Constructors, Getters, Setters
}

