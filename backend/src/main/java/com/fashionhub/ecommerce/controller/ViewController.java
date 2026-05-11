package com.fashionhub.ecommerce.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class ViewController {

    // VIEW PRODUCT PAGE
    @GetMapping("/view/{id}")
    public String viewProduct(
            @PathVariable Long id,
            HttpSession session,
            Model model
    ) {

        Object user = session.getAttribute("loggedInUser");

        if (user == null) {
            return "redirect:/login";
        }

        model.addAttribute("productId", id);

        return "view"; // view.html must exist in templates
    }

    
    @GetMapping("/back-home")
    public String backHome(HttpSession session) {

        Object user = session.getAttribute("loggedInUser");

        if (user == null) {
            return "redirect:/login";
        }

        return "redirect:/";
    }
}