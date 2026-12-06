package manav.moodbackend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class MoodBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(MoodBackendApplication.class, args);
    }

}
