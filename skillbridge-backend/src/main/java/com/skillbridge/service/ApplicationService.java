//package com.skillbridge.service;
//
//public class ApplicationService {
//}
package com.skillbridge.service;

import com.skillbridge.dto.ApplicationRequest;
import com.skillbridge.dto.ApplicationResponse;
import com.skillbridge.entity.Application;
import com.skillbridge.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }


    public ApplicationResponse applyJob(ApplicationRequest request) {

        Application application = new Application();

        application.setJobId(request.getJobId());
        application.setFreelancerId(request.getFreelancerId());
        application.setMessage(request.getMessage());
        application.setStatus("PENDING");
        application.setAppliedDate(LocalDate.now());

        Application savedApplication = applicationRepository.save(application);

        return mapToResponse(savedApplication);
    }


    public List<ApplicationResponse> getApplicationsByJobId(String jobId) {

        return applicationRepository.findByJobId(jobId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    public List<ApplicationResponse> getApplicationsByFreelancerId(String freelancerId) {

        return applicationRepository.findByFreelancerId(freelancerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    private ApplicationResponse mapToResponse(Application application) {

        ApplicationResponse response = new ApplicationResponse();

        response.setId(application.getId());
        response.setJobId(application.getJobId());
        response.setFreelancerId(application.getFreelancerId());
        response.setMessage(application.getMessage());
        response.setStatus(application.getStatus());
        response.setAppliedDate(application.getAppliedDate());

        return response;
    }
}