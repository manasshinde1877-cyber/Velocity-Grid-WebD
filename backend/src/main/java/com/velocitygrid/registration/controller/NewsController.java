package com.velocitygrid.registration.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.bind.annotation.*;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.web.client.RestTemplate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class NewsController {

    @Value("${news.api.key:}")
    private String apiKey;

    @GetMapping("/news")
    public Map<String, Object> getF1News() {
        Map<String, Object> response = new HashMap<>();
        
        if (apiKey == null || apiKey.isEmpty() || apiKey.equals("YOUR_NEWS_API_KEY_HERE")) {
            response.put("articles", getFallbackNews());
            return response;
        }

        try {
            // Set 8-second timeout
            SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
            factory.setConnectTimeout(8000);
            factory.setReadTimeout(8000);
            RestTemplate restTemplate = new RestTemplate(factory);

            // NewsAPI requires a User-Agent header, otherwise it rejects or hangs the connection
            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36");
            HttpEntity<String> entity = new HttpEntity<>(headers);

            String url = "https://newsapi.org/v2/everything?q=Formula+1&language=en&sortBy=publishedAt&apiKey=" + apiKey;
            
            ParameterizedTypeReference<Map<String, Object>> responseType = 
                new ParameterizedTypeReference<Map<String, Object>>() {};
            ResponseEntity<Map<String, Object>> responseEntity = 
                restTemplate.exchange(url, HttpMethod.GET, entity, responseType);
            Map<String, Object> apiResponse = responseEntity.getBody();
            
            if (apiResponse != null && apiResponse.containsKey("articles")) {
                @SuppressWarnings("unchecked")
                List<Map<String, Object>> articles = (List<Map<String, Object>>) apiResponse.get("articles");
                List<Map<String, Object>> filteredArticles = new ArrayList<>();
                
                for (Map<String, Object> article : articles) {
                    String title = (String) article.get("title");
                    String imageUrl = (String) article.get("urlToImage");
                    
                    if (title != null && imageUrl != null && !imageUrl.trim().isEmpty()) {
                        String lowerTitle = title.toLowerCase();
                        if (!lowerTitle.contains("1080p") && 
                            !lowerTitle.contains("720p") && 
                            !lowerTitle.contains("h264") && 
                            !lowerTitle.contains("x264") && 
                            !lowerTitle.contains("ahdtv") && 
                            !lowerTitle.contains("web-dl") && 
                            !lowerTitle.contains("rip")) {
                            filteredArticles.add(article);
                        }
                    }
                    if (filteredArticles.size() >= 6) {
                        break;
                    }
                }
                
                // If filtering resulted in 0 articles, use fallback news so the UI does not hang
                if (filteredArticles.isEmpty()) {
                    apiResponse.put("articles", getFallbackNews());
                } else {
                    apiResponse.put("articles", filteredArticles);
                }
            }
            return apiResponse;
        } catch (Exception e) {
            System.err.println("Error fetching from NewsAPI: " + e.getMessage());
            response.put("articles", getFallbackNews());
            return response;
        }
    }

    private List<Map<String, String>> getFallbackNews() {
        List<Map<String, String>> mockArticles = new ArrayList<>();
        
        Map<String, String> article1 = new HashMap<>();
        article1.put("title", "IN NUMBERS: How Russell vs Antonelli compares to the Mercedes intra-team battles");
        article1.put("urlToImage", "https://media.formula1.com/image/upload/t_16by9Centre/c_lfill,w_3392/q_auto/v1740000001/fom-website/2026/Mercedes/Driver%20data%20feature/Mercedes%20data%20feature%20header.webp");
        article1.put("url", "https://www.formula1.com");
        mockArticles.add(article1);

        Map<String, String> article2 = new HashMap<>();
        article2.put("title", "5 famous Turkish Grand Prix moments in F1 history");
        article2.put("urlToImage", "https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/fom-website/2026/Miscellaneous/Turkey/16x9%20triple%20split%20(18).webp");
        article2.put("url", "https://www.formula1.com");
        mockArticles.add(article2);

        Map<String, String> article3 = new HashMap<>();
        article3.put("title", "EXPLAINED: Why Türkiye is back on the calendar from 2027");
        article3.put("urlToImage", "https://media.formula1.com/image/upload/t_16by9North/c_lfill,w_3392/q_auto/v1740000001/fom-website/2026/Miscellaneous/Turkey/Turkey%20start%20general.webp");
        article3.put("url", "https://www.formula1.com");
        mockArticles.add(article3);

        return mockArticles;
    }
}
