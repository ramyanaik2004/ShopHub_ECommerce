package com.shophub.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shophub.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByCategory(String category);

    List<Product> findByTitleContainingIgnoreCase(String keyword);
}