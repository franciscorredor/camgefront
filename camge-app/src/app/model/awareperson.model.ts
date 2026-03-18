import { Personalityanswers } from './personalityanswers.model'

export class Awareperson {

    public id: string | null = null;
    public firstname: string;
    public lastname: string;
    public email: string;
    public claveword: string;
    
    public messageError: string;

    public answers: Personalityanswers[];

    public wantTrain: boolean = false;

    public payPalIsDone: boolean = false;
    public payPalId: string = "";
    public payPalStatus: string = "";
    public payPalPayerId: string = "";
    

    


    constructor(answers: Personalityanswers[], firstname: string, lastname: string, email: string, claveword: string, messageError: string, id: string ) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.claveword = claveword;
        this.messageError = messageError;
        this.answers = answers;
        this.id = id;
    }

    

    


    

}
