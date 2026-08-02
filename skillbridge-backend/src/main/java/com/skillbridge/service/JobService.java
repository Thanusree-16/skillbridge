//package com.skillbridge.service;
//
//public class JobService {
//}
package com.skillbridge.service;

import com.skillbridge.dto.JobRequest;
import com.skillbridge.dto.JobResponse;

import java.util.List;

public interface JobService {

    JobResponse createJob(JobRequest request,String email);

    List<JobResponse> getAllJobs();

    List<JobResponse> getClientJobs(String email);

}