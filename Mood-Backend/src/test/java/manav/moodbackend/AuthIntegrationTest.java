package manav.moodbackend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class AuthIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    public void registerLoginRefreshLogoutFlow() throws Exception {
        String regJson = "{\"name\":\"Test User\",\"email\":\"testuser@example.com\",\"phone\":\"12345\",\"password\":\"Password123!\"}";
        mockMvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(regJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.refreshToken").exists());

        String loginJson = "{\"email\":\"testuser@example.com\",\"password\":\"Password123!\"}";
        var loginResult = mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content(loginJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.refreshToken").exists())
                .andReturn();

        String rt = com.jayway.jsonpath.JsonPath.read(loginResult.getResponse().getContentAsString(), "$.refreshToken");

        String refreshJson = "{\"refreshToken\":\"" + rt + "\"}";
        var refreshResult = mockMvc.perform(post("/api/auth/refresh").contentType(MediaType.APPLICATION_JSON).content(refreshJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.refreshToken").exists())
                .andReturn();

        String newRt = com.jayway.jsonpath.JsonPath.read(refreshResult.getResponse().getContentAsString(), "$.refreshToken");

        String logoutJson = "{\"refreshToken\":\"" + newRt + "\"}";
        mockMvc.perform(post("/api/auth/logout").contentType(MediaType.APPLICATION_JSON).content(logoutJson))
                .andExpect(status().isOk());
    }
}


