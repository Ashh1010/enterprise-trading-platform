import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'upperCasePipe'
})
export class UpperCasePipePipe implements PipeTransform {

  transform(value: string): string {
    if(!value || typeof value !== 'string') return value;
    return value.toUpperCase();
  }

}
