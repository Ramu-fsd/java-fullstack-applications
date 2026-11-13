package com.ramuboya.taskmanagementapplication.task;
import jakarta.persistence.*;
@Entity @Table(name="tasks") public class Task {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false,length=160) private String title;
  @Column(length=500) private String description;
  @Column(nullable=false,length=20) private String status;
  protected Task() {}
  public Task(String t,String d) {title=t;description=d;status="OPEN";}
  public Long getId() {return id;} public String getTitle() {return title;} public String getDescription() {return description;} public String getStatus() {return status;}
  public void changeStatus(String s) {if(!java.util.Set.of("OPEN","IN_PROGRESS","DONE").contains(s))throw new IllegalArgumentException("Unsupported status");status=s;}
}
