import { Injectable } from '@nestjs/common';
import { CreatePublicationDto } from './dto/create-publication.dto';
import { UpdatePublicationDto } from './dto/update-publication.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Publication } from './entities/publication.entity';
import { Model } from 'mongoose';

@Injectable()
export class PublicationsService {

   constructor(
      @InjectModel(Publication.name) private readonly PuplicationtModel: Model<Publication>,
    ) {}

 async create(createPublicationDto: CreatePublicationDto) {
    return  this.PuplicationtModel.create(createPublicationDto);
  }

  findAll():Promise<Publication[]> {
    return this.PuplicationtModel.find({})
  }

  findOne(id: string):Promise<Publication> {
    return this.PuplicationtModel.findById(id)
  }

  async update(id: string, updatePublicationDto: UpdatePublicationDto) {
    try {
      const updatedPublication = await this.PuplicationtModel.findByIdAndUpdate(
        id,
        updatePublicationDto,
        { new: true } // This option returns the updated document
      );
      
      if (!updatedPublication) {
        throw new Error('Publication not found');
      }
      
      return updatedPublication;
    } catch (error) {
      // You can handle different types of errors differently if needed
      if (error instanceof Error) {
        throw new Error(`Failed to update publication: ${error.message}`);
      }
      throw new Error('Failed to update publication');
    }
  }

  remove(id: string) {
    return this.PuplicationtModel.findByIdAndDelete(id)
  }
}
