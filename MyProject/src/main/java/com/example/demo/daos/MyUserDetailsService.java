package com.example.demo.daos;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.entitys.User;
import com.example.demo.entitys.UserPrincipal;
import com.example.demo.repos.Userrepo;

@Service
public class MyUserDetailsService implements UserDetailsService{

	@Autowired
	private Userrepo urepo;
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		
		User user=urepo.findByUsername(username);
		if(user==null) {
			System.out.println(user);
			throw new UsernameNotFoundException("User Not Found");
		}
		return new UserPrincipal(user);
	}

}
