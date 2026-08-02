//package com.skillbridge.repository;
//
//public class ApplicationRepository {
//}
package com.skillbridge.repository;

import com.skillbridge.entity.Application;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ApplicationRepository extends MongoRepository<Application, String> {

    List<Application> findByJobId(String jobId);

    List<Application> findByFreelancerId(String freelancerId);

}