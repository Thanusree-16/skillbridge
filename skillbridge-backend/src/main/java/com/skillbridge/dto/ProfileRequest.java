//package com.skillbridge.dto;
//
//public class ProfileRequest {
//}
package com.skillbridge.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProfileRequest {

    private String userId;

    private String bio;

    private List<String> skills;

    private String experience;

    private String portfolioLink;

    private Double hourlyRate;
}