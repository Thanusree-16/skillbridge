//package com.skillbridge.controller;
//
//public class ProfileController {
//}
package com.skillbridge.controller;

import com.skillbridge.dto.ProfileRequest;
import com.skillbridge.dto.ProfileResponse;
import com.skillbridge.service.ProfileService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/profiles")
@CrossOrigin("*")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }


    @PostMapping
    public ProfileResponse createProfile(@RequestBody ProfileRequest request) {
        return profileService.createProfile(request);
    }


    @GetMapping("/{userId}")
    public ProfileResponse getProfile(@PathVariable String userId) {
        return profileService.getProfileByUserId(userId);
    }
}
