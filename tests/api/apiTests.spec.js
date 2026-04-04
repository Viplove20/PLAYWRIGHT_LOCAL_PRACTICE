// import {test, expect} from '@playwright/test';
// import Client from './client';
// import {getAllProductsSchema, singleProductSchema, authSchema} from './schema';


// test.describe('regression tests', ()=>{

//     test('get all products @regression', async ({request}) =>{
//     const client = new Client(request);

//     await test.step('fetching all products', async()=>{   
//     const {data, response} = await client.getAllProducts(); 
//     //console.log(data[0].price);
//     console.log(data);
//     expect(response.status()).toBe(200); // response validation
//     getAllProductsSchema.parse(data); // schema validation
//     })
// })

// test('create a new product @regression', async ({request})=>{
//     const client = new Client(request);

//     await test.step('creating a new product', async()=>{
//     const {data, response} = await client.createNewProduct();
//     console.log(data);
//     expect(response.status()).toBe(201);
//     singleProductSchema.parse(data);
//     })
// });

// test('get product by id @regression', async ({request}) =>{
//     const client = new Client(request);

//     await test.step('fetching a single product by id', async()=>{
//     const {data, response} = await client.getProductById(20);
//     console.log(data);
//     expect(response.status()).toBe(200);
//     singleProductSchema.parse(data);
//     })
// })

// test('update a product @regression' , async ({request})=>{
//     const client = new Client(request);

//     await test.step('updating a product', async()=>{
//     const {data, response} = await client.updateProduct(20);
//     console.log(data);
//     expect(response.status()).toBe(200); 
//     singleProductSchema.parse(data);   
//     })
// })

// test('delete a product @regression', async({request})=>{
//     const client = new Client(request);

//     await test.step('deleting a product', async()=>{
//     const {data, response} = await client.deleteProduct(20);
//     console.log(data);
//     expect(response.status()).toBe(200);
    
// })
// })
// })

// test.describe('smoke tests', ()=>{

//     test('test authentication @smoke', async ({request})=>{
//     const client = new Client(request);

//     await test.step('authenticating user login', async()=>{
//     const {token, response} = await client.authLoin();
//     console.log(token);
//     expect(response.status()).toBe(201);
//     authSchema.parse(token);
// })
// })
// })


