export interface textInput{
 id:string;
 name:string;
 value:string;
 label:string;
 placeholder?:string
 disabled:boolean;
 required:boolean;
 onChange?:(event:React.ChangeEvent<HTMLInputElement>)=>void;
}

export interface textInputProps extends textInput{
    type:"text"  | "email" | "password"
}