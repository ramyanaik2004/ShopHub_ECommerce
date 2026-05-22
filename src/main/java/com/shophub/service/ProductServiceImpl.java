package com.shophub.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.shophub.entity.Product;
import com.shophub.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository repository;

    @Override
    public List<Product> getAllProducts() {
        return repository.findAll();
    }

    @Override
    public Product getProductById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Product saveProduct(Product product) {
        return repository.save(product);
    }

    @Override
    public Product updateProduct(Long id, Product product) {

        Product existing = repository.findById(id).orElse(null);

        if (existing != null) {

            existing.setTitle(product.getTitle());
            existing.setCategory(product.getCategory());
            existing.setPrice(product.getPrice());
            existing.setDiscount(product.getDiscount());
            existing.setRating(product.getRating());
            existing.setImageUrl(product.getImageUrl());
            existing.setDescription(product.getDescription());

            return repository.save(existing);
        }

        return null;
    }

    @Override
    public void deleteProduct(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Product> searchProducts(String keyword) {
        return repository.findByTitleContainingIgnoreCase(keyword);
    }

    @Override
    public List<Product> getProductsByCategory(String category) {
        return repository.findByCategory(category);
    }
}