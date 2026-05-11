package com.fashionhub.ecommerce.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(HttpSession session) {

        Object user = session.getAttribute("loggedInUser");

        if (user == null) {
            return "redirect:/login";
        }

        return "index";
    }

    
    @GetMapping("/index")
    public String index(HttpSession session) {

        Object user = session.getAttribute("loggedInUser");

        if (user == null) {
            return "redirect:/login";
        }

        return "index";
    }
}