package com.ramuboya.taskmanagementapplication.task;
import jakarta.validation.Valid;import jakarta.validation.constraints.NotBlank;import org.springframework.http.HttpStatus;import org.springframework.web.bind.annotation.*;import java.util.List;
@RestController @RequestMapping("/api/v1/tasks") public class TaskController {
  private final TaskService service;public TaskController(TaskService s) {service=s;}
  public record CreateRequest(@NotBlank String title,String description) {}
  public record StatusRequest(@NotBlank String status) {}
  public record TaskResponse(Long id,String title,String description,String status) {static TaskResponse from(Task t) {return new TaskResponse(t.getId(),t.getTitle(),t.getDescription(),t.getStatus());}}
  @PostMapping @ResponseStatus(HttpStatus.CREATED) public TaskResponse create(@Valid @RequestBody CreateRequest r) {return TaskResponse.from(service.create(r.title(),r.description()));}
  @GetMapping public List<TaskResponse> all() {return service.findAll().stream().map(TaskResponse::from).toList();}
  @PatchMapping("/{id}/status") public TaskResponse status(@PathVariable Long id,@Valid @RequestBody StatusRequest r) {return TaskResponse.from(service.changeStatus(id,r.status()));}
}
