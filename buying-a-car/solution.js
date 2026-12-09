function nbMonths(start_price_old, start_price_new, saving_per_month, percent_loss_by_month) {
  if (start_price_old >= start_price_new) {
    return [0, Math.round(start_price_old - start_price_new)];
  }
  
  let old_price = start_price_old;
  let new_price = start_price_new;
  let savings = 0;
  let month = 0;
  
  while (true) {
    month++;
    
    // depreciation rate increases by 0.5% at the end of every two months
    const current_percent_loss = percent_loss_by_month + 0.5 * Math.floor(month / 2);
    
    old_price *= (1 - current_percent_loss / 100);
    new_price *= (1 - current_percent_loss / 100);
    
    savings += saving_per_month;
    
    const available = old_price + savings - new_price;
    if (available >= 0) {
      return [month, Math.round(available)];
    }
  }
}