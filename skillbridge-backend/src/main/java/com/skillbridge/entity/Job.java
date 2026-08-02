//package com.skillbridge.entity;
//
//public class Job {
//}
package com.skillbridge.entity;

import com.skillbridge.enums.JobStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "jobs")
public class Job {

    @Id
    private String id;

    private String title;

    private String description;

    private Double budget;

    private List<String> requiredSkills;

    private LocalDate deadline;

    private String clientEmail;

    private JobStatus status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}