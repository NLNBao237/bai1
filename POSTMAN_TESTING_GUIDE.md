# 🚀 Hướng dẫn Test API trên Postman - E-Commerce System

## 📋 **Chuẩn bị**

### 1. Khởi động ứng dụng
```bash
npm run start:dev
```

### 2. Tạo Environment trong Postman
- Mở Postman
- Tạo Environment mới: "E-Commerce API"
- Thêm variables:
  ```
  baseUrl: http://localhost:3000
  token: (để trống, sẽ được set tự động)
  ```

## 🔐 **1. AUTHENTICATION - Đăng ký & Đăng nhập**

### **1.1 Đăng ký tài khoản**
```
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "fullName": "Nguyen Van A",
  "email": "user@example.com",
  "password": "password123",
  "address": "123 Main St",
  "phone": "0123456789"
}
```

### **1.2 Đăng nhập**
```
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Test Script (Pre-request Script):**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set('token', response.access_token);
    console.log('Token saved:', response.access_token);
}
```

## 👥 **2. ROLES MANAGEMENT - Quản lý Vai trò**

### **2.1 Tạo default roles**
```
POST {{baseUrl}}/roles/init
Authorization: Bearer {{token}}
```

### **2.2 Lấy tất cả roles**
```
GET {{baseUrl}}/roles
Authorization: Bearer {{token}}
```

### **2.3 Tạo role mới**
```
POST {{baseUrl}}/roles
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "moderator"
}
```

## 🔗 **3. USER ROLES MANAGEMENT - Quản lý Vai trò Người dùng**

### **3.1 Gán role cho user**
```
POST {{baseUrl}}/user-roles/assign
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "userId": "USER_ID_HERE",
  "roleId": "ROLE_ID_HERE"
}
```

### **3.2 Lấy roles của user**
```
GET {{baseUrl}}/user-roles/user/USER_ID_HERE
Authorization: Bearer {{token}}
```

## 👤 **4. USERS MANAGEMENT - Quản lý Người dùng**

### **4.1 Lấy tất cả users**
```
GET {{baseUrl}}/users
Authorization: Bearer {{token}}
```

### **4.2 Thay đổi trạng thái user**
```
PUT {{baseUrl}}/users/USER_ID_HERE/status
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "active"
}
```

**Các giá trị status hợp lệ:**
- `"active"` - Hoạt động
- `"inactive"` - Không hoạt động
- `"suspended"` - Bị tạm khóa
- `"pending"` - Chờ xử lý

## 📁 **5. CATEGORIES MANAGEMENT - Quản lý Danh mục**

### **5.1 Lấy tất cả categories**
```
GET {{baseUrl}}/categories
Authorization: Bearer {{token}}
```

### **5.2 Tạo category mới**
```
POST {{baseUrl}}/categories
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "Electronics"
}
```

### **5.3 Cập nhật category**
```
PUT {{baseUrl}}/categories/CATEGORY_ID_HERE
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "Updated Electronics"
}
```

### **5.4 Thay đổi trạng thái category**
```
PUT {{baseUrl}}/categories/CATEGORY_ID_HERE/status
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "active"
}
```

## 🛍️ **6. PRODUCTS MANAGEMENT - Quản lý Sản phẩm**

### **6.1 Lấy tất cả products (không cần auth)**
```
GET {{baseUrl}}/products
```

### **6.2 Lấy products theo category**
```
GET {{baseUrl}}/products?category=CATEGORY_ID
```

### **6.3 Tạo product mới**
```
POST {{baseUrl}}/products
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "iPhone 15",
  "price": 999,
  "stock": 50,
  "category_id": "CATEGORY_ID_HERE"
}
```

### **6.4 Cập nhật product**
```
PUT {{baseUrl}}/products/PRODUCT_ID_HERE
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "name": "iPhone 15 Pro",
  "price": 1099,
  "stock": 30
}
```

### **6.5 Thay đổi trạng thái product**
```
PUT {{baseUrl}}/products/PRODUCT_ID_HERE/status
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "active"
}
```

**Các giá trị status hợp lệ:**
- `"active"` - Đang bán
- `"inactive"` - Không bán
- `"out_of_stock"` - Hết hàng
- `"discontinued"` - Ngừng sản xuất

## 🛒 **7. SHOPPING CART MANAGEMENT - Quản lý Giỏ hàng**

### **7.1 Lấy giỏ hàng**
```
GET {{baseUrl}}/cart
Authorization: Bearer {{token}}
```

### **7.2 Lấy tổng tiền giỏ hàng**
```
GET {{baseUrl}}/cart/total
Authorization: Bearer {{token}}
```

### **7.3 Thêm sản phẩm vào giỏ hàng**
```
POST {{baseUrl}}/cart/add
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "product_id": "PRODUCT_ID_HERE",
  "quantity": 2
}
```

### **7.4 Cập nhật số lượng sản phẩm**
```
PUT {{baseUrl}}/cart/CART_ITEM_ID_HERE
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "quantity": 3
}
```

### **7.5 Xóa sản phẩm khỏi giỏ hàng**
```
DELETE {{baseUrl}}/cart/CART_ITEM_ID_HERE
Authorization: Bearer {{token}}
```

### **7.6 Xóa toàn bộ giỏ hàng**
```
DELETE {{baseUrl}}/cart
Authorization: Bearer {{token}}
```

## 📦 **8. ORDERS MANAGEMENT - Quản lý Đơn hàng**

### **8.1 Lấy đơn hàng của user hiện tại**
```
GET {{baseUrl}}/orders
Authorization: Bearer {{token}}
```

### **8.2 Lấy tất cả đơn hàng (admin)**
```
GET {{baseUrl}}/orders/admin/all
Authorization: Bearer {{token}}
```

### **8.3 Đặt hàng (Checkout)**
```
POST {{baseUrl}}/orders/checkout
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "receiveDate": "2024-01-15T10:00:00.000Z"
}
```

### **8.4 Cập nhật trạng thái đơn hàng**
```
PUT {{baseUrl}}/orders/ORDER_ID_HERE/status
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "status": "confirmed"
}
```

**Các giá trị status hợp lệ:**
- `"pending"` - Chờ xử lý
- `"confirmed"` - Đã xác nhận
- `"processing"` - Đang xử lý
- `"shipped"` - Đã gửi hàng
- `"delivered"` - Đã giao hàng
- `"cancelled"` - Đã hủy
- `"refunded"` - Đã hoàn tiền

### **8.5 Lấy thông tin chi tiết đơn hàng**
```
GET {{baseUrl}}/orders/ORDER_ID_HERE/summary
Authorization: Bearer {{token}}
```

## 📋 **9. ORDER DETAILS MANAGEMENT - Quản lý Chi tiết Đơn hàng**

### **9.1 Lấy order details theo order**
```
GET {{baseUrl}}/order-details/order/ORDER_ID_HERE
Authorization: Bearer {{token}}
```

### **9.2 Lấy thống kê order details**
```
GET {{baseUrl}}/order-details/order/ORDER_ID_HERE/stats
Authorization: Bearer {{token}}
```

### **9.3 Lấy order details theo product**
```
GET {{baseUrl}}/order-details/product/PRODUCT_ID_HERE
Authorization: Bearer {{token}}
```

## 🔄 **10. QUY TRÌNH TEST HOÀN CHỈNH**

### **Flow 1: Complete Shopping Experience**
```
1. Register User → Login → Save Token
2. Create Default Roles → Assign Role to User
3. Create Categories → Create Products
4. Add to Cart → Update Cart → Checkout
5. View Orders → Update Order Status
```

### **Flow 2: Admin Management**
```
1. Login as Admin
2. Get All Users → Update User Status
3. Get All Orders → Update Order Status
4. Manage Categories and Products
```

## 🐛 **11. XỬ LÝ LỖI THƯỜNG GẶP**

### **401 Unauthorized**
- Kiểm tra token có đúng không
- Token có hết hạn không
- Đã đăng nhập chưa

### **400 Bad Request**
- Kiểm tra format JSON
- Kiểm tra required fields
- Kiểm tra enum values

### **404 Not Found**
- Kiểm tra ID có tồn tại không
- Kiểm tra endpoint URL

### **500 Internal Server Error**
- Kiểm tra server có chạy không
- Kiểm tra database connection

## 🎯 **12. TEST CASES QUAN TRỌNG**

### **Test Case 1: Authentication Flow**
```
✅ Register with valid data
✅ Register with duplicate email (should fail)
✅ Login with correct credentials
✅ Login with wrong credentials (should fail)
✅ Token validation
```

### **Test Case 2: Shopping Flow**
```
✅ Create category
✅ Create product
✅ Add to cart
✅ Update cart quantity
✅ Checkout with items in cart
✅ Checkout with empty cart (should fail)
✅ View order details
```

### **Test Case 3: Admin Functions**
```
✅ Create default roles
✅ Assign roles to users
✅ Update user status
✅ Manage orders
✅ Access control validation
```

## 📊 **13. COLLECTION STRUCTURE TRONG POSTMAN**

Tạo folder structure như sau:
```
📁 E-Commerce API
├── 📁 1. Authentication
├── 📁 2. Roles Management
├── 📁 3. User Roles Management
├── 📁 4. Users Management
├── 📁 5. Categories Management
├── 📁 6. Products Management
├── 📁 7. Shopping Cart
├── 📁 8. Orders Management
└── 📁 9. Order Details Management
```

## 🚀 **14. TIPS & BEST PRACTICES**

1. **Sử dụng Environment Variables**: `{{baseUrl}}`, `{{token}}`
2. **Test Scripts**: Tự động save token sau login
3. **Pre-request Scripts**: Tự động set headers
4. **Collection Runner**: Chạy toàn bộ test suite
5. **Assertions**: Kiểm tra response status và data
6. **Variables**: Lưu IDs để sử dụng cho requests tiếp theo

## ✅ **15. CHECKLIST TESTING**

- [ ] Authentication (Register/Login)
- [ ] Roles Management
- [ ] User Roles Assignment
- [ ] Users Management
- [ ] Categories CRUD
- [ ] Products CRUD
- [ ] Shopping Cart Operations
- [ ] Order Creation (Checkout)
- [ ] Order Management
- [ ] Order Details View
- [ ] Error Handling
- [ ] Access Control
- [ ] Data Validation

Chúc bạn test thành công! 🎉
