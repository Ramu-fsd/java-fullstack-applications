import {ComponentFixture,TestBed} from '@angular/core/testing';import {AppComponent} from './app.component';
describe('AppComponent',()=>{let fixture:ComponentFixture<AppComponent>;let component:AppComponent;
 beforeEach(async()=>{await TestBed.configureTestingModule({imports:[AppComponent]}).compileComponents();fixture=TestBed.createComponent(AppComponent);component=fixture.componentInstance;fixture.detectChanges();});
 it('shows the number of remaining tasks',()=>{expect(component.remaining()).toBe(2);expect(fixture.nativeElement.textContent).toContain('2 tasks remaining');});
 it('updates remaining count when a task is toggled',()=>{component.toggle(2);fixture.detectChanges();expect(component.remaining()).toBe(1);});
 it('renders task labels',()=>{expect(fixture.nativeElement.textContent).toContain('API contract verified');});
});
