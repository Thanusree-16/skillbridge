//package com.skillbridge.dto;
//
//public class LoginResponse {
//}
package com.skillbridge.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {

    private String token;
    private String message;

}
