package com.example.demo.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;

import com.example.demo.entitys.Product;

@Service
public interface ProductRepo extends JpaRepository<Product,Integer> {

	Iterable<Product> findByAvailTrue();

	List<Product> findByTitleContainingIgnoreCaseAndAvailTrue(String keyword);

	List<Product> findByCategoryAndAvailTrue(String category);

}
