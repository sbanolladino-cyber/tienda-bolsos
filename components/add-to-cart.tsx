"use client";
import { useState } from "react";
type Product={id:string;name:string;slug:string;price:number;image:string};
type Variant={id:string;color_name:string};
type Item=Product&{id:string;productId:string;variantName?:string;quantity:number};
export default function AddToCart({product,variant=null,disabled=false}:{product:Product;variant?:Variant|null;disabled?:boolean}){
 const [added,setAdded]=useState(false);
 function add(){try{const current:Item[]=JSON.parse(localStorage.getItem("solvibel-cart")||"[]");const cartId=variant?product.id+"::"+variant.id:product.id;const found=current.find(item=>item.id===cartId);const entry={...product,id:cartId,productId:product.id,variantName:variant?.color_name};const next=found?current.map(item=>item.id===cartId?{...item,quantity:item.quantity+1}:item):[...current,{...entry,quantity:1}];localStorage.setItem("solvibel-cart",JSON.stringify(next));window.dispatchEvent(new Event("solvibel-cart-updated"));setAdded(true);window.setTimeout(()=>setAdded(false),1800);}catch{setAdded(false);}}
 return <button type="button" className="cta add-cart-button" onClick={add} disabled={disabled}>{disabled?"Selecciona un color":added?"Añadido a tu bolsa ✓":"Añadir a la bolsa ↗"}</button>;
}