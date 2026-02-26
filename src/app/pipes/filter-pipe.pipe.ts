import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../models/todo';

@Pipe({
  name: 'filterPipe',
  standalone: true
})
export class FilterPipePipe implements PipeTransform {

  transform(value: Todo[], filterText: string): Todo[] {
    filterText = filterText ? filterText.toLocaleLowerCase() : ""
    return filterText ? value
      .filter((t:Todo)=>t.title.toLocaleLowerCase().indexOf(filterText) !== -1) // indexOf: eğer arama sonucunda eşleşen ifade bulamazsa -1 döndürür. Bu yüzden eşleşenleri getirmesi için -1'e eşit olmayanları bir listeye atacak
      :value;
  }

}
