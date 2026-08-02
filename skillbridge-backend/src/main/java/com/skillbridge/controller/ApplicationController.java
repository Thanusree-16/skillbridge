//package com.skillbridge.controller;
//
//public class ApplicationController {
//}
package com.skillbridge.controller;

import com.skillbridge.dto.ApplicationRequest;
import com.skillbridge.dto.ApplicationResponse;
import com.skillbridge.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@CrossOrigin("*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }


    @PostMapping
    public ApplicationResponse applyJob(
            @RequestBody ApplicationRequest request) {

        return applicationService.applyJob(request);
    }


    @GetMapping("/job/{jobId}")
    public List<ApplicationResponse> getApplicationsByJob(
            @PathVariable String jobId) {

        return applicationService.getApplicationsByJobId(jobId);
    }


    @GetMapping("/student/{freelancerId}")
    public List<ApplicationResponse> getApplicationsByStudent(
            @PathVariable String freelancerId) {

        return applicationService.getApplicationsByFreelancerId(freelancerId);
    }
}