let products = [];

    let productForm = document.getElementById('product-form');
    let productCodeInput = document.getElementById('product-code');
    let productNameInput = document.getElementById('product-name');
    let productPriceInput = document.getElementById('product-price');
    let productTbody = document.getElementById('product-tbody');

    productForm.addEventListener('submit', createProduct);

    let currentPage = 1;
    const itemsPerPage = 5;

    function validateProduct(code, name, price) {
        if (!code.trim()) {
        alert('Mã sản phẩm không được để trống!');
    return false;
    }
       if (!name.trim()) {
       alert('Tên sản phẩm không được để trống!');
    return false;
    }
       if (!price || price <= 0) {
       alert('Giá sản phẩm phải là số dương!');
    return false;
    }
  
       if (products.some(p => p.code === code)) {
       alert('Mã sản phẩm đã tồn tại!');
    return false;
    }
    return true;
}

    