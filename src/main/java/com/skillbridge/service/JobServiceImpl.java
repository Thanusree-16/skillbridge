//package com.skillbridge.service;
//
//public class JobServiceImpl {
//}
package com.skillbridge.service;

import com.skillbridge.dto.JobRequest;
import com.skillbridge.dto.JobResponse;
import com.skillbridge.entity.Job;
import com.skillbridge.enums.JobStatus;
import com.skillbridge.repository.JobRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {


    private final JobRepository jobRepository;


    @Override
    public JobResponse createJob(JobRequest request, String email) {


        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .budget(request.getBudget())
                .requiredSkills(request.getRequiredSkills())
                .deadline(request.getDeadline())
                .clientEmail(email)
                .status(JobStatus.OPEN)
                .build();


        Job savedJob = jobRepository.save(job);


        return convertToResponse(savedJob);
    }



    @Override
    public List<JobResponse> getAllJobs() {

        return jobRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }



    @Override
    public List<JobResponse> getClientJobs(String email) {

        return jobRepository.findByClientEmail(email)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }



    private JobResponse convertToResponse(Job job){

        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .budget(job.getBudget())
                .requiredSkills(job.getRequiredSkills())
                .deadline(job.getDeadline())
                .clientEmail(job.getClientEmail())
                .status(job.getStatus())
                .build();

    }

}