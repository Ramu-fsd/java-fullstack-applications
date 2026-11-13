package com.ramuboya.taskmanagementapplication.task;import jakarta.validation.Valid;import jakarta.validation.constraints.NotBlank;import org.springframework.http.HttpStatus;import org.springframework.web.bind.annotation.*;import java.util.List;
@RestController @RequestMapping("/api/v1/tasks") public class TaskController{
  private final TaskService service;public TaskController(TaskService s){service=s;}
  public record CreateRequest(@NotBlank String title,String description){} public record StatusRequest(@NotBlank String status){}
  public record Response(Long id,String title,String description,String status){static Response from(Task t){return new Response(t.getId(),t.getTitle(),t.getDescription(),t.getStatus());}}
  @PostMapping @ResponseStatus(HttpStatus.CREATED) public Response create(@Valid @RequestBody CreateRequest r){return Response.from(service.create(r.title(),r.description()));}
  @GetMapping public List<Response> all(){return service.all().stream().map(Response::from).toList();}
  @PatchMapping("/{id}/status") public Response status(@PathVariable Long id,@Valid @RequestBody StatusRequest r){return Response.from(service.status(id,r.status()));}
}
