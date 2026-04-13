package com.example.demo.daos;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.example.demo.entitys.OtpRequest;
import com.example.demo.entitys.User;
import com.example.demo.repos.Userrepo;
import com.example.demo.services.Userser;

@Service
public class UserDao implements Userser {

	@Autowired
	Userrepo urepo;
	
	@Autowired
	private JwtService jwtservice;
	
	@Autowired
	AuthenticationManager authman;
	
	@Override
	public void saveUs(User user) {
		// TODO Auto-generated method stub
		System.out.println("Saving User to DB"+user.getUsername());
		User savedUser=urepo.save(user);
		System.out.println("Saved User ID: " + savedUser.getId());	
	}

	@Override
	public User findUser(String username) {
		User u=urepo.findByUsername(username);
		return u;
	}

	@Override
	public void verifyOtp(OtpRequest request) {
		User user=urepo.findByUsername(request.getUsername());
		
		System.out.println(user);
		
		if(!user.getOtp().equals(request.getOtp())) {
			throw new RuntimeException("Invalid Otp");
		}
		if(user.getOtpExpriry().isBefore(LocalDateTime.now())) {
			throw new RuntimeException("OTP Expired");
		}
		
		user.setVerified(true);
		user.setOtp(user.getOtp());
		urepo.save(user);

	}

	@Override
	public String verify(User u) {
		
		Authentication authenticate = authman.authenticate(new UsernamePasswordAuthenticationToken(
				u.getUsername(),u.getPassword()));
		
		if(authenticate.isAuthenticated()) {
			return jwtservice.generateToken(u.getUsername(), u.getRole());
		}
		
		return "Fail";
	}

	@Override
	public String getToken1(User u) {
		// TODO Auto-generated method stub
		return jwtservice.generateToken(u.getUsername(), u.getRole());
	}

}
