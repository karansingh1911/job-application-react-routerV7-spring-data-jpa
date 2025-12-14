package com.project.springBootRest.controller;
import com.project.springBootRest.model.Job;
import com.project.springBootRest.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@CrossOrigin(
        origins = "http://localhost:5173",
        allowedHeaders = "*",
        exposedHeaders = "*",
        methods = {
            RequestMethod.GET,
            RequestMethod.POST,
            RequestMethod.PUT,
            RequestMethod.DELETE,
            RequestMethod.OPTIONS
    })
public class JobRestController {

    @Autowired
    private JobService service;

    @GetMapping("/jobs")
    public List<Job> ViewAllJobs(){
        return service.viewAllJobs(); // in rest-controller we return the data directly and not the view
    }

    @GetMapping("/job/{jobId}")
    public Job viewJob(@PathVariable("jobId") int jobId){
        return service.getJob(jobId);
    }
    @PostMapping("/job")
    public Job addNewJob(@RequestBody Job job){
        service.addNewJob(job);
        return service.getJob(job.getJobId()); // returns the job which has been added in the collection
    }
    @PutMapping("/job")
    public Job updateJob(@RequestBody Job job){
        service.updateJob(job);
        return service.getJob(job.getJobId());
    }
    @DeleteMapping("/job/{jobId}")
    public void deleteJob(@PathVariable int jobId ){
        service.deleteJob(jobId);
    }

    @GetMapping("/load")
    public String loadJobs(){
        service.loadJobs();
        return "success";
    }
    @GetMapping("/jobs/search/{keyword}")
    public List<Job> searchJob(@PathVariable("keyword") String keyword){
        return service.searchJob(keyword);

    }

}
