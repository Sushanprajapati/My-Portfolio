import { Component, OnInit } from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup} from "@angular/forms";
import {HttpClient} from "@angular/common/http";
import {catchError, throwError} from "rxjs";
import {MessageService} from "primeng/api";
import {map} from "rxjs/operators";

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  providers: [MessageService]
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup = new FormGroup({});
  submitted: boolean = false;

  constructor(private formBuilder: FormBuilder,
              private http: HttpClient,
              private toastService: MessageService){ }

  ngOnInit(): void {
    this.createContactForm();
  }

  get form(): { [key: string]: AbstractControl } {
    return this.contactForm.controls;
  }

  createContactForm() {
    this.contactForm = this.formBuilder.group({
      name: [undefined],
      email: [undefined],
      subject: [undefined],
      message: [undefined]
    })
  }

  sendMessage() {
    this.submitted = true;
    if (this.contactForm.valid) {
      const contactData = {
        name: this.contactForm.get('name')?.value,
        email: this.contactForm.get('email')?.value,
        subject: this.contactForm.get('subject')?.value,
        message: this.contactForm.get('message')?.value,
      };

      this.http.post('https://email-reply.onrender.com/contact/email/send', contactData, {responseType: 'text'})
        .pipe(
          map ((res: any) => {
            this.toastService.add({ severity: 'success', summary: 'Success', detail: 'Message Sent Successfully' });
            this.submitted = false;
            this.contactForm.reset();
          }),
          catchError (
          error => {
            this.toastService.add({ severity: 'error', summary: 'Error', detail: 'Failed to Send Message' });
            this.submitted = false;
            return throwError(error);
          })
        )
        .subscribe();
    } else {
      this.toastService.add({ severity: 'error', summary: 'Error', detail: 'Please fill the details properly!' });
      this.submitted = false;
    }
  }

}
