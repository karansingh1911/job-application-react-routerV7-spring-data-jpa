package com.project.springBootRest.repository;

import com.project.springBootRest.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface Repo extends JpaRepository<Job,Integer> {


    List<Job> findByJobNameContainingIgnoreCaseOrJobDescriptionContainingIgnoreCase(String jobName,String JobDescription);

    }














//public class Repo {
//    List<Job> jobs = new ArrayList<>(Arrays.asList(
//            new Job(1, "Full Stack Developer", "Build full end-to-end web applications", "3 years",
//                    Arrays.asList("Java", "Spring Boot", "React", "MySQL")),
//
//            new Job(2, "Backend Engineer", "Develop backend APIs and services", "2 years",
//                    Arrays.asList("Node.js", "Express", "MongoDB")),
//
//            new Job(3, "Frontend Developer", "Create user interfaces and web pages", "1 year",
//                    Arrays.asList("HTML", "CSS", "JavaScript", "Tailwind")),
//
//            new Job(4, "DevOps Engineer", "Manage CI/CD pipelines and cloud infrastructure", "4 years",
//                    Arrays.asList("Docker", "Kubernetes", "AWS", "CI/CD")),
//
//            new Job(5, "Android Developer", "Build native Android apps", "2 years",
//                    Arrays.asList("Kotlin", "Android Studio", "Jetpack Compose")),
//
//            new Job(6, "Data Engineer", "Build data pipelines and ETL systems", "5 years",
//                    Arrays.asList("Python", "Spark", "Airflow", "Hadoop")),
//
//            new Job(7, "Data Analyst", "Analyze data and create dashboards", "1 year",
//                    Arrays.asList("SQL", "Power BI", "Excel", "Python")),
//
//            new Job(8, "ML Engineer", "Build and deploy machine learning models", "3 years",
//                    Arrays.asList("Python", "TensorFlow", "Scikit-learn")),
//
//            new Job(9, "Cybersecurity Analyst", "Monitor and secure IT systems", "4 years",
//                    Arrays.asList("Kali Linux", "Wireshark", "Nmap", "Burp Suite")),
//
//            new Job(10, "Cloud Architect", "Design cloud infrastructure solutions", "6 years",
//                    Arrays.asList("AWS", "Terraform", "Docker", "Cloud Networking"))
//    ));
//
//
//    public void addNewJob(Job job){
//        jobs.add(job);
//    }
//    public List<Job> viewAllJobs(){
//        return jobs;
//    }
//    public Job viewJob(int jobId ){
//        for(Job job : jobs){
//            if(job.getJobId()==jobId){ // if id which we want to see exists then return the actual object
//                return job;
//            }
//        }
//
//        return null; // if id doesn't match return null
//    }
//
//    public void updateJob(Job updatedJob) {
//        for(Job job : jobs){
//            if(job.getJobId()==updatedJob.getJobId()){
//                job.setJobId(updatedJob.getJobId());
//                job.setJobName(updatedJob.getJobName());
//                job.setJobDescription(updatedJob.getJobDescription());
//                job.setJobExperienceRequired(updatedJob.getJobExperienceRequired());
//                job.setJobTechStack(updatedJob.getJobTechStack());
//            }
//
//        }
//    }
//
//    public void deletePost(int jobId) {
//        jobs.remove(jobId-1); // jobId starts with 1 and jobs Index starts with 0
//    }
//
//}
