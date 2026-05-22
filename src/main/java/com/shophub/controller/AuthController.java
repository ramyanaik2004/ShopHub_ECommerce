package com.shophub.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shophub.entity.User;
import com.shophub.repository.UserRepository;

@RestController
@RequestMapping("/auth")

public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // ================= SIGNUP =================

    @PostMapping("/signup")

    public String signup(@RequestBody User user) {

        User existingUser =
            userRepository.findByEmail(
                user.getEmail()
            );

        if(existingUser != null){

            return "User already exists";
        }

        user.setLoginCount(0);

        userRepository.save(user);

        return "Signup Successful";
    }

    // ================= LOGIN =================

    @PostMapping("/login")

    public String login(@RequestBody User loginUser) {

        User user =
            userRepository.findByEmail(
                loginUser.getEmail()
            );

        if(user == null){

            return "User doesn't exist";
        }

        if(user.getPassword()
               .equals(loginUser.getPassword())){

            // Increase login count
            user.setLoginCount(
                user.getLoginCount() + 1
            );

            userRepository.save(user);

            return "Login Successful";

        } else {

            return "Invalid Password";
        }
    }
}