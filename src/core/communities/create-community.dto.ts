import { IsIn, IsNotEmpty, IsString } from "class-validator";

export class CreateCommunityDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsIn(["public", "private"])
  type: "public" | "private";
}
