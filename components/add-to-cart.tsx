"use client";
import { useState } from "react";
type Product = {id:string;name:string;slug:string;price:number;image:string};
type Item = Product & {quantity:number};
export default function AddToCart({product}:{product:Product}) {
 const [added,setAdded]=useState(false);
 function add(){
  try{
   const current:Item[]=JSON.parse(localStorage.getItem("solvibel-cart")||"[]");
   const found=current.find(item=>item.id===product.id);
   const next=found?current.map(item=>item.id===product.id?{...item,quantity:item.quantity+1}:item):[...current,{...product,quantity:1}];
   localStorage.setItem("solvibel-cart",JSON.stringify(next));
   window.dispatchEvent(new Event("solvibel-cart-updated"));
   setAdded(true);window.setTimeout(()=>setAdded(false),1800);
  }catch{setAdded(false);}
 }
 return <button type="button" className="cta add-cart-button" onClick={add}>{added?"Añadido a tu bolsa ✓":"Añadir a la bolsa ↗"}</button>;
}