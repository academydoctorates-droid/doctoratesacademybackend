import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { OurServicesModule } from './our-services/our-services.module';
import { OurConceptModule } from './our-concept/our-concept.module';
import { TestimonialModule } from './testimonial/testimonial.module';
import { OurCoursesModule } from './our-courses/our-courses.module';
import { HeroImageModule } from './hero-image/hero-image.module';
import { ImageGallaryModule } from './image-gallary/image-gallary.module';
import { TeamModule } from './team/team.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { FaqModule } from './faq/faq.module';
import { UserModule } from './users/users.module';
import { MembersModule } from './members/members.module';
import { PostModule } from './post/post.module';
import { VideoGalleryModule } from './video-gallery/video-gallery.module';
import { ActivitiesModule } from './activities/activities.module';
import { VolunteerModule } from './volunteer/volunteer.module';
import { WddModule } from './wdd/wdd.module';
import { EventFormModule } from './event-form/event-form.module';
import { VisitorModule } from './visitor-counter/visitor-counter.module';
import { PdfModule } from './pdf/pdf.module';
import { PublicationsModule } from './publications/publications.module';
import { PaymentsModule } from './payments/payments.module';



@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '../', 'uploads'),
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const uri = configService.get<string>('MONGODB_URI');
        console.log('🔗 Connecting to MongoDB Atlas...');
        console.log('📍 URI:', uri ? uri.replace(/:[^:@]+@/, ':****@') : 'NOT FOUND');
        return {
          uri: uri,
          serverSelectionTimeoutMS: 30000,
          socketTimeoutMS: 75000,
          connectTimeoutMS: 30000,
          family: 4, // Force IPv4
          onConnectionCreate: (connection) => {
            connection.on('connected', () => {
              console.log('✅ MongoDB Connected Successfully!');
              console.log('📦 Database:', connection.db.databaseName);
            });
            connection.on('error', (error: any) => {
              console.error('❌ MongoDB Connection Error:', error.message);
            });
            connection.on('disconnected', () => {
              console.log('⚠️  MongoDB Disconnected');
            });
            return connection;
          },
        };
      },
      inject: [ConfigService],
    }),
    OurServicesModule,
    OurConceptModule,
    TestimonialModule,
    OurCoursesModule,
    HeroImageModule,
    ImageGallaryModule,
    TeamModule,
    FaqModule,
    UserModule,
    MembersModule,
    PostModule,
    VideoGalleryModule,
    ActivitiesModule,
    VolunteerModule,
    WddModule,
    VisitorModule,
    EventFormModule,
    PdfModule,
    PublicationsModule,
    PaymentsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
