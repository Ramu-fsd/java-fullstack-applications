package com.ramuboya.security.api;
import java.util.Map;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api")
public class SecurityDemoController {
 @GetMapping("/public/status")
 public Map<String,String> publicStatus() { return Map.of("status","available","classification","public"); }

 @GetMapping("/profile")
 public Map<String,Object> profile(Authentication authentication) {
  return Map.of("username", authentication.getName(), "authorities", authentication.getAuthorities());
 }

 @GetMapping("/reports")
 @PreAuthorize("hasRole('REPORT_READER') or hasRole('ADMIN')")
 public Map<String,Object> reports() {
  return Map.of("report","Quarterly operations summary","classification","internal","records",128);
 }

 @PostMapping("/admin/cache/evict")
 @PreAuthorize("hasRole('ADMIN')")
 public Map<String,String> evictCache() {
  return Map.of("result","Cache eviction request accepted","note","Demo endpoint; no real cache is connected");
 }
}
