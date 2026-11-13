package com.ramuboya.testing.employee;
import org.junit.jupiter.api.Test; import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc; import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType; import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*; import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest @AutoConfigureMockMvc
class EmployeeApiIntegrationTest {
 @Autowired MockMvc mvc;
 @Test void createsEmployee() throws Exception {
  mvc.perform(post("/api/employees").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Rama\",\"email\":\"rama@example.test\",\"salary\":125000}"))
   .andExpect(status().isCreated()).andExpect(jsonPath("$.name").value("Rama"));
 }
 @Test void rejectsInvalidEmail() throws Exception {
  mvc.perform(post("/api/employees").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Rama\",\"email\":\"bad\",\"salary\":125000}"))
   .andExpect(status().isBadRequest());
 }
}
