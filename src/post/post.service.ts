import { Injectable } from '@nestjs/common';
import { CreatePostDto, submittedOpinion } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Post } from './entities/post.entity';
import { Model } from 'mongoose';

@Injectable()
export class PostService {
  constructor(
    @InjectModel(Post.name) private readonly postModel: Model<Post>,
  ) {}
  async create(createPostDto: CreatePostDto): Promise<Post> {
    return this.postModel.create(createPostDto);
  }

  async findAll(): Promise<Post[]> {
    const currentDate = new Date();
  
    // Fetch all posts
    let posts = await this.postModel.find({});
  
    // Separate event posts and non-event posts
    const eventPosts = posts.filter(post => post.start_event_date);
    const nonEventPosts = posts.filter(post => !post.start_event_date);
  
    // Sort event posts:
    // - Upcoming events (start_event_date >= today) → Ascending order
    // - Past events (start_event_date < today) → Descending order (to push them down)
    const sortedEvents = eventPosts.sort((a, b) => {
      const dateA = new Date(a.start_event_date).getTime();
      const dateB = new Date(b.start_event_date).getTime();
      
      if (dateA >= currentDate.getTime() && dateB >= currentDate.getTime()) {
        // Both are upcoming events → Sort by nearest first
        return dateA - dateB;
      } else if (dateA < currentDate.getTime() && dateB < currentDate.getTime()) {
        // Both are past events → Sort by oldest last
        return dateB - dateA;
      } else {
        // One is upcoming, one is past → Upcoming first
        return dateA >= currentDate.getTime() ? -1 : 1;
      }
    });
  
    // Merge non-event posts with sorted event posts
    return [...sortedEvents, ...nonEventPosts];
  }
  
  
  

  async findOne(id: string): Promise<Post> {
    return this.postModel.findById(id);
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    return this.postModel.findByIdAndUpdate(id, updatePostDto);
  }

  async remove(id: string) {
    return this.postModel.findByIdAndDelete(id);
  }

  async addOpinion(id: string, opinion: Array<object>) {
    let currentOpinion = await this.postModel.findById(id);
    const opinionArr = [...currentOpinion.opinions, opinion];

    let res = await this.postModel.findByIdAndUpdate(id, {
      opinions: opinionArr,
    });

    return res;
  }
  async pollSubmit(id: string, vote: string) {
    let event = await this.postModel.findById(id);

    const { polls } = event;
    const { votes } = polls;
    if (typeof votes === 'object') {
      if (polls.votes[vote]) {
        polls.votes[vote] += 1;
      } else {
        polls.votes[vote] = 1;
      }
    } else {
      polls.votes = {};

      polls.votes[vote] = 1;
    }

    let res = await this.postModel.findByIdAndUpdate(id, { polls });
    return res;
  }
}
