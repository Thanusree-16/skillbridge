//package com.skillbridge.repository;
//
//public class ProfileRepository {
//}
package com.skillbridge.repository;

import com.skillbridge.entity.Profile;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ProfileRepository extends MongoRepository<Profile, String> {

    Optional<Profile> findByUserId(String userId);

}