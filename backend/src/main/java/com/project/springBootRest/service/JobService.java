package com.project.springBootRest.service;

import com.project.springBootRest.model.Job;
import com.project.springBootRest.repository.Repo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
public class JobService {
    List<Job> jobs = new ArrayList<>(Arrays.asList(
            new Job(1, "Full Stack Developer", "Build full end-to-end web applications", "3 years",
                    Arrays.asList("Java", "Spring Boot", "React", "MySQL")),

            new Job(2, "Backend Engineer", "Develop backend APIs and services", "2 years",
                    Arrays.asList("Node.js", "Express", "MongoDB")),

            new Job(3, "Frontend Developer", "Create user interfaces and web pages", "1 year",
                    Arrays.asList("HTML", "CSS", "JavaScript", "Tailwind")),

            new Job(4, "DevOps Engineer", "Manage CI/CD pipelines and cloud infrastructure", "4 years",
                    Arrays.asList("Docker", "Kubernetes", "AWS", "CI/CD")),

           new Job(5, "Android Developer", "Build native Android apps", "2 years",
                    Arrays.asList("Kotlin", "Android Studio", "Jetpack Compose")),

           new Job(6, "Data Engineer", "Build data pipelines and ETL systems", "5 years",
                    Arrays.asList("Python", "Spark", "Airflow", "Hadoop")),

            new Job(7, "Data Analyst", "Analyze data and create dashboards", "1 year",
                   Arrays.asList("SQL", "Power BI", "Excel", "Python")),

            new Job(8, "ML Engineer", "Build and deploy machine learning models", "3 years",
                    Arrays.asList("Python", "TensorFlow", "Scikit-learn")),

           new Job(9, "Cybersecurity Analyst", "Monitor and secure IT systems", "4 years",
                    Arrays.asList("Kali Linux", "Wireshark", "Nmap", "Burp Suite")),

            new Job(10, "Cloud Architect", "Design cloud infrastructure solutions", "6 years",
                    Arrays.asList("AWS", "Terraform", "Docker", "Cloud Networking"))
   ));

    @Autowired
    Repo repo;

    public void addNewJob(Job job){
        repo.save(job);
    }
    public List<Job> viewAllJobs(){
        return repo.findAll();
    }

    public Job getJob(int jobId) {
        return  repo.findById(jobId).orElse(new Job());
    }

    public void updateJob(Job job) {
        repo.save(job);
    }

    public void deleteJob(int jobId) {
        //Job job= repo.findById(jobId).orElse(new Job());
        //repo.delete(job);
        repo.deleteById(jobId);
    }

    public void loadJobs() {
        repo.saveAll(jobs);
    }

    public List<Job> searchJob(String keyword) {
        return repo.findByJobNameContainingIgnoreCaseOrJobDescriptionContainingIgnoreCase(keyword,keyword);
    }
}




