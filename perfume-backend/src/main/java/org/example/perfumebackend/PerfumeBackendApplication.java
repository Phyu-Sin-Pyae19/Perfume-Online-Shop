package org.example.perfumebackend;

import lombok.RequiredArgsConstructor;
import org.example.perfumebackend.dao.RoleDao;
import org.example.perfumebackend.dao.UserDao;
import org.example.perfumebackend.security.Role;
import org.example.perfumebackend.security.User;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@SpringBootApplication
@RequiredArgsConstructor
public class PerfumeBackendApplication {
    private final UserDao userDao;
    private final RoleDao roleDao;
    private final PasswordEncoder passwordEncoder;


    public static void main(String[] args) {
        SpringApplication.run(PerfumeBackendApplication.class, args);
    }

    @Bean @Transactional @Profile("dev")
    public ApplicationRunner runner(RoleDao roleDao) {
        return args -> {
            if (roleDao.findByRoleName("ROLE_ADMIN").isEmpty()) {
                roleDao.save(new Role(null, "ROLE_ADMIN"));
            }

            if (roleDao.findByRoleName("ROLE_USER").isEmpty()) {
                roleDao.save(new Role(null, "ROLE_USER"));
            }
        };
    }

}
