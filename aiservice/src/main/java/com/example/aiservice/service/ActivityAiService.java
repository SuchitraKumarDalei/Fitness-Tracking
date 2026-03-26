package com.example.aiservice.service;

import com.example.aiservice.dto.Activity;
import com.example.aiservice.model.Recommendation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityAiService {
    private final GeminiService geminiService;

    public Recommendation generateRecommendation(Activity activity){
        String prompt = createPromptForActivity(activity);
         String aiResponse = geminiService.getAnswer(prompt);
         log.info("RESPONSE FROM AI : {} ",aiResponse);
         return processAiResponse(activity,aiResponse);
    }

    public Recommendation processAiResponse(Activity activity, String aiResponse){
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(aiResponse);

            JsonNode textNode = rootNode.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text");

            String jsonContent = textNode.asString()
                    .replaceAll("```json\\n","")
                    .replaceAll("\\n```","")
                    .trim();

            //log.info("PARSED RESPONSE FROM AI: {}",jsonContent);

            JsonNode analysisJson = mapper.readTree(jsonContent);
            JsonNode ananlysisNode = analysisJson.path("analysis");
            StringBuilder fullAnalysis = new StringBuilder();

            addAnalysisSection(fullAnalysis,ananlysisNode,"overall","Overall:");
            addAnalysisSection(fullAnalysis,ananlysisNode,"pace","Pace:");
            addAnalysisSection(fullAnalysis,ananlysisNode,"heartRate","Heart Rate:");
            addAnalysisSection(fullAnalysis,ananlysisNode,"caloriesBurned","Calories:");

            List<String> improvements = extractImprovements(analysisJson.path("improvements"));
            List<String> suggetions = extractSuggestions(analysisJson.path("suggestions"));
            List<String> safety = extractSafety(analysisJson.path("safety"));

            return Recommendation.builder()
                    .activityId(activity.getId())
                    .userId(activity.getUserId())
                    .activityType(activity.getType())
                    .recommendation(fullAnalysis.toString().trim())
                    .improvements(improvements)
                    .suggestions(suggetions)
                    .safety(safety)
                    .createdAt(LocalDateTime.now())
                    .build();

        }catch(Exception e){
            e.printStackTrace();
            return createDefaultRecommendation(activity);
        }
    }

    private Recommendation createDefaultRecommendation(Activity activity) {
        return Recommendation.builder()
                .activityId(activity.getId())
                .userId(activity.getUserId())
                .activityType(activity.getType())
                .recommendation("Unable to generate detailed analysis")
                .improvements(Collections.singletonList("Continue with your current routine"))
                .suggestions(Collections.singletonList("Considering consulting a fitness professrional"))
                .safety(Arrays.asList(
                        "Always warn yo before exercise",
                        "Stay hydreated",
                        "Listen to your body"
                        ))
                .createdAt(LocalDateTime.now())
                .build();
    }

    private List<String> extractSafety(JsonNode safetyNode) {
        List<String> safety = new ArrayList<>();
        if(safetyNode.isArray()){
            safetyNode.forEach(item->safety.add(item.asString()));
        }

        return safety.isEmpty() ? Collections.singletonList("No specific safety provided")
                : safety;
    }

    private List<String> extractSuggestions(JsonNode suggestionNode) {
        List<String> suggestions = new ArrayList<>();
        if(suggestionNode.isArray()){
            suggestionNode.forEach(suggestion->{
                String workout = suggestion.path("workout").asString();
                String description =suggestion.path("description").asString();
                suggestions.add(String.format("%s: %s",workout,description));
            });
        }

        return suggestions.isEmpty() ?
                Collections.singletonList("No suggestions available"):
                suggestions;
    }

    private List<String> extractImprovements(JsonNode improvementNode) {
        List<String> improvements = new ArrayList<>();
        if(improvementNode.isArray()){
            improvementNode.forEach(improvement->{
                String area = improvement.path("area").asString();
                String detail =improvement.path("recommendation").asString();
                improvements.add(String.format("%s: %s",area,detail));
            });
        }

        return improvements.isEmpty() ?
                Collections.singletonList("No specific improvements provided") :
                improvements;
    }

    private void addAnalysisSection(StringBuilder fullAnalysis, JsonNode ananlysisNode, String key, String prefix) {
        if(!ananlysisNode.path(key).isMissingNode()){
            fullAnalysis.append(prefix)
                    .append(ananlysisNode.path(key).asString())
                    .append("\n\n");
        }
    }

    private String createPromptForActivity(Activity activity) {
        return String.format("""
                Analyze this fitness activity and provide detailed recommendation in the following EXACT JSON format:
                {
                    "analysis" : {
                        "overall":"Overall analysis here",
                        "pace":"Pace analysis here",
                        "heartRate":"Heart Rate analysis here",
                        "calorisedBurned":"Calories analysis here",
                    },
                    "improvements":[
                        {
                            "area":"Area name",
                            "recommendation":"Detailed recommendation"
                        }
                    ],
                    "suggestions":[
                        {
                            "workout":"Workout name",
                            "description":"Detailed workout description"
                        }
                    ],
                    "safety":[
                        "safety point 1",
                        "safety point 2"
                    ]
                }
                
                Analyze this activity:
                Activity Type: %s
                Duration: %d minutes
                Calories Burned: %d
                Additional Metrics: %s
                
                Provide datailed analysis focusing on performance , improvements , next workout suggetions, and safety guidlines.
                Ensure the response follows the EXACT JSON format shown above.
                """,
                activity.getType(),
                activity.getDuration(),
                activity.getCaloriesBurned(),
                activity.getAdditionalMetrics()

        );
    }
}
