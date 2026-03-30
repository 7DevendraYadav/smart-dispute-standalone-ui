import { Component } from '@angular/core';
import { InfoTask } from '../../model/info-task';
import { PostInfoService } from '../../Service/post-info.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-info-tasklist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-info-tasklist.component.html',
  styleUrl: './post-info-tasklist.component.css'
})
export class PostInfoTasklistComponent {
infoTaskList: InfoTask[] | undefined;

  constructor(private postInfoService: PostInfoService) {
  }
  ngOnInit() {
    this.postInfoService.getPostInfoTasklist().subscribe(data => { this.infoTaskList = data })
  }

}
