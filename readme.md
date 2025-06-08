# E-commerce platform 
A front-end and back-end e commerce web application for admin built with Node.js, express, mySQL  and EJS on the front end. It provides REST API endpoinys for products, brands, categories, carts, users and membership with authentication using JWT and role-base authorization for admin operations.

## Features
* User Authentication: JWT-based login and registration with role support for admin and user
* Association handling: Sequelize relations between products, categories, brands, orders and carts
* Data seeding : Init data (roles, memberships, admin user and sample products fetched from  (http://backend.restapi.co.za/items/products) )
* Admin dashboard: CRUD operations on products, categories and brands via protected routes
* Soft Deletes: Products can be soft deleted switching only is deleted to yes
* Search & filters: Text search and dropdown filters for brands, and categories
* Testing: Jest & supertest suites covers authentication, brands, categories and products
* API documentation : Auto-gen swaggers UI documentation 

## Prerequities
* Node.js and npm
* MySQL

## Installation
1. ### Clone the repository
gitl clone https://github.com/noroff-backend-1/ep-ca-1-ZeeAnas
2. ### Node version
v20.17.0
3. ### Install dependcies
* Back-end: npm install  

- **bcrypt** `^6.0.0`  
- **cookie-parser** `~1.4.4`  
- **debug** `~2.6.9`  
- **dotenv** `^16.5.0`  
- **ejs** `~2.6.1`  
- **express** `~4.16.1`  
- **http-errors** `~1.6.3`  
- **jsend** `^1.1.0`  
- **jsonwebtoken** `^9.0.2`  
- **morgan** `~1.9.1`  
- **mysql2** `^3.14.1`  
- **node-fetch** `^2.7.0`  
- **sequelize** `^6.37.7`  
- **swagger-autogen** `^2.23.7`  
- **swagger-ui-express** `^5.0.1`  
- **jest** `^29.7.0`  
- **supertest** `^7.1.1`  

* front-end: 
- **body-parser** `^2.2.0`  
- **bootstrap** `^5.3.6`  
- **connect-flash** `^0.1.1`  
- **cookie-parser** `~1.4.4`  
- **debug** `~2.6.9`  
- **ejs** `~2.6.1`  
- **express** `~4.16.1`  
- **express-session** `^1.18.1`  
- **http-errors** `~1.6.3`  
- **jsonwebtoken** `^9.0.2`  
- **morgan** `~1.9.1`  
- **node-fetch** `^2.7.0`
3. ### Configure environement
Create an .env in the root 
DB_HOST= localhost
DB_USERNAME = 
DB_PASSWORD = 
DB_NAME = ecommerce_db
DB_DIALECT = mysql
DB_PORT = 3000
JWT_SECRET = hks2sjhKllls59jh0MuYssngs73hghgj6jKhLjyh
JWT_EXPIRES_IN=2h

## Running the aplication
### Back-end
npm start on the back-end terminal
### Front-end 
npm start on the front-end terminal 
Visit:
* API:http://localhost:3000
* Front-end: http://localhost:3002
* Swagger UI: http://localhost:3000/docs

## Database seeding
On poastman do a POST request http://localhost:3000/init to seed the database with the following: 
* Admin user(Admin/P@ssword2023)
* Memberships (bronze, silver, gold)
*  Products, categories and brands fetched from the external REST API

## API Endpoints
| Method | Endpoint         | Description                       |
| ------ | -----------      | --------------------------------  |
| POST   |   `/init`        | To seed the database              |
| POST   |`/auth/register`  | Register a new user               |
| POST   | `/auth/login`    | To login                          |
| GET    | `/products`      | to get all products               |
| GET    | `/products/:id`  | retrive product with id           |
| POST   | `products`       | Create a new product              |
| PUT    | `/products/:id`  | Update a product with id          |
| DELETE | `/products/:id`  | delete product with id            |
| GET    | `/categories`    | to get all categories             |
| GET    | `/categories/:id`| retrive category with id          |
| POST   | `categories`     | Create a new category             |
| PUT    | `/categories/:id`|  Update a category with id        |
| DELETE | `/categories/:id`| delete category with id           |
| GET    | `/brands`        | to get all brands                 |
| GET    | `/brands/:id`    | To get a brand with a specific id |
| POST   | `brands`         | To create a new brand             |
| PUT    | `/brands/:id`    | Update brand with an id           |
| DELETE | `/brands/:id`    | Update brand with an id           |
| GET    | `/orders`        | Get all orders                    |
| GET    | `/memberships`   | Get all memberships               |
| GET    | `/cart`          | TGet cart                         |

## Testing
Run all test suits with: 
* npm test
* NB: make sure to npm start first then seed tha database then npm test !!
It covers : 
* Authentication
* Categories: creating new category, updating category
* Brands: creating new brand, updating brand
* Products: creating new product, getting that newly created product and deleting it.

## Generate Swagger spec
* node swagger.js
* (optional) node enhance-swagger.js
* Start the server npm start
* Visit http://localhost:3000/docs

## Example of .env file
DB_USERNAME = root
DB_PASSWORD = A15309700r
DB_NAME = ecommerce_db
DB_HOST = localhost
DB_DIALECT = mysql
DB_UNDERSCORED = true
DB_PORT = 3000
DATA_URL = http://backend.restapi.co.za/items/products
JWT_SECRET = hks2sjhKllls59jh0MuYssngs73hghgj6jKhLjyh
JWT_EXPIRES_IN=2h

## References
1. OpenAi ChatGPT : this project was developed with assistance form Chatgpt and Copilot.
Specifically: 
- Code structure
- Debugging and error solving
- Explanation on how things work like relationships etc..
- How to implement the solutions
- Views.ejs 
- Helped me to with enhance-swagger so I don t have to to do the repetetive typing
All generated responses were reviewed, adapted and integrated manually to fit the project requirement
2. github Repositeries
- Looked at old github repositeries for inspiration
3. StackOverflow
- Looked for answers for har errors
4. Teacher
- Helped me with Cannot read properties of undefined (reading 'headersSent') that I couldn t solve that blocked my whole project for some time
5. Youtube videos
- For jira and 3NF tutorials and explanation