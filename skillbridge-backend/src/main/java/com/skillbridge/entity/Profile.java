//package com.skillbridge.entity;
//
//public class Profile {
//}
package com.skillbridge.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@Document(collection = "profiles")
public class Profile {

    @Id
    private String id;

    private String userId;

    private String bio;

    private List<String> skills;

    private String experience;

    private String portfolioLink;

    private Double hourlyRate;
}