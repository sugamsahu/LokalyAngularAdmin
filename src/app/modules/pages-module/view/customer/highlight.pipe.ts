import { Pipe, PipeTransform } from '@angular/core';

// The search text is matched literally: characters such as ( + . * are
// escaped, so typing them in a search box can't break the regular expression.
const searchPattern = (term: any) =>
  new RegExp(String(term).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');

@Pipe({
  name: 'highlight'
})
export class HighlightPipe implements PipeTransform {
  transform(value: any, searchTerm: any): any {
    if (!searchTerm) return value;
    if (!value) return value;
    if(typeof value !== 'string'){
      return value.toString().replace(searchPattern(searchTerm), match =>`<b class="highlight">${match}</b>`);
    }
    if(value.toLowerCase().includes(searchTerm.trim().toLowerCase())){
      return value.replace(searchPattern(searchTerm), match => `<b class="highlight">${match}</b>`);
    }else{
      return value
    }
  }
}
