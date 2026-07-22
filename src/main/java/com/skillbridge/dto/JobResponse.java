//package com.skillbridge.dto;
//
//public class JobResponse {
//}
package com.skillbridge.dto;

import com.skillbridge.enums.JobStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobResponse {

    private String id;

    private String title;

    private String description;

    private Double budget;

    private List<String> requiredSkills;

    private LocalDate deadline;

    private String clientEmail;

    private JobStatus status;
}
