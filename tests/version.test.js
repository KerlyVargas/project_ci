
const request = require('supertest');
const app = require('../app');

describe('GET /api/version', ()=>{
  it('returns version', async ()=>{
    const res = await request(app).get('/api/version');
    expect(res.status).toBe(200);
    expect(res.body.version).toBeDefined();
  });
});
