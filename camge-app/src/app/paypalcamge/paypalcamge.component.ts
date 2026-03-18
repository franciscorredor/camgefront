import { Component, OnInit, Inject ,  Output, EventEmitter} from '@angular/core';
import { loadScript } from "@paypal/paypal-js";
//import { Epaycoe } from "epayco-sdk-node";
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { Location, DatePipe, CommonModule } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { Injectable } from '@angular/core';

const STATUS_COMPLETED = "COMPLETED";


@Component({
  selector: 'app-paypalcamge',
  templateUrl: './paypalcamge.component.html',
  styleUrls: ['./paypalcamge.component.scss'],
  providers: [DatePipe]
})

export class PaypalcamgeComponent implements OnInit {
  awarePersonSession = new Awareperson(new Array<Personalityanswers>, '', '', '', '', '', "");

  static URL_String : string = 'https://srv440451.hstgr.cloud';
  //static URL_String : string = 'http://localhost:8080';


  date = new Date();
  handler: any;


  constructor(private datePipe: DatePipe, private location: Location, private awarePersonSessionService: AwarePersonSessionService, private awarePersonService: AwarePersonService) {
  }

  pay() {
    /*
    let data = {
      // Parámetros de la compra (obligatorios)
      name: "Nombre del producto",
      description: "Descripción del producto",
      invoice: "Número de factura",
      currency: "cop",
      amount: "5000",
      tax_base: "4000",
      tax: "500",
      country: "co",
      lang: "es",
    
      // Atributos opcionales
      extra1: "extra1",
      extra2: "extra2",
      extra3: "extra3",
      confirmation: "http://your_confirmation_url.com",
      response: "http://your_response_url.com",
    
      // Atributos del cliente
      name_billing: "Nombre del cliente",
      address_billing: "Dirección del cliente",
      type_doc_billing: "cc",
      mobilephone_billing: "3050000000",
      number_doc_billing: "100000000",
    
      // Deshabilitar métodos de pago
      methodsDisable: ["TDC", "PSE","SP","CASH","DP"]
    };
    */
    let data = {
      // Parámetros de la compra (obligatorios)
      key: "07f75ddf14fb433c8fcc48d22357f581",
      amount:"5.9",
      tax_ico:"0.00",
      tax_base: "5.9",
      name:'Test de personalidad',
      description:"Test de personalidad",
      currency:"CAD",
      country:"CO",
      test:"true", 
      external:"false",
      response:"https://camge.org/urlrespuesta",
      confirmation:"https://camge.org/urlconfirmacion", 
      button:"https://multimedia.epayco.co/dashboard/btns/btn5.png"
      
      
    

    
      
      
    };


    this.handler.open(data);
  }



  ngOnInit() {
    this.getSessionObject();
    this.handler = (<any>window).ePayco.checkout.configure({
      key: '07f75ddf14fb433c8fcc48d22357f581',
      test: true
    });

  }

  callEPayCo(){

  }


  


  checkPay(){
    this.cargaPayPal().then((payPalIsDoneToTake) => {
      // Continue with the returned value
      try{this.awarePersonSession.payPalStatus = payPalIsDoneToTake.status}
      catch(error) {this.awarePersonSession.payPalStatus = "ERROR"}
      if (this.awarePersonSession.payPalStatus === STATUS_COMPLETED){
        this.awarePersonSession.payPalIsDone = true
        this.awarePersonSession.payPalId = payPalIsDoneToTake.id;
        this.awarePersonSession.payPalPayerId = payPalIsDoneToTake.payer.payer_id
        /*
        Store the answers after pay
        */ 
        this.awarePersonSession.answers = this.awarePersonSessionService.globalVariablePersonalityAnswers;
        this.setSessionObject(this.awarePersonSession);
        this.awarePersonService.awarePersonPersonalityPay(this.awarePersonSession)
      }else{
        this.awarePersonSession.payPalIsDone = false
        this.awarePersonSession.payPalId = payPalIsDoneToTake.name;
        this.awarePersonSession.payPalPayerId = payPalIsDoneToTake.message
        this.setSessionObject(this.awarePersonSession);
      }

      let payPalButtonReset = document.getElementById("paypal-buttons");
      payPalButtonReset!.innerHTML = ''
    }).catch((error) => {
      console.log('error LN68', error)
    });
  }

    

  cargaPayPal(): Promise<any> {
    let resetPayPalButton = document.getElementById("paypal-buttons");
    resetPayPalButton!.innerHTML = '';
    return new Promise<any>((resolve, reject) => {
    loadScript({ //clientId: "AYY97U4c6TYQeaFWB6E0yAa2B-BudIw3luM2zPuRnvluGphjMqZxBIa62YSJCfIYZx0jAJkDgFNCkaqi",
                  clientId: "AQsndChgk3S-n_d-RZK9uli4hz4-kYCGfRM6Wmdex01GYfMUySyrg2z8Y4mGKXtPa0B_CM-f6tKZzpH5",
                  //buyerCountry : "CO",
                currency:"CAD",
              intent:"capture" 
            })

    .then(paypal => {
      let alerts = document.getElementById("alerts");
      let payPalIsDone = false;
      
      let payPalButtons = paypal?.Buttons?.({
          onClick:(data) => {
            alerts!.innerHTML = '<div class="ms-alert ms-action2 ms-small" ><p>&nbsp;</p></div>'
          },
          style:{
              shape: 'rect',
              color: 'gold',
              label: 'paypal',
              layout: 'vertical'
          },

          
        
        createOrder: function (data, actions) {
          return fetch(PaypalcamgeComponent.URL_String+ "/createOrder", {
            method: "get",
            headers: {"Content-type": "application/json; charset=utf-8"},
          }).then((response) => {
            if (!response.ok) {
              throw new Error('Network response was not ok');
            }
            return response.json();
          }
          
          ).then((data :CreateOrderDTO) => {
            return data.id
          }
            )

            
        },
  

          onApprove: function(data, actions){
            let order_id = data.orderID;
            alerts!.innerHTML = '<br/><p style="text-align: center;background-color: white;color: green;font-size: 21px;font-weight: bold;">Procesando...&nbsp;</p><br/>'
            
            return fetch(PaypalcamgeComponent.URL_String+ "/completeOrder", {
              method: "post",
              headers: {"Content-type": "application/json; charset=utf-8"},
              body: JSON.stringify({
                "id":data.orderID
              })
            }

            ).then((response) => {
               return response.json();
              }
            )
             .then((order_details) => {

              if (order_details.status! ===  STATUS_COMPLETED){
                let payPalButtonReset = document.getElementById("paypal-buttons");
                payPalButtonReset!.innerHTML = ''
                alerts!.innerHTML = '<br/><p style="text-align: center;background-color: white;color: green;font-size: 21px;font-weight: bold;">Gracias, puedes ver el resultado&nbsp;' 
                +'<a class="phrase_three" href="signIn" >&nbsp;aquí.</a>'
                +'</p><br/>'
                /*
                Store awareperson object/model
                */
                payPalIsDone = true;
                order_details.payPalIsDone = true;
              }else{
                let payPalButtonReset = document.getElementById("paypal-buttons");
                payPalButtonReset!.innerHTML = ''
                alerts!.innerHTML = '<br/><p style="text-align: center;background-color: white;color: red;font-size: 21px;font-weight: bold;">Existio un error! ['+order_details.message+']&nbsp;</p><br/>'
                /*
                Store awareperson object/model
                */
                payPalIsDone = false;
                order_details.payPalIsDone = false;
              }
                 return order_details
             }).then(
              (payPalIsDoneToTake) => {
                resolve(payPalIsDoneToTake);
              }
             )
             .catch((error) => {
              let payPalButtonReset = document.getElementById("paypal-buttons");
              payPalButtonReset!.innerHTML = ''
              alerts!.innerHTML = '<br/><p style="text-align: center;background-color: white;color: red;font-size: 21px;font-weight: bold;">Existio un error!</p></br>'
             })
          },
          
                  

          onCancel: function(data){
            let payPalButtonReset = document.getElementById("paypal-buttons");
            payPalButtonReset!.innerHTML = ''
            alerts!.innerHTML = '<p style="text-align: center;background-color: white;color: red;font-size: 21px;font-weight: bold;">La ordén fue cancelada!</p></br>'
          },
          
          onError: function(err){
            console.log(err);
          }
          

        }

          
        )
            .render("#paypal-buttons")
            .then((response) => {
            })
            .catch((error) => {
            });
            
    })
    .then((payPalIsDone) => {

    })
    
    .catch((error) => {
        console.error(error);
    });
   });
  }

/*
  cargaEPayCO(): Promise<any> {
    let resetPayPalButton = document.getElementById("paypal-buttons");
    resetPayPalButton!.innerHTML = '';
    return new Promise<any>((resolve, reject) => {
    loadScript({ //clientId: "AYY97U4c6TYQeaFWB6E0yAa2B-BudIw3luM2zPuRnvluGphjMqZxBIa62YSJCfIYZx0jAJkDgFNCkaqi",
                  clientId: "AQsndChgk3S-n_d-RZK9uli4hz4-kYCGfRM6Wmdex01GYfMUySyrg2z8Y4mGKXtPa0B_CM-f6tKZzpH5",
                  //buyerCountry : "CO",
                currency:"USD",
              intent:"capture" 
            })

    .then(paypal => {

    })
    
    .catch((error) => {
        console.error(error);
    });
   });
  }
*/

  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }

  setSessionObject(aps: Awareperson): void {
    this.awarePersonSessionService.saveSession(aps, aps.id ?? '');
  }
  
}


interface CreateOrderDTO {
  id: string;
  status: string;
  
}