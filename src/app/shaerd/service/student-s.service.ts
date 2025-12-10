import { Injectable } from '@angular/core';
import { Istd } from '../model/std';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentSService {
editobj$ = new Subject<Istd>() 
   students:Array<Istd> = [
  {
    fname: "Rohan",
    lname: "Patil",
    stdId: "STD101",
    email: "rohan.patil@example.com",
    contact: "9876543210"
  },
  {
    fname: "Mansi",
    lname: "Sharma",
    stdId: "STD102",
    email: "mansi.sharma@example.com",
    contact: "9823456712"
  },
  {
    fname: "Aarav",
    lname: "Verma",
    stdId: "STD103",
    email: "aarav.verma@example.com",
    contact: "9988776655"
  },
  {
    fname: "Priya",
    lname: "Shetty",
    stdId: "STD104",
    email: "priya.shetty@example.com",
    contact: "9123456780"
  },
  {
    fname: "Kabir",
    lname: "Khanna",
    stdId: "STD105",
    email: "kabir.khanna@example.com",
    contact: "9012345678"
  },
  {
    fname: "Tanvi",
    lname: "Deshmukh",
    stdId: "STD106",
    email: "tanvi.deshmukh@example.com",
    contact: "9865321478"
  },
  {
    fname: "Sahil",
    lname: "Mehta",
    stdId: "STD107",
    email: "sahil.mehta@example.com",
    contact: "9811223344"
  },
  {
    fname: "Anaya",
    lname: "Kulkarni",
    stdId: "STD108",
    email: "anaya.kulkarni@example.com",
    contact: "9765432189"
  },
  {
    fname: "Vivaan",
    lname: "Singh",
    stdId: "STD109",
    email: "vivaan.singh@example.com",
    contact: "9890011223"
  },
  {
    fname: "Sara",
    lname: "Naik",
    stdId: "STD110",
    email: "sara.naik@example.com",
    contact: "9845671230"
  }
];
  constructor() { }

  FetchAllStd(){
   return of(this.students)
  }

  AddStd(obj:Istd){
    this.students.push(obj)
  }

    updateStd(obj:Istd) : Observable<Istd>{
      let getIndex = this.students.findIndex(std=>std.stdId===obj.stdId)
      this.students[getIndex] = obj;
      return of(obj)
    }

    removeobj(id:string):Observable<string>{
      let getIndex = this.students.findIndex(std=>std.stdId===id)
      this.students.splice(getIndex,1)
      return of(id)
    }

}
