package com.fashionhub.ecommerce.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;

import org.json.JSONObject;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin("*")
public class PaymentController {

	@Value("${razorpay.key.id}")
	private String razorpayKey;

	@Value("${razorpay.key.secret}")
	private String razorpaySecret;

	@PostMapping("/create-order")
	public String createOrder(@RequestParam int amount) {

		try {

			RazorpayClient razorpay = new RazorpayClient(razorpayKey, razorpaySecret);

			JSONObject orderRequest = new JSONObject();

			orderRequest.put("amount", amount * 100);

			orderRequest.put("currency", "INR");

			orderRequest.put("receipt", "txn_123456");

			Order order = razorpay.orders.create(orderRequest);

			return order.toString();

		} catch (Exception e) {

			e.printStackTrace();

			return "FAILED";
		}
	}
}
