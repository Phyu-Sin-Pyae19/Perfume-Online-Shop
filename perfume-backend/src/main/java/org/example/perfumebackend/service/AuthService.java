package org.example.perfumebackend.service;

import lombok.RequiredArgsConstructor;
import org.example.perfumebackend.dao.RoleDao;
import org.example.perfumebackend.dao.UserDao;
import org.example.perfumebackend.security.Role;
import org.example.perfumebackend.security.User;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserDao userDao;
    private final RoleDao roleDao;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

//    public String login(String username, String password) {
//        var auth = new UsernamePasswordAuthenticationToken(username, password);
//        Authentication authentication = authenticationManager.authenticate(auth);
//        SecurityContextHolder.getContext().setAuthentication(authentication);
//        return authentication.getAuthorities().stream()
//                .map(GrantedAuthority::getAuthority)
//                .findAny().orElse("ROLE_USER");
//    }

    public String login(String username, String password) {
        String roleName = password.equals("admin") ? "ROLE_ADMIN" : "ROLE_USER";

        Role role = roleDao.findByRoleName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        User user = userDao.findByUsername(username).orElseGet(() -> {
            User newUser = new User();
            newUser.setUsername(username);
            newUser.setPassword(passwordEncoder.encode(password));
            newUser.getRoles().add(role);
            return userDao.save(newUser);
        });

        // login process
        var auth = new UsernamePasswordAuthenticationToken(username, password);
        Authentication authentication = authenticationManager.authenticate(auth);
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // return user role
        return authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .findAny()
                .orElse("ROLE_USER");
    }

//    public String register(String username, String password) {
//            User newUser = new User();
//            newUser.setUsername(username);
//            newUser.setPassword(passwordEncoder.encode(password));
//            userDao.save(newUser);
//
//            Role role = new Role();
//            role.setRoleName("ROLE_USER");
//            roleDao.save(role);
//
//            return "User registered successfully";
//
//    }

}


