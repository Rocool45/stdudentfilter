import { Pipe, PipeTransform } from '@angular/core';
import { Istd } from '../model/std';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
transform(arr: Istd[],Searchval?: string,):any {
         if(!Searchval){
        return arr
    }
    let searcharr = arr.filter(p=> p.fname.toLocaleLowerCase().includes(Searchval.toLocaleLowerCase()))
     console.log(searcharr)
    return searcharr

    }

}
