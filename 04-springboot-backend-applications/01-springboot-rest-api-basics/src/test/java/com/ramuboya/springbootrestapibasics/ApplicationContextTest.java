package com.ramuboya.springbootrestapibasics;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class GreetingApiIntegrationTest {
    @LocalServerPort int port;
    @Autowired TestRestTemplate rest;

    @Test void greetingEndpointReturnsPersonalizedMessage() {
        var response = rest.getForEntity("http://localhost:" + port + "/api/v1/greetings?name=Rama", String.class);
        assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
        assertThat(response.getBody()).contains("Hello, Rama!");
    }
}
