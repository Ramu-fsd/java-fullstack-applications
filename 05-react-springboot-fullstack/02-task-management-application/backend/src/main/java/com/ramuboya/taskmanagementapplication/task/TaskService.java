package com.ramuboya.taskmanagementapplication.task;
import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;import java.util.List;
@Service @Transactional public class TaskService {
  private final TaskRepository repo;public TaskService(TaskRepository r) {repo=r;}
  public Task create(String t,String d) {return repo.save(new Task(t,d));}
  @Transactional(readOnly=true) public List<Task> findAll() {return repo.findAll();}
  public Task changeStatus(Long id,String s) {Task t=repo.findById(id).orElseThrow(()->new IllegalArgumentException("Task not found: "+id));t.changeStatus(s);return t;}
}
