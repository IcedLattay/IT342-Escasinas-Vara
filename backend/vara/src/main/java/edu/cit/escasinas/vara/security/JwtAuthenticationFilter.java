package edu.cit.escasinas.vara.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtProvider tokenProvider;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        System.out.println("RequestURI: " + request.getRequestURI());
        System.out.println("ServletPath: " + request.getServletPath());

        System.out.println("Request URL: " + request.getRequestURI());

        Cookie[] cookies = request.getCookies();
        String token = null;

        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (cookie.getName().equals("token")) {
                    token = cookie.getValue();
                    break;
                }
            }
        }

        System.out.println("Token found: " + token);

        if (token != null) {
            System.out.println("Token valid: " + tokenProvider.isTokenValid(token));
            if (tokenProvider.isTokenValid(token)) {
                String email = tokenProvider.extractEmail(token);
                System.out.println("Extracted email: " + email);
            }
        }

        if (token != null && tokenProvider.isTokenValid(token)) {
            String email = tokenProvider.extractEmail(token);
            UsernamePasswordAuthenticationToken auth =
                    new UsernamePasswordAuthenticationToken(email, null, new ArrayList<>());
            SecurityContextHolder.getContext().setAuthentication(auth);

            System.out.println("Auth after set: " + SecurityContextHolder.getContext().getAuthentication());
            System.out.println("Is authenticated: " + SecurityContextHolder.getContext().getAuthentication().isAuthenticated());
        }

        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getServletPath();
        System.out.println("shouldNotFilter path: " + path);

        return path.equals("/auth/login")
                || path.equals("/auth/register")
                || path.equals("/auth/validate/email-uniqueness")
                || path.startsWith("/oauth2/")
                || path.startsWith("/login/oauth2/")
                || path.startsWith("/webhooks/");
    }
}
