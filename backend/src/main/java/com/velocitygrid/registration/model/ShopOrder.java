package com.velocitygrid.registration.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "shop_orders")
@Data
public class ShopOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userEmail;
    private String itemsDescription;
    private Double totalPrice;
    private LocalDateTime orderDate;

    public ShopOrder() {
        this.orderDate = LocalDateTime.now();
    }

    public ShopOrder(String userEmail, String itemsDescription, Double totalPrice) {
        this.userEmail = userEmail;
        this.itemsDescription = itemsDescription;
        this.totalPrice = totalPrice;
        this.orderDate = LocalDateTime.now();
    }
}
