const swaggerAutogen = require('swagger-autogen') ();
const outputFile = './swagger-output.json'
const endpointsFiles = ['./routes/categories.js', './routes/products.js', './routes/brands.js', './routes/order.js', './routes/users.js', './routes/cart.js',
    './routes/memberships.js','./routes/login.js','./routes/registration.js','./routes/search.js','./routes/init.js'
]

const doc = {
    info: { title: 'Anas e-commerce API', description: 'Automatically generated with swagger-autogen', },
    host: 'localhost:3000',
    schemes: ['http'],
    securityDefinitions: {
        bearerAuth: {
            type: 'apiKey',
            in: 'header',
            name: 'Authorization',
            description: 'Enter: **Bearer &lt;JWT&gt;** '
        }
    },
    paths: {
        '/products': {
            200: {
                description: 'OK',
                schema: { type: 'array', items: { $ref: '#/definitions/Product'}},
                examples: {
                    'application/json': [
                        {
                            id:1,
                            name: 'Joystick',
                            description: 'dskjhfhf',
                            unitprice: 2030,
                            date_added: '2025-06-30',
                            imgurl:'qeliruiweur',
                            quantity: 40,
                            is_deleted: false
                        }
                    ]
                }
            }
        }

    },
    "definitions": {
    "Product": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "name": { "type": "string", "example": "Joystick"},
        "description": {"type": "string", "example": "whatever it is"},
        "unitprice": {"type": "integer", "example": 230},
        "date_added": {"type": "string", "format": "date-time"},
        "imgurl": {"type": "string", "example": "http://slkjhdlkjhds"},
        "quantity": {"type": "integer", "example": 40},
        "is_deleted": {"type": "boolean", "example": true}
      },
      "required": ["name", "unitprice", "date_added","imgurl", "quantity", "is_deleted"]
    },
    "Category": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "name": { "type": "string", "example": "gaming"}
      },
      "required": ["name"]
    },
    "Brand": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "name": { "type": "string", "example": "Nike"}
      },
      "required": ["name"]
     },
     "User": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "firstname": { "type": "string", "example": "desire"},
        "lastname": { "type": "string", "example": "doue"},
        "username": { "type": "string", "example": "doue00"},
        "email": { "type": "string", "example": "doue@gmail.com"},
        "password": { "type": "string", "example": "doue2083"},
        "address": { "type": "string", "example": "doueplace"},
        "phone": { "type": "string", "example": "03897"},
        "role_id": { "type": "integer", "example": 1},
        "membership_id": { "type": "integer", "example": 2},
        "totalPurchased": { "type": "integer", "example": 47856}

      },
      "required": ["firstname","lastname","username","email", "password","address", "phone", "role_id", "membership_id", "totalPurchased"]
     },
     "Order": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "user_id": { "type": "integer", "example": 1},
        "status": { "enum":["In Progress", "Ordered", "Completed"], "example": "Ordered"},
        "total_price": { "type": "number", "example": "47538.38"},
        "order_number": { "type": "string", "example": "hdk38644"},
        "shipping_adress": { "type": "string", "example": "noroff"},
        "membership_id": { "type": "integer", "example": 3}
      },
      "required": ["user_id","status","total_price","order_number", "shipping_adress","membership_id"]
     },
     "Membership": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "name": { "type": "string", "example": "Bronze"},
        "min_teshold": { "type": "integer", "example": 0},
        "max_treshold": { "type": "integer", "example": 30},
        "discount_rate": { "type": "decimal", "example": 0.15}
        
      },
      "required": ["name","min_teshold","max_treshold","discount_rate"]
     },
     "Cart": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "user_id": { "type": "integer", "example": 1}
      },
      "required": ["user_id"]
     },
     "CartItem": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "cart_id": { "type": "integer", "example": 1},
        "product_id": { "type": "integer", "example": 1},
        "quantity": { "type": "integer", "example": 3}
      },
      "required": ["cart_id","product_id","quantity"]
     },
     "OrderItem": {
      "type": "object",
      "properties": {
        "id": { "type": "integer", "example": 1},
        "quantity": { "type": "integer", "example": 5},
        "price_at_purchase": { "type": "decimal", "example": "25.39"}
        
      },
      "required": ["cart_id","product_id","quantity"]
     }
    }
  }


swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    require('./app')
})