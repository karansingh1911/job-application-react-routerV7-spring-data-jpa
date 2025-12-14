package com.project.springBootRest.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Job {
    @Id
    private int jobId;
    private String jobName;
    private String jobDescription;
    private String jobExperienceRequired;
    private List<String> jobTechStack;
}
