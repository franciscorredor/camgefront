import { Component, OnInit, Inject ,  Output, EventEmitter} from '@angular/core';
import { loadScript } from "@paypal/paypal-js";
//import { Epaycoe } from "epayco-sdk-node";

const STATUS_COMPLETED = "COMPLETED";

@Component({
  selector: 'app-pruebapaypal',
  templateUrl: './pruebapaypal.component.html',
  styleUrls: ['./pruebapaypal.component.scss']
})
export class PruebapaypalComponent {

  checkPay(){
    this.cargaPayPal().then((payPalIsDoneToTake) => {
      
      let payPalButtonReset = document.getElementById("paypal-buttons");
      payPalButtonReset!.innerHTML = ''
    }).catch((error) => {
      console.log('error LN68', error)
    });
  }


  static URL_String : string = 'https://srv440451.hstgr.cloud';
  //static URL_String : string = 'http://localhost:8080';

  cargaPayPal(): Promise<any> {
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
            return fetch(PruebapaypalComponent.URL_String+ "/createOrderTest", {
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
            
            return fetch(PruebapaypalComponent.URL_String+ "/completeOrder", {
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

}

interface CreateOrderDTO {
  id: string;
  status: string;
  
}