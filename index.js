function updateCart(){
    const count = document.getElementById('cart-count');
    const el = document.getElementById('cart-items');
    count.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    el.innerHTML = '';

    if(cart.length === 0){
        el.innerHTML = '<p style="text-align:center; color:var(--coffee-dark);">Your cart is empty.</p>';
        return;
    }

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        
        // منسق داخل div
        div.innerHTML = `
            <div style="flex:1; display:flex; justify-content:space-between; align-items:center; font-size:0.95em;">
                <span>${item.name}</span>
                <span>x${item.qty}</span>
                <span>$${(item.price*item.qty).toFixed(2)}</span>
            </div>
            <button onclick="removeFromCart('${item.name}')">x</button>
        `;
        el.appendChild(div);
    });

    // Total
    const total = cart.reduce((sum, item) => sum + item.price*item.qty, 0).toFixed(2);
    const totalDiv = document.createElement('div');
    totalDiv.style.marginTop = '15px';
    totalDiv.style.fontWeight = '700';
    totalDiv.style.textAlign = 'right';
    totalDiv.textContent = `Total: $${total}`;
    el.appendChild(totalDiv);
}
