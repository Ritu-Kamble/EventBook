
package com.eventbooking.eventbooking.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class ProtectedTestController {

    @GetMapping("/protected")
    public String protectedApi() {
        return "JWT Authentication Successful! Protected API Access Granted.";
    }
}
