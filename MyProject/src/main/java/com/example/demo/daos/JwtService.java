//package com.example.demo.daos;
//
//import java.security.NoSuchAlgorithmException;
//import java.util.Base64;
//import java.util.Date;
//import java.util.HashMap;
//import java.util.Map;
//import java.util.function.Function;
//
//import javax.crypto.KeyGenerator;
//import javax.crypto.SecretKey;
//
//import org.springframework.security.core.userdetails.UserDetails;
//import org.springframework.stereotype.Service;
//
//import com.example.demo.entitys.Role;
//
//import io.jsonwebtoken.Claims;
//import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.io.Decoders;
//import io.jsonwebtoken.security.Keys;
//
//@Service
//public class JwtService {
//	
//String secretekey;
//	
//	public JwtService() {
//		
//		try {
//			KeyGenerator skey = KeyGenerator.getInstance("HmacSHA256");
//			SecretKey sskey=skey.generateKey();
//			secretekey =Base64.getEncoder().encodeToString(sskey.getEncoded());
//		} catch (NoSuchAlgorithmException e) {
//			// TODO Auto-generated catch block
//			e.printStackTrace();
//		}
//	}
//	public String generateToken(String username,Role role) {
//		Map<String,Object> claim = new HashMap<>();
//		claim.put("role", role);
//		return Jwts.builder()
//				.claims()
//				.add(claim)
//				.subject(username)
//				.issuedAt(new Date(System.currentTimeMillis()))
//				.expiration(new Date(System.currentTimeMillis()+1000*60*60*24))
//				.and()
//				.signWith(getKey())
//				.compact();
//	}
//
//	private SecretKey getKey() {
//		// TODO Auto-generated method stub
//		byte[] keyBytes =Decoders.BASE64.decode(secretekey);
//		return Keys.hmacShaKeyFor(keyBytes);
//	}
//	
//	public String extractUsername(String token) {
//		// TODO Auto-generated method stub
//		return extractClaim(token, Claims::getSubject);
//	}
//
//
//    public Date extractExpiration(String token) {
//        return extractClaim(token, Claims::getExpiration);
//    }
//
//    public <T> T extractClaim(String token, Function<Claims, T> resolver) {
//        Claims claims = extractAllClaims(token);
//        return resolver.apply(claims);
//    }
//    
//    private Claims extractAllClaims(String token) {
//        return  Jwts.parser()
//                .verifyWith((SecretKey) getKey())
//                .build()
//                .parseSignedClaims(token)
//                .getPayload();
//    }
//
//    public boolean validateToken(String token, UserDetails userDetails) {
//        return extractUsername(token).equals(userDetails.getUsername())
//                && !isTokenExpired(token);
//    }
//    private boolean isTokenExpired(String token) {
//        return extractExpiration(token).before(new Date());
//    }
//	
//	
//
//}

package com.example.demo.daos;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import com.example.demo.entitys.Role;

@Service
public class JwtService {

    // This pulls the secret from your application.properties
    @Value("${jwt.secret}")
    private String secretKey;

    /**
     * Generates a token for a specific user and includes their role as a claim.
     */
    public String generateToken(String username, Role role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role); // This allows the frontend/backend to see the user's role

        return Jwts.builder()
                .claims(claims)
                .subject(username)
                .issuedAt(new Date(System.currentTimeMillis()))
                // Expiration set to 24 hours
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 24))
                .signWith(getSigningKey())
                .compact();
    }

    /**
     * Converts the String secret into a proper SecretKey object for HS256.
     */
    private SecretKey getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    private boolean isTokenExpired(String token) {
        return extractClaim(token, Claims::getExpiration).before(new Date());
    }
}
