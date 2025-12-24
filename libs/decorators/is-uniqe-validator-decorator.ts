import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { InjectConnection } from '@nestjs/sequelize';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsUniqueConstraint implements ValidatorConstraintInterface {
  constructor(@InjectConnection() private readonly sequelize: Sequelize) {}

  async validate(value: any, args: ValidationArguments) {
    const [ModelClass, property] = args.constraints;
    const repository = this.sequelize.model(ModelClass.name);
    const entity = await repository.findOne({ where: { [property]: value } });
    return !entity;
  }

  defaultMessage(args: ValidationArguments) {
    const [ModelClass, property] = args.constraints;
    return `${property} already exists in ${ModelClass.name}`;
  }
}

export function IsUnique(
  ModelClass: any,
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [ModelClass, property],
      validator: IsUniqueConstraint,
    });
  };
}
