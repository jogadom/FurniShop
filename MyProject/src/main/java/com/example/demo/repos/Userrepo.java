package com.example.demo.repos;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entitys.User;

@Repository
public interface Userrepo extends JpaRepository<User,Integer> {

	User findByUsername(String username);

}
