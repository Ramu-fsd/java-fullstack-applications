export interface Account { id:number; accountNumber:string; accountHolder:string; currency:string; availableBalance:number; }
export interface AccountTransaction { id:number; reference:string; description:string; amount:number; direction:'CREDIT'|'DEBIT'; occurredAt:string; }
