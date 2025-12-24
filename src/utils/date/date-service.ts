import { Injectable } from '@nestjs/common';

@Injectable()
export class DateUtilsService {
  getDateOfISOWeek(week: number, year: number): string {
    const simple = new Date(year, 0, 1 + (week - 1) * 7);
    const dayOfWeek = simple.getDay();
    let ISOweekStart = new Date(simple);

    if (dayOfWeek <= 4) {
      ISOweekStart.setDate(simple.getDate() - dayOfWeek + 1);
    } else {
      ISOweekStart.setDate(simple.getDate() + 8 - dayOfWeek);
    }

    const yearString = ISOweekStart.getFullYear();
    const monthString = String(ISOweekStart.getMonth() + 1).padStart(2, '0');
    const dayString = String(ISOweekStart.getDate()).padStart(2, '0');

    return `${yearString}-${monthString}-${dayString}`;
  }

  addDays(date: Date, days: number): string {
    const result = new Date(date);
    result.setDate(result.getDate() + days);

    const year = result.getFullYear();
    const month = String(result.getMonth() + 1).padStart(2, '0');
    const day = String(result.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
