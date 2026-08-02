//package com.skillbridge.dto;
//
//public class ProfileResponse {
//}
package com.skillbridge.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProfileResponse {

    private String id;

    private String userId;

    private String bio;

    private List<String> skills;

    private String experience;

    private String portfolioLink;

    private Double hourlyRate;
}