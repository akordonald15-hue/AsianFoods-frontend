'use client';
type FoodItem={id:string;name:string;description:string;price:string;category_name:string;image_url:string;featured?:boolean};

export default function FoodCard({item,index=0,quantity=0,onAdd,onRemove}:{item:FoodItem;index?:number;quantity?:number;onAdd:()=>void;onRemove?:()=>void}){
  return <article className="food-card menu-card">
    <div className="food-card-image" style={{backgroundImage:`url(${item.image_url})`}}>
      <span className="dish-number">{String(index+1).padStart(2,'0')}</span>
      {(item.featured||index<3)&&<span className="dish-badge">{index<3?'Popular':'Featured'}</span>}
    </div>
    <div className="food-card-body">
      <small>{item.category_name}</small>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="food-card-action">
        <strong className="price">₦{Number(item.price).toLocaleString()}</strong>
        {quantity>0?<div className="quantity-pill" aria-label={`${quantity} ${item.name} in cart`}>
          {onRemove&&<button type="button" aria-label={`Remove one ${item.name}`} onClick={onRemove}>-</button>}
          <span>{quantity}</span>
          <button type="button" aria-label={`Add one ${item.name}`} onClick={onAdd}>+</button>
        </div>:<button className="icon-add" type="button" aria-label={`Add ${item.name} to cart`} onClick={onAdd}>+</button>}
      </div>
    </div>
  </article>
}
