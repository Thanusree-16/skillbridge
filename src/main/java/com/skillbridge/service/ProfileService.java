//package com.skillbridge.service;
//
//public class ProfileService {
//}
package com.skillbridge.service;

import com.skillbridge.dto.ProfileRequest;
import com.skillbridge.dto.ProfileResponse;
import com.skillbridge.entity.Profile;
import com.skillbridge.repository.ProfileRepository;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }


    public ProfileResponse createProfile(ProfileRequest request) {

        Profile profile = new Profile();

        profile.setUserId(request.getUserId());
        profile.setBio(request.getBio());
        profile.setSkills(request.getSkills());
        profile.setExperience(request.getExperience());
        profile.setPortfolioLink(request.getPortfolioLink());
        profile.setHourlyRate(request.getHourlyRate());

        Profile savedProfile = profileRepository.save(profile);

        return mapToResponse(savedProfile);
    }


    public ProfileResponse getProfileByUserId(String userId) {

        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return mapToResponse(profile);
    }


    private ProfileResponse mapToResponse(Profile profile) {

        ProfileResponse response = new ProfileResponse();

        response.setId(profile.getId());
        response.setUserId(profile.getUserId());
        response.setBio(profile.getBio());
        response.setSkills(profile.getSkills());
        response.setExperience(profile.getExperience());
        response.setPortfolioLink(profile.getPortfolioLink());
        response.setHourlyRate(profile.getHourlyRate());

        return response;
    }
}
