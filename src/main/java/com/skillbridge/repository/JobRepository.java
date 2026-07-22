//package com.skillbridge.repository;
//import com.skillbridge.entity.Job;
//import org.springframework.data.mongodb.repository.MongoRepository;
//public class JobRepository {
//}
package com.skillbridge.repository;

import com.skillbridge.entity.Job;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface JobRepository extends MongoRepository<Job,String> {

    List<Job> findByClientEmail(String email);

}