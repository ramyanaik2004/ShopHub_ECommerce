package com.shophub.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

 // Login Page
    @GetMapping("/login")
    public String login() {

        return "login";
    }
 // Wishlist Page
    @GetMapping("/wishlist")
    public String wishlist() {

        return "wishlist";
    }
 // Signup Page
    @GetMapping("/signup")
    public String signup() {

        return "signup";
    }
    @GetMapping("/products")
    public String products() {
        return "products";
    }

    @GetMapping("/cart")
    public String cart() {
        return "cart";
    }

    @GetMapping("/checkout")
    public String checkout() {
        return "checkout";
    }
}