package com.example.demo.daos;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.example.demo.services.Emailser;

@Service
public class EmailSendDao implements Emailser{
	
	@Autowired
	private JavaMailSender mailsender;

	@Value("${spring.mail.username}")
	private String sender;

	@Override
	public void sendEmail(String username, String s, String otp) {
		SimpleMailMessage mailmsg= new SimpleMailMessage();
		mailmsg.setFrom(sender);
		mailmsg.setTo(username);
		mailmsg.setSubject(s);
		mailmsg.setText(otp);
		mailsender.send(mailmsg);
		
	}
	
}
