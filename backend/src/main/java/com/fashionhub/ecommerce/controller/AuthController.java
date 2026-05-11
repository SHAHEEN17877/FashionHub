package com.fashionhub.ecommerce.controller;

import com.fashionhub.ecommerce.model.User;
import com.fashionhub.ecommerce.service.UserService;

import jakarta.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class AuthController {

	private final UserService userService;

	public AuthController(UserService userService) {
		this.userService = userService;
	}

	@GetMapping("/login")
	public String loginPage() {
		return "login";
	}

	@GetMapping("/signup")
	public String signupPage() {
		return "signup";
	}

	@PostMapping("/signup")
	public String signup(@ModelAttribute User user) {

		userService.registerUser(user);

		return "redirect:/login";
	}

	@PostMapping("/login")
	public String login(@RequestParam String email, @RequestParam String password, HttpSession session, Model model) {

		User user = userService.loginUser(email, password);

		if (user != null) {

			session.setAttribute("loggedInUser", user);

			return "redirect:/";
		}

		model.addAttribute("error", "INVALID EMAIL OR PASSWORD");

		return "login";
	}

	@GetMapping("/logout")
	public String logout(HttpSession session) {

		session.invalidate();

		return "redirect:/login";
	}
}