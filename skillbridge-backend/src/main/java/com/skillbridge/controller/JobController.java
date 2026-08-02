//package com.skillbridge.controller;
//
//public class JobController {
//}
package com.skillbridge.controller;

import com.skillbridge.dto.JobRequest;
import com.skillbridge.dto.JobResponse;
import com.skillbridge.service.JobService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@CrossOrigin("*")
public class JobController {


    private final JobService jobService;


    @PostMapping
    public JobResponse createJob(
            @RequestBody JobRequest request,
            @RequestParam String email
    ){

        return jobService.createJob(request,email);

    }


    @GetMapping
    public List<JobResponse> getAllJobs(){

        return jobService.getAllJobs();

    }


    @GetMapping("/client")
    public List<JobResponse> getClientJobs(
            @RequestParam String email
    ){

        return jobService.getClientJobs(email);

    }

}
