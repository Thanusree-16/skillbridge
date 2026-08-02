//package com.skillbridge.repository;
//
//public Interface UserRepository {
//}
package com.skillbridge.repository;

import com.skillbridge.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}