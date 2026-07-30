package com.auth.util;

import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.stereotype.Component;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

	private static final String SECRET_KEY = "5367566859703373367639792F423F452848284D6251655468576D5A71347437";

	private static final long EXPIRATION_TIME = 1000 * 60 * 30;

	// FIX 1: Changed return type from Key to SecretKey to satisfy verifyWith()
	private SecretKey getSignKey() {
		byte[] keyBytes = Decoders.BASE64.decode(SECRET_KEY);
		return Keys.hmacShaKeyFor(keyBytes);
	}

	public String generateToken(String username) {
		// FIX 2: Use getSignKey() here too so generation and validation match
		SecretKey secretKey = getSignKey();

		String token = Jwts.builder()
				.subject(username)
				.issuedAt(new Date(System.currentTimeMillis()))
				.expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
				.signWith(secretKey)
				.compact();

		return token;
	}

	public String extractUsername(String token) {
		if (token != null && token.startsWith("Bearer ")) {
			token = token.substring(7).trim();
		}

		Claims claims = Jwts.parser()
				.verifyWith(getSignKey()) // This compiles perfectly now
				.build()
				.parseSignedClaims(token)
				.getPayload();

		return claims.getSubject();
	}
}