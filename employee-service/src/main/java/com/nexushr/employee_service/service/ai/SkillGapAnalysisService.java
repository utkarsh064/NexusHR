package com.nexushr.employee_service.service.ai;

import com.nexushr.employee_service.dto.ai.SkillGapResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class SkillGapAnalysisService {

    public SkillGapResponse analyzeEmployee(Long employeeId) {

        // ==========================================
        // CURRENT SKILLS
        // ==========================================

        List<String> currentSkills = Arrays.asList(
                "Java",
                "Spring Boot",
                "MySQL"
        );

        // ==========================================
        // REQUIRED SKILLS
        // ==========================================

        List<String> requiredSkills = Arrays.asList(
                "Java",
                "Spring Boot",
                "MySQL",
                "Docker",
                "AWS"
        );

        // ==========================================
        // FIND MISSING SKILLS
        // ==========================================

        List<String> missingSkills =
                new ArrayList<>();

        for (String requiredSkill : requiredSkills) {

            boolean skillAvailable =
                    currentSkills.stream()
                            .anyMatch(currentSkill ->
                                    currentSkill.equalsIgnoreCase(
                                            requiredSkill
                                    )
                            );

            if (!skillAvailable) {
                missingSkills.add(requiredSkill);
            }
        }

        // ==========================================
        // RECOMMENDATIONS
        // ==========================================

        List<String> recommendations =
                new ArrayList<>();

        for (String missingSkill : missingSkills) {

            if (missingSkill.equalsIgnoreCase("Docker")) {

                recommendations.add(
                        "Learn Docker fundamentals and containerization."
                );

            } else if (missingSkill.equalsIgnoreCase("AWS")) {

                recommendations.add(
                        "Learn AWS cloud fundamentals and deployment."
                );

            } else {

                recommendations.add(
                        "Improve skills in " + missingSkill + "."
                );
            }
        }

        // ==========================================
        // RETURN SKILL GAP RESULT
        // ==========================================

        return new SkillGapResponse(
                employeeId,
                currentSkills,
                requiredSkills,
                missingSkills,
                recommendations
        );
    }
}