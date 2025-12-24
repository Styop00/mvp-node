import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
export class IsE164FormattedNumber implements ValidatorConstraintInterface {
  validate(phoneNumber: any) {
    const regex = /^\+?[1-9]\d{1,14}$/;
    if (phoneNumber === '') {
      return true;
    }
    return typeof phoneNumber === 'string' && regex.test(phoneNumber);
  }

  defaultMessage() {
    return 'Phone number ($value) is not a valid Danish phone number!';
  }
}

export function IsE164FormattedPhoneNumber(
  validationOptions?: ValidationOptions,
) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsE164FormattedNumber,
    });
  };
}
