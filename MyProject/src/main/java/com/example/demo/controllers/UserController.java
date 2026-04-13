package com.example.demo.controllers;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entitys.OtpRequest;
import com.example.demo.entitys.OtpUtil;
import com.example.demo.entitys.Role;
import com.example.demo.entitys.User;
import com.example.demo.helpers.HelperC;
import com.example.demo.services.Emailser;
import com.example.demo.services.Userser;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/user")
public class UserController {
	BCryptPasswordEncoder encoder=new BCryptPasswordEncoder();
	
	@Autowired
	private Userser seru;
	
	@Autowired
	private Emailser ser;
	
	@PostMapping("/saveu")
	public ResponseEntity<?> saveUser(@RequestBody User u){
		User user = seru.findUser(u.getUsername());
		System.out.println(user);
		
		String otp=OtpUtil.generateOtp();
		u.setOtp(otp);
		u.setOtpExpriry(LocalDateTime.now().plusMinutes(5));
		u.setVerified(false);
		
		if(user!=null) {
			if(user.isVerified()) {
				return
						ResponseEntity
						.status(HttpStatus.BAD_REQUEST)
						.body(Map.of("message","Email Already Exists"));
			}
			
			user.setOtp(otp);
			user.setOtpExpriry(LocalDateTime.now().plusMinutes(20));
			seru.saveUs(user);
			u=user;
		}
		else {
			u.setPassword(encoder.encode(u.getPassword()));
			if(u.getRole()==null) {
				u.setRole(Role.USER);
			}
			seru.saveUs(u);
		}
		
		String s="Email Verification";
		ser.sendEmail(u.getUsername(),s,u.getOtp());
		
		HelperC h=new HelperC();
		h.setData(u);
		h.setMessage("User Register Successfully");
		return new ResponseEntity<>(h,HttpStatus.OK);
	}
	
	@PostMapping("/verify-otp")
	public ResponseEntity<?> verifyOtp(@RequestBody OtpRequest request){
		System.out.println(request.getOtp());
		System.out.println(request.getUsername());
		seru.verifyOtp(request);
		
		return ResponseEntity.ok("Account verified successfully");
	}
	
	@PostMapping("/login")
	public ResponseEntity<Map<String,Object>> userlogin(@RequestBody User u){
		String result = seru.verify(u);
		
		User us=seru.findUser(u.getUsername());
		
		return ResponseEntity.ok(
				Map.of(
						"jwt",result,
						"message","Login Successful",
						"user",us));
	}
	
//	@GetMapping("/gettoken")
//	public String getTok(@RequestBody User u) {
//		String t=seru.getToken1(u);
//		return t;
//	}
	@GetMapping("/gettoken")
	public String getTok() {
	    return "Token valid";
	}
	@GetMapping("/logout")
	public ResponseEntity<String> logout(HttpServletRequest request){
		
		request.getSession().invalidate();
		return ResponseEntity.ok("Logged Out");
	}

}
