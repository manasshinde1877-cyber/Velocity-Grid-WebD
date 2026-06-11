package com.velocitygrid.registration.controller;

import com.velocitygrid.registration.model.ShopOrder;
import com.velocitygrid.registration.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/checkout")
    public ShopOrder checkout(@RequestBody ShopOrder order) {
        return orderRepository.save(order);
    }

    @GetMapping("/user/{email}")
    public List<ShopOrder> getOrdersByUser(@PathVariable String email) {
        return orderRepository.findByUserEmail(email);
    }
}
