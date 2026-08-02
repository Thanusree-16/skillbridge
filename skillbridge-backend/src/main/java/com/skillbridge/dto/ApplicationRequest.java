package com.skillbridge.dto;

import lombok.Data;

@Data
public class ApplicationRequest {

    private String jobId;

    private String freelancerId;

    private String message;
}