package com.example.demo.services;

import com.example.demo.entitys.OtpRequest;
import com.example.demo.entitys.User;

public interface Userser {

	User findUser(String username);

	void saveUs(User user);

	void verifyOtp(OtpRequest request);

	String verify(User u);

	String getToken1(User u);

	

}
