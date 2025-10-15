import { lazy } from "react";

export const LoginPageAsync =lazy(()=>new Promise((resolve)=>{
   // @ts-expect-error Simulate network delay for demo purposes
    setTimeout(()=>resolve(import('./LoginPage')),1500)
})) ;