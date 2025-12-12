const chai = require('chai');
const chaiHttp = require('chai-http');
const expect = chai.expect;

chai.use(chaiHttp);

const url = 'http://localhost:8080';

describe('hello-express', function () {
  this.timeout(6500);
  this.slow(3000);
  
  it('should have the correct page title', function(done) {
    chai.request(url)
      .get('/')
      .end(function(err, res) {
        expect(res.text).to.equal('Hello World');
        done();
      });
  });
  
  it('returns the correct status code', function(done) {
    chai.request(url)
      .get('/')
      .end(function(err, res) {
        expect(res.status).to.equal(200);
        done();
      });
  });
});