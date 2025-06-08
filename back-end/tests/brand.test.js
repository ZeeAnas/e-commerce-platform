const request = require('supertest')
const {app, initPromise } = require('../app');
const db = require('../models')

describe ('Brands API', () => {
    let token
    let brandId
    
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

    test('should add new brand name TEST_BRAND', async() => {
        const res = await request(app).post('/brands').set('Authorization', `Bearer ${token}`).send({ name: 'TEST_BRAND'})
        expect(res.status).toBe(201)
        expect(res.body.data.result).toMatchObject({id: expect.any(Number), name: 'TEST_BRAND'})
        brandId = res.body.data.result.id
    })
    
    // changing brand name 
    test('Changing CATEGORY_NAME', async() => {
        const res = await request(app).put(`/brands/${brandId}`).set('Authorization', `Bearer ${token}`).send({ name: 'TEST_BRAND2' })
        expect(res.status).toBe(200)
        expect(res.body.data.result).toMatchObject({id: brandId , name: 'TEST_BRAND2'})
    })

})