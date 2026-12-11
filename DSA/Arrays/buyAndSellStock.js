var maxProfit = function(prices) {
    let minPrice=Infinity;
    let maxPrice=0;
  
    for(let i=0;i<prices.length;i++){
        if(prices[i]<minPrice){
            minPrice=prices[i];
        }

        let profit=prices[i]-minPrice;
        if(profit>maxPrice){
            maxPrice=profit;
        }
    }
    return maxPrice;
    
};
