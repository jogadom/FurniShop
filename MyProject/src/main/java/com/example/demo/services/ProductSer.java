package com.example.demo.services;

import java.util.List;

import com.example.demo.entitys.Cart;
import com.example.demo.entitys.Product;

public interface ProductSer {

	String saveProduct(Product p);

	Iterable<Product> getAll();

	Product editP(Integer id, Product p);

	void deleteP(Integer id);

	Product getByid(Integer id);

	void addCart(Integer uid, Integer pid);

	List<Cart> getAllc(Integer id);

	void deleteItemId(Integer id);

	void deleteCart(Integer userId);

	Iterable<Product> getP();

	List<Product> searchByTitle(String keyword);

	List<Product> findByCatAvail(String category);

	void updateQty(Integer cartId, Integer qty);

}
