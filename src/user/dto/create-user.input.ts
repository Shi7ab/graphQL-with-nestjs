import { InputType, Int, Field } from '@nestjs/graphql';
import { IsEmail, IsPhoneNumber } from 'class-validator';

@InputType()
export class CreateUserInput {
  @Field(() => Int, { description: 'id on this user' })
  ld: number;

  @Field()
  name: string;
  
  @IsEmail({}, { message: 'Invalid email format' })
  @Field()
  email: string;
  
  @IsPhoneNumber('EG', { message: 'Invalid phone number format' })
  @Field({ nullable: true })
  phoneNumber?: string;
}
