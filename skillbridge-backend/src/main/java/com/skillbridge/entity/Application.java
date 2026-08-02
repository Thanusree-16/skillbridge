//package com.skillbridge.entity;
//
//public class Application {
//}
package com.skillbridge.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Data
@Document(collection = "applications")
public class Application {

    @Id
    private String id;

    private String jobId;

    private String freelancerId;

    private String message;

    private String status;

    private LocalDate appliedDate;
}