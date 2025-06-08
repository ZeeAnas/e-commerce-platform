const request = require('supertest')
const {app, initPromise } = require('../app');
const db = require('../models')
describe('products API', () => {
    let token
    let brandId
    let categoryId
    let newProductId
    beforeAll(async () => {
        
        await initPromise

        const res = await request(app).post('/auth/login').send({ username: 'Admin', password: 'P@ssword2023'})
        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('data.result.token')
        token = res.body.data.result.token
        expect(token).toBeTruthy()
    })
    afterAll(async() => {
        await db.sequelize.close()
    })

    test('addin an new prodocust TEST_PRODUCT', async () => {
        // starting with creating a brand
        const brandRes = await request(app).post('/brands').set('Authorization', `Bearer ${token}`).send({ name: 'TEST_BRAND'})
        expect(brandRes.status).toBe(201)
        brandId = brandRes.body.data.result.id

        //then category
        const cateRes = await request(app).post('/categories').set('Authorization', `Bearer ${token}`).send({ name: 'TEST_CATEGORY'})
        expect(cateRes.status).toBe(201)
        categoryId= cateRes.body.data.result.id

        // finaly adding the producy
       const productRes = await request(app).post('/products').set('Authorization', `Bearer ${token}`).send({ name: 'TEST_PRODUCT',
        category_id: categoryId,
        brand_id: brandId,
        quantity: 10,
        unitprice: 99.99,
        imgurl: 'skhslkhd'
        
       })
       expect(productRes.status).toBe(201)
       expect(productRes.body.data.result).toMatchObject({
        id:expect.any(Number),
        name:'TEST_PRODUCT',
        brand_id:brandId,
        category_id: categoryId,
        quantity:10,
        unitprice: 99.99
       })
       newProductId = productRes.body.data.result.id
    })
    
    test('getting the newly added product with all information', async() => {
       const newlyRes = await request(app).get(`/products/${newProductId}`).set('Authorization', `Bearer ${token}`)
        expect(newlyRes.status).toBe(200);
        const newProduct = newlyRes.body.data.result
        expect(newProduct).toEqual(expect.objectContaining ({
            id: newProductId,
            name: 'TEST_PRODUCT',
            brand: { id: brandId, name: 'TEST_BRAND'},
            category: { id: categoryId, name: 'TEST_CATEGORY'},
            unitprice:99.99,
            quantity:10,
            imgurl:'skhslkhd'
        }))
        newProductId = newlyRes.body.data.result.id
    })
       
    test('deletting the TEST_PRODUCT', async() => {
        const deleteRes = await request(app).delete(`/products/${newProductId}`).set('Authorization', `Bearer ${token}`)
        expect(deleteRes.status).toBe(200)
    })

})