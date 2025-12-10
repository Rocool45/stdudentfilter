import { Component, OnInit } from '@angular/core';
import { Istd } from '../../model/std';
import { StudentSService } from '../../service/student-s.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

   StudentArr :Istd[]= []

      Searchval !:string ;
  editobj$: any;

  constructor(
    private _stdService : StudentSService,
    private _snakbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._stdService.FetchAllStd()
    .subscribe(
      {
        next : (res=>{
          this.StudentArr = res
        }) 
      }
    )
  }
  FetchAllStd() {
    throw new Error('Method not implemented.');
  }

  OnEditStd(editobj:Istd){
   this._stdService.editobj$.next(editobj)
     console.log(editobj)
  }

  OnRemove(id:string){
      this._stdService.removeobj(id)
      .subscribe({
        next : res=>{
          this._snakbar.openSnackBar("This Student is Removed successfully")
        },
        error : err=>{
          console.log(err)
        }
      })
  }
  removeobj(id: string) {
    throw new Error('Method not implemented.');
  }

   onsearch(eve:Event){
    this.Searchval = (eve.target as HTMLInputElement).value
}

}
