package com.velocitygrid.registration.repository;

import com.velocitygrid.registration.model.ShopOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<ShopOrder, Long> {
    List<ShopOrder> findByUserEmail(String userEmail);
}
