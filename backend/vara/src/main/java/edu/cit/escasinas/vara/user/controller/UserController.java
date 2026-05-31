package edu.cit.escasinas.vara.user.controller;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import edu.cit.escasinas.vara.shared.dto.ApiError;
import edu.cit.escasinas.vara.shared.dto.ApiResponse;
import edu.cit.escasinas.vara.user.model.User;
import edu.cit.escasinas.vara.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {
    public UserService userService;
    public Cloudinary cloudinary;

    public UserController(
            UserService userService,
            Cloudinary cloudinary
    ) {
        this.userService = userService;
        this.cloudinary = cloudinary;
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(@AuthenticationPrincipal String email) {
        try {
            User authenticatedUser = userService.getCurrentUser(email);

            Map<String, Object> userMap = new HashMap<>();
            userMap.put("id", authenticatedUser.userId);
            userMap.put("email", authenticatedUser.email);
            userMap.put("firstname", authenticatedUser.firstname);
            userMap.put("lastname", authenticatedUser.lastname);
            userMap.put("photoUrl", authenticatedUser.profilePhotoUrl);
            userMap.put("authProvider", authenticatedUser.authProvider.toString());

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "message", "Authenticated user: " + authenticatedUser.firstname + " " + authenticatedUser.lastname,
                            "user", userMap
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok()
                    .body(res);
        } catch (Exception e) {
            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "DB-001",
                            "Resource not found",
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(res);
        }

    }

    @PostMapping(value = "/photo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadPhoto(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal String email) {
        try {
            User currentUser = userService.getCurrentUser(email);

            Map uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "folder", "profile_photos",
                            "public_id", "user_" + currentUser.userId,
                            "overwrite", true
                    )
            );

            String photoUrl = (String) uploadResult.get("secure_url");

            userService.updatePhotoUrl(currentUser, photoUrl);

            ApiResponse res = new ApiResponse(
                    true,
                    Map.of(
                            "message", "Profile photo uploaded successfully.",
                            "photoUrl", photoUrl
                    ),
                    null,
                    java.time.Instant.now().toString()
            );

            return ResponseEntity.ok().body(res);

        } catch (ResponseStatusException e) {

            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "REQ-001",
                            e.getReason(),
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );

            return ResponseEntity
                    .status(e.getStatusCode())
                    .body(res);
        } catch (Exception e) {

            ApiResponse res = new ApiResponse(
                    false,
                    null,
                    new ApiError(
                            "SYS-001",
                            "Failed to process or upload image file",
                            e.getMessage()
                    ),
                    java.time.Instant.now().toString()
            );
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }
}

