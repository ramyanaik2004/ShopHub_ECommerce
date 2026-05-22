package com.shophub.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shophub.entity.User;

public interface UserRepository
       extends JpaRepository<User, Long> {

    User findByEmail(String email);
}