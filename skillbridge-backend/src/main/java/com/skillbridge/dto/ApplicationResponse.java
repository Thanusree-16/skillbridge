//package com.skillbridge.dto;
//
//public class ApplicationResponse {
//}
package com.skillbridge.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class ApplicationResponse {

    private String id;

    private String jobId;

    private String freelancerId;

    private String message;

    private String status;

    private LocalDate appliedDate;
}