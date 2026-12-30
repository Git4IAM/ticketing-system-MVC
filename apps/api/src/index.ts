import { Hono } from 'hono'

const app = new Hono() //build hono application

app.get('/', (c) => { //route get
  return c.text('Hello Hono!') //client call 
})

app.get('api/v1/health', (c) => {
  return c.json({
    status: 'OK',
    message: 'IT Helpdesk API is running',
  })
})

export default app
