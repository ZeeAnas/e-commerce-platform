const request = require('supertest')
const {app, initPromise } = require('../app');
const db = require('../models')

describe ('Categories API', () => {
    let token
    let categoryId
   
    beforeAll(async () => {
        // seeding db first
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

    test('should add new category names TEST_CATEGORY', async() => {
        const res = await request(app).post('/categories').set('Authorization', `Bearer ${token}`).send({ name: 'TEST_CATEGORY'})
        expect(res.status).toBe(201)
        expect(res.body.data.result).toMatchObject({id: expect.any(Number), name: 'TEST_CATEGORY'})
        
        categoryId = res.body.data.result.id
    })
    
    

    // chaging category name 
    test('Changing CATEGORY_NAME', async() => {
        const res = await request(app).put(`/categories/${categoryId}`).set('Authorization', `Bearer ${token}`).send({ name: 'TEST_CATEGORY2' })
        expect(res.status).toBe(200)
        expect(res.body.data.result).toMatchObject({id: categoryId , name: 'TEST_CATEGORY2'})
    })

})