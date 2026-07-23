import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orderPipe'
})
export class OrderPipePipe implements PipeTransform {

  transform(value: any[], order: 'asc' | 'desc' = 'asc'): any[] {
    if(!value || !value.length) return [];
    return [...value].sort((a,b) => {
      return order === 'asc' ? a.age - b.age : b.age - a.age;
    })
  }

}
