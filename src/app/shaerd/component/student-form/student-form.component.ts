import { Component, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../../model/std';
import { NgForm } from '@angular/forms';
import { StudentSService } from '../../service/student-s.service';
import { UuidService } from '../../service/uuid.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  editobj !: Istd
     isinEditMode : boolean = false;
  @ViewChild("stdform") stdform !: NgForm
  constructor(
    private _Uuidserive : UuidService,
    private _stdService : StudentSService,
    private _snakbar : SnackbarService,

  ) { }

  ngOnInit(): void {
      this._stdService.editobj$
      .subscribe(res=>{
        this.stdform.form.patchValue(res)
        this.editobj = res
        this.isinEditMode=true;
      })
  }


  onAddStd(){
    if(this.stdform.valid){
      let obj = {...this.stdform.value, stdId : this._Uuidserive.uuid()}
    this._stdService.AddStd(obj)
    this.stdform.reset()
     this._snakbar.openSnackBar("The Student is Added successfully")
    }
  }

  OnUpdateStd(){
     if(this.stdform.valid){
       let updatedObj : Istd= {...this.stdform.value, stdId : this.editobj.stdId }
    this._stdService.updateStd(updatedObj)
    this.stdform.reset()
    this.isinEditMode = false
    this._snakbar.openSnackBar("The Student is Updated successfully")
     }
    }
}
