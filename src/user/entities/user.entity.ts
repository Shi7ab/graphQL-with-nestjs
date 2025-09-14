import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => Int, { description: 'id on this user', nullable: true })
  ld?: number;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  phoneNumber?: string;
}

@ObjectType()
export class Users{
  @Field(() => Int)
  status: number;
  @Field(() => [User])
  data:User[];
  @Field(() => Int)
  count: number;
}