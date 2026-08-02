//package com.skillbridge.dto;
//
//public class JobRequest {
//}
package com.skillbridge.dto;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class JobRequest {

    private String title;

    private String description;

    private Double budget;

    private List<String> requiredSkills;

    private LocalDate deadline;
}