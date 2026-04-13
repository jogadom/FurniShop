package com.example.demo.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entitys.Cart;

@Repository
public interface Cartrepo extends JpaRepository<Cart,Integer>{

	Cart findByUserIdAndProduct_Id(Integer uid, Integer pid);

	List<Cart> findAllByUser_Id(Integer id);

	void deleteByUser_Id(Integer userId);

}
